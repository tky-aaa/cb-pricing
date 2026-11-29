
#include <algorithm>
#include <cmath>
#include <stdexcept>
#include <string>
#include <vector>

#include "../../engine/pricing.h"

namespace {

void expect(bool condition, const std::string& message) {
    if (!condition) {
        throw std::runtime_error(message);
    }
}

void expectNear(double actual, double expected, double tolerance, const std::string& message) {
    if (!std::isfinite(actual) || std::abs(actual - expected) > tolerance) {
        throw std::runtime_error(message + ": expected " + std::to_string(expected) + ", got " +
                                 std::to_string(actual));
    }
}

}  // namespace

void testSolver() {
    Parameters p;

    // Use a smaller grid for testing.
    p.NS = 40;
    p.NT = 40;
    p.tolerance = 1.0e-9;
    p.maxIterations = 10000;

    const PricingResult result = priceConvertibleBond(p);

    const int expectedStockCount = p.NS + 1;
    const int expectedTimeCount = p.NT + 1;

    // Result dimensions.
    expect(static_cast<int>(result.stocks.size()) == expectedStockCount, "Solver: stock grid size");

    expect(static_cast<int>(result.times.size()) == expectedTimeCount, "Solver: time grid size");

    expect(static_cast<int>(result.surface.size()) == expectedTimeCount,
           "Solver: surface row count");

    expect(static_cast<int>(result.regions.size()) == expectedTimeCount * expectedStockCount,
           "Solver: region count");

    for (const auto& row : result.surface) {
        expect(static_cast<int>(row.size()) == expectedStockCount, "Solver: surface column count");
    }

    // Grid endpoints.
    expectNear(result.stocks.front(), p.Smin, 1e-12, "Solver: minimum stock");

    expectNear(result.stocks.back(), p.Smax, 1e-12, "Solver: maximum stock");

    expectNear(result.times.front(), 0.0, 1e-12, "Solver: initial time");

    expectNear(result.times.back(), p.maturity, 1e-12, "Solver: maturity time");

    // Grid monotonicity.
    for (int i = 1; i <= p.NS; ++i) {
        expect(result.stocks[i] > result.stocks[i - 1],
               "Solver: stock grid must be strictly increasing");
    }

    for (int n = 1; n <= p.NT; ++n) {
        expect(result.times[n] > result.times[n - 1],
               "Solver: time grid must be strictly increasing");
    }

    // Terminal condition.
    for (int i = 0; i <= p.NS; ++i) {
        const double expected = terminalPayoff(result.stocks[i], p);

        expectNear(result.surface[p.NT][i], expected, 1e-12, "Solver: terminal payoff");
    }

    // Boundary conditions at every time node.
    const double expectedLow = lowerBoundary(p);
    const double expectedHigh = upperBoundary(p);

    for (int n = 0; n <= p.NT; ++n) {
        expectNear(result.surface[n].front(), expectedLow, 1e-12, "Solver: lower boundary");

        expectNear(result.surface[n].back(), expectedHigh, 1e-12, "Solver: upper boundary");
    }

    // Obstacle constraints and finite prices.
    for (int n = 0; n <= p.NT; ++n) {
        for (int i = 0; i <= p.NS; ++i) {
            const double S = result.stocks[i];
            const double V = result.surface[n][i];

            expect(std::isfinite(V), "Solver: price must be finite");

            expect(V >= lowerObstacle(S, p) - 1e-8, "Solver: price below lower obstacle");

            expect(V <= upperObstacle(S, p) + 1e-8, "Solver: price above upper obstacle");
        }
    }

    // Exercise-region classifications.
    const std::vector<std::string> validRegions = {
        "Put", "Call", "Conversion", "Continuation", "Boundary", "Conversion/Boundary"};

    for (const std::string& region : result.regions) {
        expect(std::find(validRegions.begin(), validRegions.end(), region) != validRegions.end(),
               "Solver: unknown exercise region: " + region);
    }

    // PSOR convergence diagnostics.
    expect(result.maximumIterationsUsed > 0, "Solver: maximum iteration count must be positive");

    expect(result.maximumIterationsUsed <= p.maxIterations,
           "Solver: iteration count exceeds maximum");

    expect(result.worstUpdate <= p.tolerance, "Solver: worst update exceeds tolerance");

    expect(result.worstResidual <= p.tolerance,
           "Solver: complementarity violation exceeds tolerance");

    // Invalid parameters must be rejected.
    Parameters invalid = p;
    invalid.NS = 1;

    bool exceptionThrown = false;

    try {
        priceConvertibleBond(invalid);
    } catch (const std::invalid_argument&) {
        exceptionThrown = true;
    }

    expect(exceptionThrown, "Solver: invalid parameters must be rejected");
}
