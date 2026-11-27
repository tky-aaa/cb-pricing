#include "cb_pricing.h"


#include <algorithm>
#include <cmath>
#include <fstream>
#include <functional>
#include <iomanip>
#include <iostream>
#include <limits>
#include <stdexcept>
#include <string>
#include <vector>

// ============================================================
// 1. Parameters
// ============================================================

// 2. Model functions
// ============================================================

double lowerObstacle(double S, const Parameters &p) {
  return std::max(p.putPrice, p.conversionRatio * S);
}

double upperObstacle(double S, const Parameters &p) {
  return std::max(p.callPrice, p.conversionRatio * S);
}

double defaultIntensity(double S, const Parameters &p) {
  if (S <= 0.0) {
    throw std::domain_error("Stock price must be positive.");
  }

  return p.theta + p.c / std::pow(S, p.b);
}

double recovery(double S, const Parameters &p) {
  return std::max(p.recoveryRate * p.face,
                  p.conversionRatio * (1.0 - p.defaultStockJump) * S);
}

// Contractual maturity payoff.
// No clipping to the obstacle interval is performed.
double terminalPayoff(double S, const Parameters &p) {
  return std::max(p.face, p.conversionRatio * S);
}

// ============================================================
// 3. Boundary conditions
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
double lowerBoundary(const Parameters &p) {
  if (p.c <= 0.0) {
    throw std::invalid_argument(
        "The current lower-boundary assumption requires c > 0.");
  }

  const double S = p.Smin;

  return std::clamp(recovery(S, p), lowerObstacle(S, p), upperObstacle(S, p));
}

// Upper boundary:
//
// If L(Smax) = U(Smax) = kappa*Smax,
// the price is fixed at this common obstacle value.
double upperBoundary(const Parameters &p) { return p.conversionRatio * p.Smax; }

// ============================================================
// 4. Validation
// ============================================================

void validateParameters(const Parameters &p) {
  auto requireFinite = [](double x, const std::string &name) {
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
  requireFinite(p.initialStock, "initialStock");
  requireFinite(p.omega, "omega");
  requireFinite(p.tolerance, "tolerance");

  if (p.maturity <= 0.0)
    throw std::invalid_argument("maturity must be positive.");

  if (p.face <= 0.0)
    throw std::invalid_argument("face must be positive.");

  if (p.conversionRatio <= 0.0)
    throw std::invalid_argument("conversionRatio must be positive.");

  if (p.putPrice < 0.0 || p.callPrice < 0.0)
    throw std::invalid_argument("Put and call prices must be non-negative.");

  if (p.callPrice < p.putPrice)
    throw std::invalid_argument(
        "callPrice must be greater than or equal to putPrice.");

  if (p.recoveryRate < 0.0 || p.recoveryRate > 1.0)
    throw std::invalid_argument("recoveryRate must be in [0, 1].");

  if (p.defaultStockJump < 0.0 || p.defaultStockJump >= 1.0)
    throw std::invalid_argument("defaultStockJump must be in [0, 1).");

  if (p.theta < 0.0 || p.c < 0.0 || p.b <= 0.0)
    throw std::invalid_argument("Invalid default intensity parameters.");

  if (p.sigma <= 0.0)
    throw std::invalid_argument("sigma must be positive.");

  if (p.Smin <= 0.0 || p.Smax <= p.Smin)
    throw std::invalid_argument("Require 0 < Smin < Smax.");

  if (p.initialStock < p.Smin || p.initialStock > p.Smax)
    throw std::invalid_argument("initialStock must lie in [Smin, Smax].");

  if (p.NS < 2 || p.NT < 1)
    throw std::invalid_argument(
        "NS must be at least 2 and NT must be positive.");

  if (p.omega <= 0.0 || p.omega >= 2.0)
    throw std::invalid_argument("PSOR omega must lie in (0, 2).");

  if (p.maxIterations <= 0)
    throw std::invalid_argument("maxIterations must be positive.");

  if (p.tolerance <= 0.0)
    throw std::invalid_argument("tolerance must be positive.");

  if (!p.r || !p.q)
    throw std::invalid_argument("Rate functions r and q must be provided.");

  // Upper boundary consistency
  const double upperStockValue = p.conversionRatio * p.Smax;

  if (upperStockValue < p.putPrice || upperStockValue < p.callPrice) {
    throw std::invalid_argument(
        "Smax is too small: upper obstacles do not coincide.");
  }

  // The current implementation uses the c > 0
  // lower-boundary approximation.
  if (p.c <= 0.0) {
    throw std::invalid_argument("This implementation requires c > 0 "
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
      throw std::invalid_argument(
          "Terminal payoff is outside the obstacle interval.");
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

// ============================================================
// 5. Exercise-region classification
// ============================================================

std::string exerciseRegion(double S, double V, const Parameters &p,
                           double priceTolerance) {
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

  if (atLower && atUpper)
    return "Boundary";

  if (atLower) {
    if (p.putPrice >= p.conversionRatio * S)
      return "Put";

    return "Conversion";
  }

  if (atUpper) {
    if (p.callPrice >= p.conversionRatio * S)
      return "Call";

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
// Continuation:    R_i = 0
// Upper obstacle: R_i <= 0
//
// At coincident obstacles, no residual sign condition is imposed.

ResidualCheck checkComplementarity(const std::vector<double> &V,
                                   const std::vector<double> &rhs,
                                   const std::vector<double> &lower,
                                   const std::vector<double> &diag,
                                   const std::vector<double> &upper,
                                   const std::vector<double> &S,
                                   const Parameters &p) {
  ResidualCheck result;

  const int N = p.NS;

  for (int i = 1; i < N; ++i) {
    const double L = lowerObstacle(S[i], p);
    const double U = upperObstacle(S[i], p);

    const double scale = 1.0 + std::max(std::abs(L), std::abs(U));

    const double priceTol = p.tolerance * scale;

    const double residual =
        lower[i] * V[i - 1] + diag[i] * V[i] + upper[i] * V[i + 1] - rhs[i];

    const double residualScale = 1.0 + std::abs(rhs[i]);

    // Obstacle interval violation
    const double boundViolation = std::max({0.0, L - V[i], V[i] - U});

    result.maxViolation = std::max(result.maxViolation, boundViolation / scale);

    // Coincident obstacles
    if (std::abs(U - L) <= priceTol) {
      continue;
    }

    const bool atLower = std::abs(V[i] - L) <= priceTol;

    const bool atUpper = std::abs(V[i] - U) <= priceTol;

    double violation = 0.0;

    if (atLower) {
      // R >= 0
      violation = std::max(0.0, -residual);
    } else if (atUpper) {
      // R <= 0
      violation = std::max(0.0, residual);
    } else {
      // Continuation: R = 0
      violation = std::abs(residual);
    }

    result.maxViolation =
        std::max(result.maxViolation, violation / residualScale);
  }

  result.valid = result.maxViolation <= p.tolerance;

  return result;
}

// ============================================================
// 7. CSV export
// ============================================================

// ============================================================
// 8. Linear interpolation
// ============================================================

double interpolate(double targetS, const std::vector<double> &S,
                   const std::vector<double> &V) {
  if (targetS < S.front() || targetS > S.back()) {
    throw std::out_of_range("Interpolation target is outside the stock grid.");
  }

  auto it = std::lower_bound(S.begin(), S.end(), targetS);

  if (it == S.begin())
    return V.front();

  if (it == S.end())
    return V.back();

  const int right = static_cast<int>(it - S.begin());

  const int left = right - 1;

  const double weight = (targetS - S[left]) / (S[right] - S[left]);

  return (1.0 - weight) * V[left] + weight * V[right];
}

// ============================================================
// 9. Main pricing routine
// ============================================================


// ============================================================
// 9. Pricing engine
// ============================================================

PricingResult priceConvertibleBond(const Parameters &p) {
    validateParameters(p);

    const int N = p.NS;
    const int M = p.NT;

    const double dS = (p.Smax - p.Smin) / N;
    const double dt = p.maturity / M;

    // Build grids
    std::vector<double> S(N + 1);
    std::vector<double> times(M + 1);

    for (int i = 0; i <= N; ++i) {
        S[i] = p.Smin + i * dS;
    }

    for (int n = 0; n <= M; ++n) {
        times[n] = n * dt;
    }

    // Precompute state-dependent model quantities
    std::vector<double> lambda(N + 1);
    std::vector<double> H(N + 1);
    std::vector<double> L(N + 1);
    std::vector<double> U(N + 1);

    for (int i = 0; i <= N; ++i) {
        lambda[i] = defaultIntensity(S[i], p);
        H[i] = recovery(S[i], p);
        L[i] = lowerObstacle(S[i], p);
        U[i] = upperObstacle(S[i], p);
    }

    // Boundary values
    const double boundaryLow = lowerBoundary(p);
    const double boundaryHigh = upperBoundary(p);

    // Terminal condition
    std::vector<double> Vnext(N + 1);

    for (int i = 0; i <= N; ++i) {
        Vnext[i] = terminalPayoff(S[i], p);
    }

    // Surface storage
    std::vector<std::vector<double>> surface(
        M + 1, std::vector<double>(N + 1, 0.0)
    );

    surface[M] = Vnext;

    // Tridiagonal matrix storage
    std::vector<double> lower(N + 1, 0.0);
    std::vector<double> diag(N + 1, 0.0);
    std::vector<double> upper(N + 1, 0.0);
    std::vector<double> rhsFull(N + 1, 0.0);
    std::vector<double> rhsSolve(N + 1, 0.0);
    std::vector<double> Vwork(N + 1, 0.0);

    // Backward time stepping
    int maximumIterationsUsed = 0;
    double worstUpdate = 0.0;
    double worstResidual = 0.0;

    for (int n = M - 1; n >= 0; --n) {
        const double t = times[n];
        const double r = p.r(t);
        const double q = p.q(t);

        // Build the matrix for this time step
        for (int i = 1; i < N; ++i) {
            const double Si = S[i];
            const double lam = lambda[i];
            const double drift =
                (r - q + p.defaultStockJump * lam) * Si;
            const double diffusion =
                0.5 * p.sigma * p.sigma * Si * Si;

            double Am = diffusion / (dS * dS);
            double Ap = diffusion / (dS * dS);
            double Adiag =
                -2.0 * diffusion / (dS * dS) - (r + lam);

            // Monotone one-sided drift discretization
            if (drift >= 0.0) {
                Ap += drift / dS;
                Adiag -= drift / dS;
            } else {
                Am += -drift / dS;
                Adiag += drift / dS;
            }

            lower[i] = -dt * Am;
            diag[i] = 1.0 - dt * Adiag;
            upper[i] = -dt * Ap;

            if (diag[i] <= 0.0 || lower[i] > 0.0 || upper[i] > 0.0) {
                throw std::runtime_error("Invalid matrix coefficients.");
            }
        }

        // Build the right-hand side
        for (int i = 1; i < N; ++i) {
            rhsFull[i] = Vnext[i] + dt * lambda[i] * H[i];
            rhsSolve[i] = rhsFull[i];
        }

        // Move known boundary values to the RHS
        rhsSolve[1] -= lower[1] * boundaryLow;
        rhsSolve[N - 1] -= upper[N - 1] * boundaryHigh;

        // Initial guess
        Vwork = Vnext;
        Vwork[0] = boundaryLow;
        Vwork[N] = boundaryHigh;

        for (int i = 1; i < N; ++i) {
            Vwork[i] = std::clamp(Vwork[i], L[i], U[i]);
        }

        // PSOR iteration
        bool converged = false;
        int iterationsUsed = 0;
        double finalMaxChange =
            std::numeric_limits<double>::infinity();

        for (int iter = 0; iter < p.maxIterations; ++iter) {
            double maxChange = 0.0;

            for (int i = 1; i < N; ++i) {
                const double gsValue =
                    (rhsSolve[i]
                     - lower[i] * Vwork[i - 1]
                     - upper[i] * Vwork[i + 1]) / diag[i];

                const double relaxedValue =
                    Vwork[i] + p.omega * (gsValue - Vwork[i]);

                const double newValue =
                    std::clamp(relaxedValue, L[i], U[i]);

                maxChange =
                    std::max(maxChange, std::abs(newValue - Vwork[i]));

                Vwork[i] = newValue;
            }

            iterationsUsed = iter + 1;
            finalMaxChange = maxChange;

            if (maxChange <= p.tolerance) {
                const ResidualCheck check =
                    checkComplementarity(
                        Vwork, rhsFull, lower, diag, upper, S, p
                    );

                if (check.valid) {
                    converged = true;
                    break;
                }
            }
        }

        maximumIterationsUsed =
            std::max(maximumIterationsUsed, iterationsUsed);

        worstUpdate = std::max(worstUpdate, finalMaxChange);

        const ResidualCheck finalCheck =
            checkComplementarity(
                Vwork, rhsFull, lower, diag, upper, S, p
            );

        worstResidual =
            std::max(worstResidual, finalCheck.maxViolation);

        if (!converged || !finalCheck.valid) {
            throw std::runtime_error(
                "PSOR failed to converge at time index "
                + std::to_string(n)
                + ". Iterations = " + std::to_string(iterationsUsed)
                + ", update = " + std::to_string(finalMaxChange)
                + ", complementarity violation = "
                + std::to_string(finalCheck.maxViolation)
            );
        }

        // Store the converged solution
        Vnext = Vwork;
        surface[n] = Vnext;
    }

    // Assemble the result
    PricingResult pricingResult;

    pricingResult.stocks = std::move(S);
    pricingResult.times = std::move(times);
    pricingResult.surface = std::move(surface);

    pricingResult.initialPrice =
        interpolate(
            p.initialStock,
            pricingResult.stocks,
            pricingResult.surface[0]
        );

    pricingResult.maximumIterationsUsed = maximumIterationsUsed;
    pricingResult.worstUpdate = worstUpdate;
    pricingResult.worstResidual = worstResidual;

    // Classify exercise regions on the C++ side.
    pricingResult.regions.resize(
        (M + 1) * (N + 1)
    );

    for (int n = 0; n <= M; ++n) {
        for (int i = 0; i <= N; ++i) {
            pricingResult.regions[n * (N + 1) + i] =
                exerciseRegion(
                    pricingResult.stocks[i],
                    pricingResult.surface[n][i],
                    p,
                    10.0 * p.tolerance
                );
        }
    }

    return pricingResult;
}

// ============================================================
// 10. CSV export
// ============================================================

void exportSurface(
    const PricingResult &result,
    const Parameters &p
) {
    std::ofstream file(p.outputFile);

    if (!file) {
        throw std::runtime_error("Could not open output CSV file.");
    }

    file << std::setprecision(15);
    file << "time,stock,price,region\n";

    for (int n = 0; n <= p.NT; ++n) {
        for (int i = 0; i <= p.NS; ++i) {
            const int index = n * (p.NS + 1) + i;

            file << result.times[n] << ","
                 << result.stocks[i] << ","
                 << result.surface[n][i] << ","
                 << result.regions[index] << "\n";
        }
    }

    if (!file) {
        throw std::runtime_error(
            "An error occurred while writing the CSV file."
        );
    }
}
