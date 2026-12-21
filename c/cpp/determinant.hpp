#pragma once

#include "mcp_function.hpp"
#include <octave/interpreter.h>

#include <cmath>
#include <stdexcept>

namespace mcp_octave {

inline const auto determinant = McpFunction("octave.det")
    .input<Matrix>("A")
    .output<double>("value")
    .stateless()
    .deterministic()
    .readOnly()
    .bind("det");

/// The input reader has already checked that A is rectangular and finite.
inline double compute_determinant(octave::interpreter& engine, const Matrix& a)
{
    if (a.rows() == 0 || a.rows() != a.columns())
        throw std::invalid_argument("A must be a nonempty square matrix.");
    const auto out = engine.feval(determinant.target, ovl(a), 1);
    const double value = out(0).double_value();
    if (!std::isfinite(value))
        throw std::overflow_error("The determinant is outside the finite double range.");
    return value;
}
}
