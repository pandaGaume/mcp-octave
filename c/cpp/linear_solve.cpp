#include "linear_solve.hpp"
#include "mcp_function.hpp"
#include <octave/interpreter.h>

#include <cmath>
#include <iomanip>
#include <limits>
#include <locale>
#include <sstream>
#include <stdexcept>

namespace mcp_octave {

std::string solve_linear(octave::interpreter& engine, const McpFunction& binding, const octave_scalar_map& params)
{
    const Matrix a = params.getfield(binding.inputs[0].name).matrix_value();
    const Matrix b = params.getfield(binding.inputs[1].name).matrix_value();
    if (a.rows() != a.columns() || a.rows() != b.rows())
        throw std::invalid_argument("A must be square with one entry of b per row.");
    const auto output = engine.feval(binding.target, ovl(a, b), 2);
    if (output.length() != 2 || !(output(1).double_value() > 0))
        throw std::runtime_error("A has no numerically unique solution.");

    const Matrix x = output(0).matrix_value();
    if (x.rows() != a.rows() || x.columns() != 1)
        throw std::runtime_error("Unexpected solution shape.");

    std::ostringstream json;
    json.imbue(std::locale::classic());
    json << std::setprecision(std::numeric_limits<double>::max_digits10) << '[';
    for (octave_idx_type i = 0; i < x.rows(); ++i) {
        if (!std::isfinite(x(i, 0))) throw std::runtime_error("Non-finite solution.");
        if (i) json << ',';
        json << x(i, 0);
    }
    json << ']';
    return json.str();
}
}
