
#include <algorithm>
#include <cmath>
#include <stdexcept>

#include "pricing.h"

// ============================================================
// Model functions
// ============================================================

double lowerObstacle(double S, const Parameters& p) {
    return std::max(p.putPrice, p.conversionRatio * S);
}

double upperObstacle(double S, const Parameters& p) {
    return std::max(p.callPrice, p.conversionRatio * S);
}

double defaultIntensity(double S, const Parameters& p) {
    if (S <= 0.0) {
        throw std::domain_error("Stock price must be positive.");
    }

    return p.theta + p.c / std::pow(S, p.b);
}

double recovery(double S, const Parameters& p) {
    return std::max(p.recoveryRate * p.face, p.conversionRatio * (1.0 - p.defaultStockJump) * S);
}

// Contractual maturity payoff.
// No clipping to the obstacle interval is performed.
double terminalPayoff(double S, const Parameters& p) {
    return std::max(p.face, p.conversionRatio * S);
}

// ============================================================
// Boundary conditions
// ============================================================

// Lower boundary assumption:
//
// For c > 0, use the projected recovery value as an
// asymptotic boundary approximation:
//
// V(Smin,t) = clamp(H(Smin), L(Smin), U(Smin)).
//
// This is an explicit numerical/modeling assumption.
// It is not claimed to be a universally valid theorem.
double lowerBoundary(const Parameters& p) {
    if (p.c <= 0.0) {
        throw std::invalid_argument("The current lower-boundary assumption requires c > 0.");
    }

    const double S = p.Smin;

    return std::clamp(recovery(S, p), lowerObstacle(S, p), upperObstacle(S, p));
}

// Upper boundary:
//
// If L(Smax) = U(Smax) = kappa*Smax,
// the price is fixed at this common obstacle value.
double upperBoundary(const Parameters& p) { return p.conversionRatio * p.Smax; }
