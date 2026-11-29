#include <algorithm>
#include <cmath>
#include <string>
#include <vector>

#include "pricing.h"

// ============================================================
// 5. Exercise-region classification
// ============================================================

std::string exerciseRegion(double S, double V, const Parameters& p, double priceTolerance) {
    const double L = lowerObstacle(S, p);
    const double U = upperObstacle(S, p);
    const double scale = 1.0 + std::max(std::abs(L), std::abs(U));
    const double eps = priceTolerance * scale;

    // Coincident obstacles
    if (std::abs(U - L) <= eps) {
        return "Conversion/Boundary";
    }

    const bool atLower = std::abs(V - L) <= eps;
    const bool atUpper = std::abs(V - U) <= eps;

    if (atLower && atUpper) return "Boundary";

    if (atLower) {
        if (p.putPrice >= p.conversionRatio * S) return "Put";
        return "Conversion";
    }

    if (atUpper) {
        if (p.callPrice >= p.conversionRatio * S) return "Call";
        return "Conversion";
    }

    return "Continuation";
}

// ============================================================
// 6. Complementarity residual
// ============================================================

// The matrix residual is:
//
// R_i = (A V - rhs)_i
//
// With the backward Euler discretization used here,
// R_i corresponds to -dt times the discrete pricing operator.
//
// Therefore:
//
// Lower obstacle: R_i >= 0
// Continuation: R_i = 0
// Upper obstacle: R_i <= 0
//
// At coincident obstacles, no residual sign condition is imposed.

ResidualCheck checkComplementarity(const std::vector<double>& V, const std::vector<double>& rhs,
                                   const std::vector<double>& lower,
                                   const std::vector<double>& diag,
                                   const std::vector<double>& upper, const std::vector<double>& S,
                                   const Parameters& p) {
    ResidualCheck result;
    const int N = p.NS;

    for (int i = 1; i < N; ++i) {
        const double L = lowerObstacle(S[i], p);
        const double U = upperObstacle(S[i], p);
        const double scale = 1.0 + std::max(std::abs(L), std::abs(U));
        const double priceTol = p.tolerance * scale;

        const double residual = lower[i] * V[i - 1] + diag[i] * V[i] + upper[i] * V[i + 1] - rhs[i];

        const double residualScale = 1.0 + std::abs(rhs[i]);

        // Obstacle interval violation
        const double boundViolation = std::max({0.0, L - V[i], V[i] - U});

        const double normalizedBoundViolation = boundViolation / scale;

        if (normalizedBoundViolation > result.maxViolation) {
            result.maxViolation = normalizedBoundViolation;
        }

        // Coincident obstacles
        if (std::abs(U - L) <= priceTol) {
            continue;
        }

        const bool atLower = std::abs(V[i] - L) <= priceTol;
        const bool atUpper = std::abs(V[i] - U) <= priceTol;

        double violation = 0.0;
        std::string condition;

        if (atLower) {
            // R >= 0
            violation = std::max(0.0, -residual);
            condition = "Lower obstacle (R >= 0)";
        } else if (atUpper) {
            // R <= 0
            violation = std::max(0.0, residual);
            condition = "Upper obstacle (R <= 0)";
        } else {
            // Continuation: R = 0
            violation = std::abs(residual);
            condition = "Continuation (R = 0)";
        }

        const double normalizedViolation = violation / residualScale;

        if (normalizedViolation > result.maxViolation) {
            result.maxViolation = normalizedViolation;
        }
    }

    result.valid = result.maxViolation <= p.tolerance;
    return result;
}