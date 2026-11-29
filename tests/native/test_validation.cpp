
#include <limits>
#include <stdexcept>
#include <string>

#include "../../engine/pricing.h"

namespace {

void expectInvalid(const Parameters& parameters, const std::string& message) {
    try {
        validateParameters(parameters);
    } catch (const std::invalid_argument&) {
        return;
    }

    throw std::runtime_error(message + ": expected std::invalid_argument");
}

}  // namespace

void testValidation() {
    // Default parameters must be valid.
    Parameters p;
    validateParameters(p);

    // Non-finite scalar parameters.
    expectInvalid(
        [] {
            Parameters x;
            x.maturity = std::numeric_limits<double>::quiet_NaN();
            return x;
        }(),
        "maturity: NaN");

    expectInvalid(
        [] {
            Parameters x;
            x.face = std::numeric_limits<double>::infinity();
            return x;
        }(),
        "face: infinity");

    expectInvalid(
        [] {
            Parameters x;
            x.conversionRatio = std::numeric_limits<double>::quiet_NaN();
            return x;
        }(),
        "conversionRatio: NaN");

    expectInvalid(
        [] {
            Parameters x;
            x.putPrice = std::numeric_limits<double>::infinity();
            return x;
        }(),
        "putPrice: infinity");

    expectInvalid(
        [] {
            Parameters x;
            x.callPrice = std::numeric_limits<double>::quiet_NaN();
            return x;
        }(),
        "callPrice: NaN");

    expectInvalid(
        [] {
            Parameters x;
            x.recoveryRate = std::numeric_limits<double>::quiet_NaN();
            return x;
        }(),
        "recoveryRate: NaN");

    expectInvalid(
        [] {
            Parameters x;
            x.defaultStockJump = std::numeric_limits<double>::infinity();
            return x;
        }(),
        "defaultStockJump: infinity");

    expectInvalid(
        [] {
            Parameters x;
            x.theta = std::numeric_limits<double>::quiet_NaN();
            return x;
        }(),
        "theta: NaN");

    expectInvalid(
        [] {
            Parameters x;
            x.c = std::numeric_limits<double>::infinity();
            return x;
        }(),
        "c: infinity");

    expectInvalid(
        [] {
            Parameters x;
            x.b = std::numeric_limits<double>::quiet_NaN();
            return x;
        }(),
        "b: NaN");

    expectInvalid(
        [] {
            Parameters x;
            x.sigma = std::numeric_limits<double>::infinity();
            return x;
        }(),
        "sigma: infinity");

    expectInvalid(
        [] {
            Parameters x;
            x.Smin = std::numeric_limits<double>::quiet_NaN();
            return x;
        }(),
        "Smin: NaN");

    expectInvalid(
        [] {
            Parameters x;
            x.Smax = std::numeric_limits<double>::infinity();
            return x;
        }(),
        "Smax: infinity");

    expectInvalid(
        [] {
            Parameters x;
            x.omega = std::numeric_limits<double>::quiet_NaN();
            return x;
        }(),
        "omega: NaN");

    expectInvalid(
        [] {
            Parameters x;
            x.tolerance = std::numeric_limits<double>::infinity();
            return x;
        }(),
        "tolerance: infinity");

    // Contract terms.
    {
        Parameters x;
        x.maturity = 0.0;
        expectInvalid(x, "maturity must be positive");
    }

    {
        Parameters x;
        x.face = 0.0;
        expectInvalid(x, "face must be positive");
    }

    {
        Parameters x;
        x.conversionRatio = 0.0;
        expectInvalid(x, "conversionRatio must be positive");
    }

    {
        Parameters x;
        x.putPrice = -1.0;
        expectInvalid(x, "negative putPrice");
    }

    {
        Parameters x;
        x.callPrice = -1.0;
        expectInvalid(x, "negative callPrice");
    }

    {
        Parameters x;
        x.callPrice = 99.0;
        expectInvalid(x, "callPrice below putPrice");
    }

    {
        Parameters x;
        x.recoveryRate = -0.1;
        expectInvalid(x, "recoveryRate below zero");
    }

    {
        Parameters x;
        x.recoveryRate = 1.1;
        expectInvalid(x, "recoveryRate above one");
    }

    {
        Parameters x;
        x.defaultStockJump = -0.1;
        expectInvalid(x, "negative defaultStockJump");
    }

    {
        Parameters x;
        x.defaultStockJump = 1.0;
        expectInvalid(x, "defaultStockJump equal to one");
    }

    // Default intensity parameters.
    {
        Parameters x;
        x.theta = -0.1;
        expectInvalid(x, "negative theta");
    }

    {
        Parameters x;
        x.c = 0.0;
        expectInvalid(x, "zero c");
    }

    {
        Parameters x;
        x.b = 0.0;
        expectInvalid(x, "non-positive b");
    }

    // Market and grid parameters.
    {
        Parameters x;
        x.sigma = 0.0;
        expectInvalid(x, "non-positive sigma");
    }

    {
        Parameters x;
        x.Smin = 0.0;
        expectInvalid(x, "non-positive Smin");
    }

    {
        Parameters x;
        x.Smax = x.Smin;
        expectInvalid(x, "Smax equal to Smin");
    }

    {
        Parameters x;
        x.NS = 1;
        expectInvalid(x, "NS below minimum");
    }

    {
        Parameters x;
        x.NT = 0;
        expectInvalid(x, "NT below minimum");
    }

    // PSOR parameters.
    {
        Parameters x;
        x.omega = 0.0;
        expectInvalid(x, "omega equal to zero");
    }

    {
        Parameters x;
        x.omega = 2.0;
        expectInvalid(x, "omega equal to two");
    }

    {
        Parameters x;
        x.maxIterations = 0;
        expectInvalid(x, "non-positive maxIterations");
    }

    {
        Parameters x;
        x.tolerance = 0.0;
        expectInvalid(x, "non-positive tolerance");
    }

    // Rate functions.
    {
        Parameters x;
        x.r = nullptr;
        expectInvalid(x, "missing r function");
    }

    {
        Parameters x;
        x.q = nullptr;
        expectInvalid(x, "missing q function");
    }

    {
        Parameters x;
        x.r = [](double) { return std::numeric_limits<double>::quiet_NaN(); };
        expectInvalid(x, "non-finite r(t)");
    }

    {
        Parameters x;
        x.q = [](double) { return std::numeric_limits<double>::infinity(); };
        expectInvalid(x, "non-finite q(t)");
    }

    // Upper boundary consistency.
    {
        Parameters x;
        x.Smax = 50.0;
        expectInvalid(x, "upper boundary below put and call prices");
    }

    // Terminal payoff must lie inside the obstacle interval.
    {
        Parameters x;
        x.putPrice = 101.0;
        expectInvalid(x, "terminal payoff below lower obstacle");
    }

    {
        Parameters x;
        x.putPrice = 90.0;
        x.callPrice = 99.0;
        expectInvalid(x, "terminal payoff above upper obstacle");
    }
}
