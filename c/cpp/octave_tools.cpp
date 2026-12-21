#include <octave/oct.h>
#include <octave/interpreter.h>

#include "octave_tools.hpp"
#include "catalog.hpp"
#include "linear_solve.hpp"
#include "determinant.hpp"
#include "direct.hpp"

#include <algorithm>
#include <cmath>
#include <cstring>
#include <stdexcept>
#include <string>
#include <vector>

namespace mcp_octave {
namespace {
using CyanMycelium::JsonReader;
using CyanMycelium::JsonWriter;

void check(bool valid, const std::string& message)
{
    if (!valid) throw std::invalid_argument(message);
}

double read_number(JsonReader& reader)
{
    double value;
    check(reader.NextNumber(&value) == CM_OK && std::isfinite(value), "Expected a finite real number.");
    return value;
}

std::string read_string(JsonReader& reader)
{
    // The reader truncates to capacity - 1. Reserve a byte to detect overflow.
    char text[514];
    std::memset(text, 0xff, sizeof(text));
    check(reader.NextString(text, sizeof(text)) == CM_OK && *text && std::strlen(text) <= 512 &&
          std::count(std::begin(text), std::end(text), '\0') == 1,
          "Expected a string of 1 to 512 characters.");
    return text;
}

std::vector<double> read_row(JsonReader& reader)
{
    check(reader.StartArray() == CM_OK, "Expected an array of numbers.");
    std::vector<double> values;
    while (reader.HasNext()) values.push_back(read_number(reader));
    check(reader.EndArray() == CM_OK && !values.empty(), "Expected a nonempty numeric vector.");
    return values;
}

void check_count(const Field& field, std::size_t count)
{
    check(count >= field.size.min && (!field.size.max || count <= field.size.max),
          std::string("Invalid array length for ") + field.name + ". Check its input schema.");
}

octave_value read_field(JsonReader& reader, const Field& field)
{
    switch (field.kind) {
    case Kind::number:
        return read_number(reader);
    case Kind::integer: {
        const double value = read_number(reader);
        check(std::trunc(value) == value && value >= field.minimum() && value <= field.maximum(),
              std::string("Expected a bounded integer for ") + field.name + ". Check tools/list.");
        return value;
    }
    case Kind::boolean: {
        bool flag;
        check(reader.NextBoolean(&flag) == CM_OK, "Expected true or false.");
        return flag;
    }
    case Kind::expression:
        return read_string(reader);
    case Kind::string: {
        const auto text = read_string(reader);
        check(field.choices.empty() || std::find(field.choices.begin(), field.choices.end(), text) != field.choices.end(),
              std::string("Invalid choice for ") + field.name + ". Check tools/list.");
        return text;
    }
    case Kind::vector: {
        auto values = read_row(reader);
        check_count(field, values.size());
        ColumnVector vector(values.size());
        std::copy(values.begin(), values.end(), vector.rwdata());
        return vector;
    }
    case Kind::sparse_matrix:
    case Kind::matrix: {
        check(reader.StartArray() == CM_OK, "Expected a matrix of real numbers.");
        std::vector<std::vector<double>> rows;
        while (reader.HasNext()) {
            rows.push_back(read_row(reader));
            check(rows.back().size() == rows.front().size(), "All matrix rows must have the same size.");
        }
        check(reader.EndArray() == CM_OK, "Invalid matrix.");
        check_count(field, rows.size());
        check_count(field, rows.front().size());
        Matrix matrix(rows.size(), rows.front().size());
        for (octave_idx_type i = 0; i < matrix.rows(); ++i)
            for (octave_idx_type j = 0; j < matrix.columns(); ++j)
                matrix(i, j) = rows[i][j];
        if (field.kind == Kind::sparse_matrix) return SparseMatrix(matrix);
        return matrix;
    }
    case Kind::formulas: {
        check(reader.StartArray() == CM_OK, "Expected an array of expressions.");
        std::vector<std::string> values;
        while (reader.HasNext()) values.push_back(read_string(reader));
        check(reader.EndArray() == CM_OK, "Invalid expression list.");
        check_count(field, values.size());
        Cell expressions(dim_vector(values.size(), 1));
        for (octave_idx_type i = 0; i < expressions.numel(); ++i) expressions(i) = values[i];
        return expressions;
    }
    default:
        throw std::logic_error("Unsupported input type.");
    }
}

octave_scalar_map read_arguments(JsonReader* args, const McpFunction& tool)
{
    octave_scalar_map params;
    if (args) {
        check(args->StartObject() == CM_OK, "Expected an arguments object.");
        while (args->HasNext()) {
            char key[64];
            std::memset(key, 0xff, sizeof(key));
            check(args->NextName(key, sizeof(key)) == CM_OK &&
                  std::count(std::begin(key), std::end(key), '\0') == 1, "Expected an argument name.");
            auto field = std::find_if(tool.inputs.begin(), tool.inputs.end(),
                [&](const Field& f) { return std::strcmp(f.name, key) == 0; });
            check(field != tool.inputs.end() && !params.contains(key), "Unknown or duplicate argument. Check tools/list.");
            params.assign(field->name, read_field(*args, *field));
        }
        check(args->EndObject() == CM_OK, "Invalid arguments object.");
    }
    for (const auto& field : tool.inputs)
        check(!field.required || params.contains(field.name), std::string("Missing argument ") + field.name + ".");
    const auto& one = tool.exclusive;
    if (!one.empty())
        check(params.contains(one[0]) != params.contains(one[1]),
              std::string("Supply exactly one of ") + one[0] + " and " + one[1] + ".");
    const auto& pair = tool.paired;
    if (!pair.empty())
        check(params.contains(pair[0]) == params.contains(pair[1]),
              std::string("Supply ") + pair[0] + " and " + pair[1] + " together.");
    return params;
}

int respond(JsonWriter& writer, const std::string& text, bool error = false, const char* vector_key = nullptr)
{
    if (text.size() > 60 * 1024)
        return respond(writer, "The result exceeds the MCP frame limit. Reduce the input size.", true);
    writer.OpenObject();
    if (error) writer.Write(true, "isError");
    else if (vector_key) {
        // Keep the historical flat array in the text while publishing a typed MCP object.
        writer.OpenObject("structuredContent");
        writer.WriteRaw(text.c_str(), vector_key);
        writer.CloseObject();
    } else writer.WriteRaw(text.c_str(), "structuredContent");
    writer.OpenArray("content");
    writer.OpenObject();
    writer.Write("text", "type");
    writer.Write(text.c_str(), "text");
    writer.CloseObject();
    writer.CloseArray();
    writer.CloseObject();
    return CM_OK;
}
}

OctaveTools::OctaveTools(octave::interpreter& engine) : engine_(engine)
{
    // Validate the selected wording against all bindings before taking the slot.
    (void)catalog::tools();
    engine_.feval("addpath", ovl(MCP_OCTAVE_SCRIPTS, "-begin"), 0);
}

const char* OctaveTools::instructions() const
{
    return catalog::server_instructions();
}

int OctaveTools::GetTools(CyanMycelium::Mcp::McpTool* out, int capacity) const
{
    int count = 0;
    for (const auto& tool : catalog::tools()) {
        if (count >= capacity) break;
        out[count++] = {tool.binding.short_name(), tool.words.description, tool.descriptor.input_schema.c_str()};
    }
    return count;
}

int OctaveTools::ExecuteTool(const char* name, JsonReader* args, JsonWriter* result)
{
    const auto& tools = catalog::tools();
    const auto tool = std::find_if(tools.begin(), tools.end(),
        [&](const catalog::Tool& t) { return std::strcmp(name, t.binding.short_name()) == 0; });
    if (tool == tools.end()) return CyanMycelium::Mcp::McpServer::InvalidParams;
    try {
        const auto& binding = tool->binding;
        const auto params = read_arguments(args, binding);
        if (std::strcmp(binding.name, "octave.solve_linear") == 0) {
            const auto x = solve_linear(engine_, binding, params);
            return respond(*result, x, false, binding.outputs.front().name);
        }
        if (std::strcmp(binding.target, determinant.target) == 0) {
            const auto matrix = params.getfield(binding.inputs.front().name).matrix_value();
            const auto value = compute_determinant(engine_, matrix);
            CyanMycelium::MemoryIOStream buffer(128);
            JsonWriter json(&buffer);
            json.OpenObject();
            json.Write(value, binding.outputs.front().name);
            json.CloseObject();
            return respond(*result, std::string(buffer.PeekBuffer(), buffer.Available()));
        }
        if (std::strcmp(binding.target, "mcp_octave_run") != 0)
            return respond(*result, direct_call(engine_, binding, params));
        const auto output = engine_.feval(binding.target, ovl(binding.short_name(), params), 1);
        return respond(*result, output(0).string_value());
    } catch (const octave::execution_exception& failure) {
        const std::string message = failure.message();
        engine_.recover_from_exception();
        return respond(*result, message, true);
    } catch (const std::exception& failure) {
        return respond(*result, failure.what(), true);
    }
}
}
