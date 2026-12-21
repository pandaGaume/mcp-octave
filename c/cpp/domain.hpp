#pragma once

#include <octave/oct.h>

#include <cmath>
#include <stdexcept>
#include <string_view>
#include <unordered_set>

namespace mcp_octave {

/// Check value ranges and relationships that the typed argument reader cannot
/// express as independent field sizes. All incoming numbers are already finite.
inline void validate_domain(std::string_view target, const octave_scalar_map& params)
{
    const auto number = [&](const char* key) { return params.getfield(key).double_value(); };
    const auto array = [&](const char* key) { return params.getfield(key).matrix_value(); };
    const auto count = [&](const char* key) { return params.getfield(key).numel(); };
    const auto probabilities = [&](const char* key) {
        const auto p = array(key);
        for (octave_idx_type i = 0; i < p.numel(); ++i)
            if (p(i) < 0 || p(i) > 1)
                throw std::invalid_argument("Probabilities must be in [0, 1].");
    };

    if (target == "permute" || target == "ipermute") {
        const auto axes = array("axes");
        if (!((axes(0) == 1 && axes(1) == 2) || (axes(0) == 2 && axes(1) == 1)))
            throw std::invalid_argument("Axes must be [1,2] or [2,1].");
    } else if (target == "trexc") {
        const auto swaps = array("swaps");
        const auto n = array("S").rows();
        if (swaps.columns() != 2)
            throw std::invalid_argument("Supply one pair of indices per row.");
        for (octave_idx_type i = 0; i < swaps.numel(); ++i)
            if (swaps(i) != std::trunc(swaps(i)) || swaps(i) < 1 || swaps(i) > n)
                throw std::invalid_argument("Invalid Schur swap index.");
    } else if (target == "ordschur" || target == "ordqz") {
        const auto mask = array("select");
        if (mask.numel() != array("Q").rows())
            throw std::invalid_argument("Supply one selection flag per eigenvalue.");
        for (octave_idx_type i = 0; i < mask.numel(); ++i)
            if (mask(i) != 0 && mask(i) != 1)
                throw std::invalid_argument("Selection flags must be 0 or 1.");
    } else if (target == "cholinsert") {
        const auto n = array("U").rows();
        if (count("x") != n + 1 || number("p") > n + 1)
            throw std::invalid_argument("Check the insertion index and the length of x.");
    } else if (target == "spalloc") {
        if (number("capacity") > number("r") * number("c"))
            throw std::invalid_argument("Capacity must not exceed the number of matrix entries.");
    } else if (target == "housh") {
        if (number("p") > count("x") || number("threshold") < 0)
            throw std::invalid_argument("Invalid pivot or negative threshold.");
    } else if (target == "quantile") {
        // Octave interprets a singleton integer p > 1 as a request to
        // allocate p quantiles. The slot accepts probabilities only.
        probabilities("p");
    } else if (target == "discrete_pdf" || target == "discrete_cdf" || target == "discrete_inv") {
        if (target == "discrete_inv") probabilities("x");
        const auto p = array("p");
        if (p.numel() != count("v"))
            throw std::invalid_argument("Supply one weight per support value.");
        double total = 0;
        for (octave_idx_type i = 0; i < p.numel(); ++i) {
            if (p(i) < 0) throw std::invalid_argument("Weights must be nonnegative.");
            total += p(i);
        }
        if (total == 0 || !std::isfinite(total))
            throw std::invalid_argument("The sum of weights must be positive and finite.");

        if (target == "discrete_pdf") {
            // Octave takes only the last matching mass for repeated values.
            const auto v = array("v");
            std::unordered_set<double> seen;
            for (octave_idx_type i = 0; i < v.numel(); ++i)
                if (!seen.insert(v(i)).second)
                    throw std::invalid_argument("Combine weights for repeated support values.");
        }
    } else if (target == "empirical_inv") {
        probabilities("x");
    } else if (target == "lookup" || target == "histc") {
        const bool histogram = target == "histc";
        const auto points = array(histogram ? "edges" : "table");
        for (octave_idx_type i = 1; i < points.numel(); ++i) {
            if (histogram && points(i) <= points(i - 1))
                throw std::invalid_argument("Histogram edges must be strictly increasing.");
            if (!histogram && points(i) < points(i - 1))
                throw std::invalid_argument("The lookup table must be in ascending order.");
        }
    } else if (target == "movslice") {
        if (number("wlen") > number("n"))
            throw std::invalid_argument("Window width must not exceed n.");
    } else if (target == "movmean" || target == "movmedian" || target == "movmad" ||
               target == "movmin" || target == "movmax" || target == "movprod" ||
               target == "movsum" || target == "movstd" || target == "movvar") {
        if (number("wlen") > count("x"))
            throw std::invalid_argument("Window width must not exceed the sample size.");
    } else if (target == "cov" || target == "corr" || target == "corrcoef") {
        if (array("A").rows() < 2)
            throw std::invalid_argument("Supply at least two rows of observations.");
    } else if (target == "rmse" || target == "mape") {
        const auto observed = array("A");
        if (count("F") != observed.numel())
            throw std::invalid_argument("Forecasts and observations must have equal length.");
        if (target == "mape") {
            for (octave_idx_type i = 0; i < observed.numel(); ++i)
                if (observed(i) == 0)
                    throw std::invalid_argument("MAPE requires nonzero observations.");
        }
    } else if (target == "ismembertol") {
        if (number("tol") <= 0) throw std::invalid_argument("Tolerance must be positive.");
    } else if (target == "uniquetol") {
        if (number("tol") < 0) throw std::invalid_argument("Tolerance must be nonnegative.");
    } else if (target == "gammainc") {
        if (number("x") < 0 || number("a") <= 0)
            throw std::invalid_argument("Expected x >= 0 and a > 0.");
    } else if (target == "beta" || target == "betaln") {
        if (number("a") <= 0 || number("b") <= 0)
            throw std::invalid_argument("Both beta parameters must be positive.");
    } else if (target == "bitcmp") {
        if (number("a") >= std::ldexp(1.0, static_cast<int>(number("n"))))
            throw std::invalid_argument("The input must fit in n bits.");
    }
}

}
