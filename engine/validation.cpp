#include <cmath>
#include <stdexcept>
#include <string>

#include "pricing.h"

void validateParameters(const Parameters& p) {
    auto requireFinite = [](double x, const std::string& name) {
        if (!std::isfinite(x)) {
            throw std::invalid_argument(name + " must be finite.");
        }
    };

    requireFinite(p.maturity, "maturity");
    requireFinite(p.face, "face");
    requireFinite(p.conversionRatio, "conversionRatio");
    requireFinite(p.putPrice, "putPrice");
    requireFinite(p.callPrice, "callPrice");
    requireFinite(p.recoveryRate, "recoveryRate");
    requireFinite(p.defaultStockJump, "defaultStockJump");
    requireFinite(p.theta, "theta");
    requireFinite(p.c, "c");
    requireFinite(p.b, "b");
    requireFinite(p.sigma, "sigma");
    requireFinite(p.Smin, "Smin");
    requireFinite(p.Smax, "Smax");
    requireFinite(p.omega, "omega");
    requireFinite(p.tolerance, "tolerance");

    if (p.maturity <= 0.0) throw std::invalid_argument("maturity must be positive.");

    if (p.face <= 0.0) throw std::invalid_argument("face must be positive.");

    if (p.conversionRatio <= 0.0) throw std::invalid_argument("conversionRatio must be positive.");

    if (p.putPrice < 0.0 || p.callPrice < 0.0)
        throw std::invalid_argument("Put and call prices must be non-negative.");

    if (p.callPrice < p.putPrice)
        throw std::invalid_argument("callPrice must be greater than or equal to putPrice.");

    if (p.recoveryRate < 0.0 || p.recoveryRate > 1.0)
        throw std::invalid_argument("recoveryRate must be in [0, 1].");

    if (p.defaultStockJump < 0.0 || p.defaultStockJump >= 1.0)
        throw std::invalid_argument("defaultStockJump must be in [0, 1).");

    if (p.theta < 0.0 || p.c < 0.0 || p.b <= 0.0)
        throw std::invalid_argument("Invalid default intensity parameters.");

    if (p.sigma <= 0.0) throw std::invalid_argument("sigma must be positive.");

    if (p.Smin <= 0.0 || p.Smax <= p.Smin) throw std::invalid_argument("Require 0 < Smin < Smax.");

    if (p.NS < 2 || p.NT < 1)
        throw std::invalid_argument("NS must be at least 2 and NT must be positive.");

    if (p.omega <= 0.0 || p.omega >= 2.0)
        throw std::invalid_argument("PSOR omega must lie in (0, 2).");

    if (p.maxIterations <= 0) throw std::invalid_argument("maxIterations must be positive.");

    if (p.tolerance <= 0.0) throw std::invalid_argument("tolerance must be positive.");

    if (!p.r || !p.q) throw std::invalid_argument("Rate functions r and q must be provided.");

    // Upper boundary consistency
    const double upperStockValue = p.conversionRatio * p.Smax;

    if (upperStockValue < p.putPrice || upperStockValue < p.callPrice) {
        throw std::invalid_argument("Smax is too small: upper obstacles do not coincide.");
    }

    // The current implementation uses the c > 0
    // lower-boundary approximation.
    if (p.c <= 0.0) {
        throw std::invalid_argument(
            "This implementation requires c > 0 "
            "for its lower-boundary assumption.");
    }

    // Check the terminal payoff against both obstacles.
    for (int i = 0; i <= p.NS; ++i) {
        const double dS = (p.Smax - p.Smin) / p.NS;
        const double S = p.Smin + i * dS;

        const double g = terminalPayoff(S, p);
        const double L = lowerObstacle(S, p);
        const double U = upperObstacle(S, p);

        if (g < L || g > U) {
            throw std::invalid_argument("Terminal payoff is outside the obstacle interval.");
        }
    }

    // Check time-dependent rates at all time nodes.
    for (int n = 0; n <= p.NT; ++n) {
        const double t = p.maturity * n / p.NT;

        const double rt = p.r(t);
        const double qt = p.q(t);

        requireFinite(rt, "r(t)");
        requireFinite(qt, "q(t)");
    }
}
