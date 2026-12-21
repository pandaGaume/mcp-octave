#pragma once

#include <octave/oct.h>

#include <cstddef>
#include <initializer_list>
#include <string>
#include <variant>
#include <vector>

namespace CyanMycelium { class JsonWriter; }

namespace mcp_octave {

// The Octave numeric types carry their normal meanings. These tags distinguish
// the restricted expression language and the package list from plain strings.
struct Expression {};
struct PackageList {};
using Equations = std::vector<Expression>;
using ScalarOrVector = std::variant<double, ColumnVector>;

enum class Kind {
    number, integer, boolean, string, expression, formulas, vector, matrix, sparse_matrix,
    complex_vector, complex_matrix, scalar_or_vector, packages
};

template<class T> struct Type;
template<> struct Type<double>              { static constexpr auto kind = Kind::number; };
template<> struct Type<int>                 { static constexpr auto kind = Kind::integer; };
template<> struct Type<bool>                { static constexpr auto kind = Kind::boolean; };
template<> struct Type<std::string>         { static constexpr auto kind = Kind::string; };
template<> struct Type<Expression>          { static constexpr auto kind = Kind::expression; };
template<> struct Type<Equations>           { static constexpr auto kind = Kind::formulas; };
template<> struct Type<ColumnVector>        { static constexpr auto kind = Kind::vector; };
template<> struct Type<Matrix>              { static constexpr auto kind = Kind::matrix; };
template<> struct Type<SparseMatrix>        { static constexpr auto kind = Kind::sparse_matrix; };
template<> struct Type<ComplexColumnVector> { static constexpr auto kind = Kind::complex_vector; };
template<> struct Type<ComplexMatrix>       { static constexpr auto kind = Kind::complex_matrix; };
template<> struct Type<ScalarOrVector>      { static constexpr auto kind = Kind::scalar_or_vector; };
template<> struct Type<PackageList>         { static constexpr auto kind = Kind::packages; };

struct Bounds {
    std::size_t min = 1;
    std::size_t max = 0; // No explicit upper bound beyond the frame limit.
};

struct Field {
    const char* name;
    Kind kind;
    bool required;
    Bounds size;
    std::vector<const char*> choices;

    // Integer parameters are bounded even when the binding has no explicit range.
    int minimum() const { return size.max ? static_cast<int>(size.min) : -256; }
    int maximum() const { return size.max ? static_cast<int>(size.max) : 256; }
};

using Keys = std::vector<const char*>;

/// Compiled binding. Names and types drive both the reader and tools/list.
/// All strings passed to the decorator must outlive the binding.
struct McpFunction {
    const char* name;
    const char* target = nullptr;
    std::vector<Field> inputs, outputs;
    Keys exclusive, paired;
    std::vector<Keys> alternatives;
    bool is_stateless = false;
    bool is_deterministic = false;
    bool is_read_only = false;

    explicit McpFunction(const char* id) : name(id) {}
    const char* short_name() const;

    template<class T>
    McpFunction& input(const char* key, Bounds size = {})
    {
        inputs.push_back({key, Type<T>::kind, true, size, {}});
        return *this;
    }

    template<class T>
    McpFunction& optional(const char* key, Bounds size = {})
    {
        input<T>(key, size);
        inputs.back().required = false;
        return *this;
    }

    McpFunction& choices(std::initializer_list<const char*> values);
    McpFunction& exactlyOne(const char* first, const char* second);
    McpFunction& together(const char* first, const char* second);

    template<class T>
    McpFunction& output(const char* key, Bounds size = {})
    {
        outputs.push_back({key, Type<T>::kind, true, size, {}});
        return *this;
    }

    // One closed set of result fields per method, e.g. Q,R for QR.
    template<class T>
    McpFunction& outputVariant(std::initializer_list<const char*> keys)
    {
        alternatives.emplace_back(keys);
        for (auto key : keys) add_variant_field(key, Type<T>::kind);
        return *this;
    }

    McpFunction& stateless() { is_stateless = true; return *this; }
    McpFunction& deterministic() { is_deterministic = true; return *this; }
    McpFunction& readOnly() { is_read_only = true; return *this; }
    McpFunction bind(const char* function);

private:
    void add_variant_field(const char* key, Kind kind);
};

/// Optional mcp-core wording. It cannot change field names, types or constraints.
struct Wording {
    const char* name;
    const char* title;
    const char* description;
    struct Property { const char* name; const char* description; };
    std::vector<Property> properties;
};

/// The input string also backs the classic CyanMycelium McpTool descriptor.
struct Descriptor {
    std::string input_schema;
    std::string json;
};

Descriptor describe(const McpFunction& binding, const Wording* wording = nullptr);
}
