#include "direct.hpp"
#include "domain.hpp"
#include "octave_tools.hpp"

#include <cmath>
#include <stdexcept>
#include <string_view>

namespace mcp_octave {
namespace {
using CyanMycelium::JsonWriter;

void require(bool ok, const char* message)
{
    if (!ok) throw std::invalid_argument(message);
}

double finite_number(double value)
{
    require(std::isfinite(value), "Octave returned a nonfinite value. Check the numerical domain.");
    // The broker normalizes signed zero when serializing structuredContent.
    return value == 0 ? 0.0 : value;
}

void write_array(JsonWriter& writer, const char* key, const Matrix& data, bool matrix, Bounds bounds)
{
    require(!bounds.min || data.numel() > 0, "Octave returned an empty result.");
    writer.OpenArray(key);
    if (matrix) {
        for (octave_idx_type row = 0; row < data.rows(); ++row) {
            writer.OpenArray();
            for (octave_idx_type col = 0; col < data.columns(); ++col)
                writer.Write(finite_number(data(row, col)));
            writer.CloseArray();
        }
    } else {
        require(data.rows() <= 1 || data.columns() <= 1, "Expected a vector result.");
        for (octave_idx_type i = 0; i < data.numel(); ++i)
            writer.Write(finite_number(data(i)));
    }
    writer.CloseArray();
}

void write_field(JsonWriter& writer, const Field& field, const octave_value& value)
{
    require(value.is_defined(), "Octave returned an undefined result.");
    require(value.ndims() <= 2 && value.numel() <= 30720, "Result exceeds the supported dimensions.");
    if (field.kind == Kind::string) {
        require(value.is_string(), "Expected a string result.");
        writer.Write(value.string_value().c_str(), field.name);
        return;
    }
    if (value.iscell() && field.kind == Kind::matrix) {
        // Set operations such as powerset can return rows of different lengths.
        const auto cells = value.cell_value();
        writer.OpenArray(field.name);
        for (octave_idx_type i = 0; i < cells.numel(); ++i) {
            require(cells(i).isreal(), "Expected a cell of real vectors.");
            write_array(writer, nullptr, cells(i).matrix_value(), false, field.size);
        }
        writer.CloseArray();
        return;
    }
    require(value.isnumeric() || value.islogical(), "Expected a numeric result.");
    if (field.kind == Kind::complex_vector || field.kind == Kind::complex_matrix) {
        const auto z = value.complex_matrix_value();
        const bool matrix = field.kind == Kind::complex_matrix;
        writer.OpenObject(field.name);
        write_array(writer, "real", real(z), matrix, field.size);
        write_array(writer, "imag", imag(z), matrix, field.size);
        writer.CloseObject();
        return;
    }
    require(!value.iscomplex(), "This signature requires a real result. Check the numerical domain.");
    if (field.kind == Kind::vector || field.kind == Kind::matrix) {
        write_array(writer, field.name, value.matrix_value(), field.kind == Kind::matrix, field.size);
        return;
    }
    require(value.numel() == 1, "Expected a scalar result.");
    const auto number = finite_number(value.double_value());
    if (field.kind == Kind::boolean) {
        require(number == 0 || number == 1, "Expected a logical result.");
        writer.Write(number != 0, field.name);
    } else {
        require(field.kind == Kind::number || (field.kind == Kind::integer && std::trunc(number) == number),
                "Unexpected numeric result type.");
        writer.Write(number, field.name);
    }
}
}

std::string direct_call(octave::interpreter& engine, const McpFunction& binding,
                        const octave_scalar_map& params)
{
    // Only the compiled registry can select a target. JSON supplies data, never code.
    const std::string_view target(binding.target);
    validate_domain(target, params);
    octave_value_list args;
    if (target == "mcp_octave_adapter") {
        args = ovl(binding.short_name(), params);
    } else {
        for (const auto& field : binding.inputs) {
            if (!params.contains(field.name)) continue;
            const auto arg = params.getfield(field.name);
            if (target == "idivide") args.append(octave_int32(arg.int_value()));
            else args.append(arg);
        }
    }
    const auto count = static_cast<int>(binding.outputs.size());
    const auto results = engine.feval(binding.target, args, count);
    // Built-ins such as ellipj and dmperm can supply extra outputs even
    // when given a smaller nargout. Bind only the requested prefix.
    require(results.length() >= count, "Octave did not supply all declared outputs.");
    CyanMycelium::MemoryIOStream buffer(64 * 1024);
    JsonWriter writer(&buffer);
    writer.OpenObject();
    for (int i = 0; i < count; ++i)
        write_field(writer, binding.outputs[i], results(i));
    writer.CloseObject();
    require(buffer.Available() <= 60 * 1024, "The result exceeds 60 KiB. Reduce the input size.");
    return {buffer.PeekBuffer(), buffer.Available()};
}
}
