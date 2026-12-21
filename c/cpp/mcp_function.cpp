#include "mcp_function.hpp"
#include "octave_tools.hpp"

#include <algorithm>
#include <cstring>
#include <stdexcept>
#include <string_view>
#include <utility>

namespace mcp_octave {
namespace {
using CyanMycelium::JsonWriter;
using CyanMycelium::MemoryIOStream;

bool same(const char* lhs, const char* rhs) { return std::strcmp(lhs, rhs) == 0; }

const Field* find_field(const std::vector<Field>& fields, const char* key)
{
    for (const auto& field : fields) if (same(field.name, key)) return &field;
    return nullptr;
}

void keys(JsonWriter& writer, const char* name, const Keys& items)
{
    writer.OpenArray(name);
    for (auto item : items) writer.Write(item);
    writer.CloseArray();
}

void array_items(JsonWriter& writer, Bounds bounds)
{
    writer.Write("array", "type");
    if (bounds.min) writer.Write(static_cast<uint64_t>(bounds.min), "minItems");
    if (bounds.max) writer.Write(static_cast<uint64_t>(bounds.max), "maxItems");
    writer.OpenObject("items");
}

void object(JsonWriter& writer)
{
    writer.Write("object", "type");
    writer.Write(false, "additionalProperties");
}

void write_type(JsonWriter& writer, Kind kind, Bounds size = {})
{
    switch (kind) {
    case Kind::number:  writer.Write("number", "type"); break;
    case Kind::integer: writer.Write("integer", "type"); break;
    case Kind::boolean: writer.Write("boolean", "type"); break;
    case Kind::string:  writer.Write("string", "type"); break;
    case Kind::expression:
        writer.Write("string", "type");
        writer.Write(1, "minLength");
        writer.Write(512, "maxLength");
        break;
    case Kind::formulas:
    case Kind::vector:
    case Kind::sparse_matrix:
    case Kind::matrix:
        array_items(writer, size);
        if (kind == Kind::matrix || kind == Kind::sparse_matrix) write_type(writer, Kind::vector, size);
        else write_type(writer, kind == Kind::formulas ? Kind::expression : Kind::number);
        writer.CloseObject();
        break;
    case Kind::complex_vector:
    case Kind::complex_matrix:
        object(writer);
        writer.OpenObject("properties");
        for (auto name : {"real", "imag"}) {
            writer.OpenObject(name);
            write_type(writer, kind == Kind::complex_vector ? Kind::vector : Kind::matrix, size);
            writer.CloseObject();
        }
        writer.CloseObject();
        keys(writer, "required", {"real", "imag"});
        break;
    case Kind::scalar_or_vector:
        writer.OpenArray("oneOf");
        for (auto alternative : {Kind::number, Kind::vector}) {
            writer.OpenObject();
            write_type(writer, alternative);
            writer.CloseObject();
        }
        writer.CloseArray();
        break;
    case Kind::packages:
        array_items(writer, {0, 0});
        object(writer);
        writer.OpenObject("properties");
        for (auto key : {"name", "version"}) {
            writer.OpenObject(key);
            write_type(writer, Kind::string);
            writer.CloseObject();
        }
        writer.CloseObject();
        keys(writer, "required", {"name", "version"});
        writer.CloseObject();
        break;
    }
}

const char* description(const Wording& words, const char* key)
{
    for (const auto& p : words.properties) if (same(p.name, key)) return p.description;
    throw std::logic_error(std::string("Missing grammar property ") + words.name + "." + key);
}

void write_schema(JsonWriter& writer, const McpFunction& binding, bool input, const Wording* words)
{
    const auto& fields = input ? binding.inputs : binding.outputs;
    writer.OpenObject(input ? nullptr : "outputSchema");
    writer.Write("https://json-schema.org/draft/2020-12/schema", "$schema");
    object(writer);
    writer.OpenObject("properties");
    Keys required;
    for (const auto& field : fields) {
        if (field.required) required.push_back(field.name);
        writer.OpenObject(field.name);
        write_type(writer, field.kind, field.size);
        if (input && field.kind == Kind::integer) {
            writer.Write(field.minimum(), "minimum");
            writer.Write(field.maximum(), "maximum");
        }
        if (!field.choices.empty()) keys(writer, "enum", field.choices);
        if (input && words) writer.Write(description(*words, field.name), "description");
        writer.CloseObject();
    }
    writer.CloseObject();
    keys(writer, "required", required);
    if (input && !binding.exclusive.empty()) {
        writer.OpenArray("oneOf");
        for (auto key : binding.exclusive) {
            writer.OpenObject();
            keys(writer, "required", {key});
            writer.CloseObject();
        }
        writer.CloseArray();
    }
    if (input && !binding.paired.empty()) {
        const auto& pair = binding.paired;
        writer.OpenObject("dependentRequired");
        keys(writer, pair[0], {pair[1]});
        keys(writer, pair[1], {pair[0]});
        writer.CloseObject();
    }
    if (!input && !binding.alternatives.empty()) {
        writer.OpenArray("oneOf");
        for (const auto& variant : binding.alternatives) {
            writer.OpenObject();
            keys(writer, "required", variant);
            writer.Write(static_cast<uint64_t>(variant.size()), "maxProperties");
            writer.CloseObject();
        }
        writer.CloseArray();
    }
    writer.CloseObject();
}
}

const char* McpFunction::short_name() const
{
    constexpr std::string_view prefix = "octave.";
    if (std::string_view(name).substr(0, prefix.size()) != prefix || !name[prefix.size()])
        throw std::logic_error("Expected a qualified octave tool name.");
    return name + prefix.size();
}

McpFunction& McpFunction::choices(std::initializer_list<const char*> values)
{
    if (inputs.empty() || inputs.back().kind != Kind::string || !values.size())
        throw std::logic_error("Choices require a string input.");
    inputs.back().choices = values;
    return *this;
}

McpFunction& McpFunction::exactlyOne(const char* first, const char* second)
{
    exclusive = {first, second};
    return *this;
}

McpFunction& McpFunction::together(const char* first, const char* second)
{
    paired = {first, second};
    return *this;
}

void McpFunction::add_variant_field(const char* key, Kind kind)
{
    const auto* existing = find_field(outputs, key);
    if (!existing) outputs.push_back({key, kind, false, {}, {}});
    else if (existing->kind != kind || existing->required)
        throw std::logic_error("Conflicting output variants.");
}

McpFunction McpFunction::bind(const char* function)
{
    short_name();
    for (const auto* group : {&exclusive, &paired}) {
        for (auto key : *group) {
            const auto* f = find_field(inputs, key);
            if (!f || f->required) throw std::logic_error("Constraint requires optional inputs.");
        }
    }
    target = function;
    return std::move(*this);
}

Descriptor describe(const McpFunction& binding, const Wording* words)
{
    if (words && (!same(words->name, binding.name) || words->properties.size() != binding.inputs.size()))
        throw std::logic_error(std::string("Grammar mismatch for ") + binding.name);
    MemoryIOStream input(2048), out(4096);
    JsonWriter schema(&input);
    write_schema(schema, binding, true, words);
    Descriptor descriptor;
    descriptor.input_schema.assign(input.PeekBuffer(), input.Available());
    JsonWriter writer(&out);
    writer.OpenObject();
    writer.Write(binding.name, "name");
    if (words) {
        writer.Write(words->title, "title");
        writer.Write(words->description, "description");
    }
    writer.WriteRaw(descriptor.input_schema.c_str(), "inputSchema");
    write_schema(writer, binding, false, nullptr);
    writer.OpenObject("annotations");
    writer.Write(binding.is_read_only, "readOnlyHint");
    writer.CloseObject();
    writer.OpenObject("_meta");
    writer.OpenObject("io.cyanmycelium/execution");
    writer.Write(binding.is_stateless, "stateless");
    writer.Write(binding.is_deterministic, "deterministic");
    writer.CloseObject();
    writer.CloseObject();
    writer.CloseObject();
    descriptor.json.assign(out.PeekBuffer(), out.Available());
    return descriptor;
}
}
