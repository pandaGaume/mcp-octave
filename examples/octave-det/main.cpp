#include "det.hpp"

#include "cm.h"
#include "cm_commons.h"
#include "lib/jsonrpc/cm_jsonrpc_frame.hpp"
#include "lib/json/cm_json_writer.hpp"

#include <iostream>
#include <string>
#include <vector>

namespace {
using namespace CyanMycelium;
using mcp_octave::Field;

Matrix read_input(const std::string& line, const Field& field)
{
    JsonRpc::BufferInputStream input(line.data(), static_cast<int>(line.size()));
    JsonReader reader(&input);
    // Allow one extra byte to detect truncation, including an embedded NUL.
    const std::string name(field.name);
    std::vector<char> key(name.size() + 2, 1);
    if (reader.StartObject() != CM_OK || reader.NextName(key.data(), static_cast<int>(key.size())) != CM_OK ||
        name != key.data() || key.back() != 1 || reader.StartArray() != CM_OK)
        throw std::invalid_argument("Expected the argument " + name + " as an array of rows.");

    std::vector<std::vector<double>> rows;
    while (reader.HasNext()) {
        if (reader.StartArray() != CM_OK) throw std::invalid_argument("Expected a row of A.");
        auto& row = rows.emplace_back();
        while (reader.HasNext()) {
            double value;
            if (reader.NextNumber(&value) != CM_OK || !std::isfinite(value))
                throw std::invalid_argument("Each entry of A must be a finite real number.");
            row.push_back(value);
        }
        if (reader.EndArray() != CM_OK || row.empty() || row.size() != rows.front().size())
            throw std::invalid_argument("Rows of A must be nonempty and have the same length.");
    }
    if (reader.EndArray() != CM_OK || reader.HasNext() || reader.EndObject() != CM_OK || rows.empty())
        throw std::invalid_argument("Provide only A, a nonempty matrix.");

    Matrix a(rows.size(), rows.front().size());
    for (octave_idx_type i = 0; i < a.rows(); ++i)
        for (octave_idx_type j = 0; j < a.columns(); ++j)
            a(i, j) = rows[i][j];
    return a;
}

void write_result(const Field& field, double value)
{
    MemoryIOStream out(128);
    JsonWriter writer(&out);
    writer.OpenObject();
    writer.Write(value, field.name);
    writer.CloseObject();
    std::cout.write(out.PeekBuffer(), out.Available()) << std::endl;
}

void report_error(const char* message)
{
    MemoryIOStream out(512);
    JsonWriter writer(&out);
    writer.OpenObject();
    writer.Write(message, "error");
    writer.CloseObject();
    std::cout.write(out.PeekBuffer(), out.Available()) << std::endl;
}
}

int main()
{
    octave::interpreter engine;
    engine.initialize_history(false);
    if (engine.execute() != 0) return 1;
    const auto& binding = example::determinant;
    std::cout << mcp_octave::describe(binding).json << std::endl;
    for (std::string line; std::getline(std::cin, line);) {
        try {
            const auto matrix = read_input(line, binding.inputs.front());
            write_result(binding.outputs.front(), example::compute_determinant(engine, matrix));
        } catch (const octave::execution_exception& failure) {
            engine.recover_from_exception();
            report_error(failure.message().c_str());
        } catch (const std::exception& failure) {
            report_error(failure.what());
        }
    }
}
