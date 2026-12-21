#pragma once

#include <octave/oct.h>
#include <string>

namespace octave { class interpreter; }

namespace mcp_octave {
struct McpFunction;
/// Solve A*x=b and preserve the original flat JSON vector representation.
std::string solve_linear(octave::interpreter& engine, const McpFunction& binding, const octave_scalar_map& params);
}
