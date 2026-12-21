#include "catalog.hpp"
#include "determinant.hpp"
#include "octave_tools.hpp"
#include "generated_words.hpp"

#include <algorithm>
#include <cstdlib>
#include <cstring>
#include <stdexcept>
#include <utility>

namespace mcp_octave::catalog {
namespace {
const std::size_t language = [] {
    const char* locale = std::getenv("SLOT_LOCALE");
    if (!locale || !*locale) locale = "en-US";
    // Resolve regional tags to the available base language. Fall back to en-US.
    const bool french = (locale[0] == 'f' || locale[0] == 'F') &&
                        (locale[1] == 'r' || locale[1] == 'R') &&
                        (locale[2] == 0 || locale[2] == '-' || locale[2] == '_');
    return french ? 1u : 0u;
}();

const Wording& wording(const char* name)
{
    const auto& entries = words[language];
    for (const auto& entry : entries)
        if (std::strcmp(entry.name, name) == 0) return entry;
    throw std::logic_error(std::string("Missing grammar entry for ") + name);
}
}

Tool::Tool(McpFunction function)
    : binding(std::move(function)), words(wording(binding.name)), descriptor(describe(binding, &words)) {}

const Skill& localized_skill() { return skills[language]; }
const char* server_instructions() { return instructions[language]; }

const std::vector<Tool>& tools()
{
    // One static registry supplies discovery, argument validation and dispatch.
    // The .m adapter selects among fixed methods using the compiled short name.
    static const std::vector<Tool> registry = {
        McpFunction("octave.solve_linear")
            .input<Matrix>("A").input<ColumnVector>("b")
            .output<ColumnVector>("x")
            .stateless().deterministic().readOnly().bind("linsolve"),

        determinant,

        McpFunction("octave.solve_nonlinear")
            .input<Equations>("equations", {1, 64}).input<ColumnVector>("x0", {1, 64})
            .output<ColumnVector>("x").output<double>("residual").output<int>("info")
            .stateless().deterministic().readOnly().bind("mcp_octave_run"),

        McpFunction("octave.find_root")
            .input<Expression>("expression").input<ColumnVector>("bracket", {2, 2})
            .output<double>("x").output<double>("fx").output<int>("info")
            .stateless().deterministic().readOnly().bind("mcp_octave_run"),

        McpFunction("octave.polynomial_roots")
            .input<ColumnVector>("coefficients", {2, 129})
            .output<ComplexColumnVector>("roots")
            .stateless().deterministic().readOnly().bind("mcp_octave_run"),

        McpFunction("octave.eigenvalues")
            .input<Matrix>("A", {1, 128})
            .output<ComplexColumnVector>("values").output<ComplexMatrix>("vectors")
            .stateless().deterministic().readOnly().bind("mcp_octave_run"),

        McpFunction("octave.matrix_decompose")
            .input<Matrix>("A", {1, 128})
            .input<std::string>("method").choices({"svd", "qr", "lu"})
            .outputVariant<Matrix>({"U", "S", "V"})
            .outputVariant<Matrix>({"Q", "R"})
            .outputVariant<Matrix>({"L", "U", "P"})
            .stateless().deterministic().readOnly().bind("mcp_octave_run"),

        McpFunction("octave.minimize")
            .input<Expression>("expression")
            .optional<ColumnVector>("bounds", {2, 2}).optional<ColumnVector>("x0", {1, 64})
            .exactlyOne("bounds", "x0")
            .output<ScalarOrVector>("x").output<double>("value").output<int>("info")
            .stateless().deterministic().readOnly().bind("mcp_octave_run"),

        McpFunction("octave.integrate")
            .input<Expression>("expression").input<double>("a").input<double>("b")
            .output<double>("value").output<double>("error_estimate")
            .stateless().deterministic().readOnly().bind("mcp_octave_run"),

        McpFunction("octave.solve_ode")
            .input<Equations>("derivatives", {1, 64})
            .input<ColumnVector>("times", {2, 2048}).input<ColumnVector>("y0", {1, 64})
            .optional<std::string>("method").choices({"ode45", "ode15s"})
            .output<ColumnVector>("t").output<Matrix>("y")
            .stateless().deterministic().readOnly().bind("mcp_octave_run"),

        McpFunction("octave.fft")
            .input<ColumnVector>("real").optional<ColumnVector>("imag").optional<bool>("inverse")
            .output<ColumnVector>("real").output<ColumnVector>("imag")
            .stateless().deterministic().readOnly().bind("mcp_octave_run"),

        McpFunction("octave.interpolate")
            .input<ColumnVector>("x", {2, 0}).input<ColumnVector>("y", {2, 0})
            .optional<Matrix>("z").input<ColumnVector>("xq").optional<ColumnVector>("yq")
            .optional<std::string>("method").choices({"linear", "nearest", "pchip", "spline"})
            .together("z", "yq")
            .output<ColumnVector>("values")
            .stateless().deterministic().readOnly().bind("mcp_octave_run"),

        // Local versions and installed packages may change independently of the call.
        McpFunction("octave.info")
            .output<std::string>("version").output<PackageList>("packages")
            .stateless().readOnly().bind("mcp_octave_run"),

#include "scalars.inc"
#include "statistics.inc"
#include "matrices.inc"
#include "numerics.inc"
    };
    return registry;
}

// The native McpTool has only name, description and inputSchema. Emit the full
// descriptor for tools/list so both client protocols see outputs and annotations.
void write_tools(CyanMycelium::JsonWriter& writer)
{
    writer.OpenObject();
    writer.OpenArray("tools");
    for (const auto& tool : tools()) writer.WriteRaw(tool.descriptor.json.c_str());
    writer.CloseArray();
    writer.CloseObject();
}
}
