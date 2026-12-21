#pragma once

#include "mcp_function.hpp"
#include <octave/interpreter.h>

namespace mcp_octave {
/// Call the fixed Octave target and encode the declared result fields in order.
std::string direct_call(octave::interpreter& engine, const McpFunction& binding,
                        const octave_scalar_map& params);
}
