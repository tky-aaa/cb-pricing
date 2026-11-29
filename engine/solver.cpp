
#include <algorithm>
#include <cmath>
#include <iomanip>
#include <limits>
#include <sstream>
#include <stdexcept>
#include <utility>
#include <vector>

#include "pricing.h"

class PricingSolver {
   public:
    explicit PricingSolver(const Parameters& parameters)
        : parameters_(parameters), N_(parameters_.NS), M_(parameters_.NT) {}

    PricingResult solve() {
        buildGrids();
        precomputeModelQuantities();
        initializeSolution();

        for (int n = M_ - 1; n >= 0; --n) {
            solveTimeStep(n);
        }

        return buildResult();
    }

   private:
    // Input parameters and dimensions
    const Parameters parameters_;
    const int N_;
    const int M_;
    double spatialStep() const { return (parameters_.Smax - parameters_.Smin) / N_; }
    double timeStep() const { return parameters_.maturity / M_; }

    // Grids
    std::vector<double> stocks_;
    std::vector<double> times_;

    // Precomputed model quantities
    std::vector<double> defaultIntensities_;
    std::vector<double> recoveries_;
    std::vector<double> lowerObstacles_;
    std::vector<double> upperObstacles_;

    double boundaryLow_ = 0.0;
    double boundaryHigh_ = 0.0;

    // Solution storage
    std::vector<double> Vnext_;
    std::vector<std::vector<double>> surface_;

    // PSOR work arrays
    std::vector<double> lower_;
    std::vector<double> diagonal_;
    std::vector<double> upper_;
    std::vector<double> rhsFull_;
    std::vector<double> Vwork_;

    // Solver diagnostics
    int maximumIterationsUsed_ = 0;
    double worstUpdate_ = 0.0;
    double worstResidual_ = 0.0;

    // Grid construction
    void buildGrids() {
        const double dS = spatialStep();
        const double dt = timeStep();

        stocks_.resize(N_ + 1);
        times_.resize(M_ + 1);

        for (int i = 0; i <= N_; ++i) {
            stocks_[i] = parameters_.Smin + i * dS;
        }

        for (int n = 0; n <= M_; ++n) {
            times_[n] = n * dt;
        }
    }

    // Model precomputation
    void precomputeModelQuantities() {
        defaultIntensities_.resize(N_ + 1);
        recoveries_.resize(N_ + 1);
        lowerObstacles_.resize(N_ + 1);
        upperObstacles_.resize(N_ + 1);

        for (int i = 0; i <= N_; ++i) {
            const double S = stocks_[i];

            defaultIntensities_[i] = defaultIntensity(S, parameters_);
            recoveries_[i] = recovery(S, parameters_);
            lowerObstacles_[i] = lowerObstacle(S, parameters_);
            upperObstacles_[i] = upperObstacle(S, parameters_);
        }

        boundaryLow_ = lowerBoundary(parameters_);
        boundaryHigh_ = upperBoundary(parameters_);
    }

    // Initial and terminal conditions
    void initializeSolution() {
        Vnext_.resize(N_ + 1);

        for (int i = 0; i <= N_; ++i) {
            Vnext_[i] = terminalPayoff(stocks_[i], parameters_);
        }

        surface_.assign(M_ + 1, std::vector<double>(N_ + 1, 0.0));

        surface_[M_] = Vnext_;

        lower_.assign(N_ + 1, 0.0);
        diagonal_.assign(N_ + 1, 0.0);
        upper_.assign(N_ + 1, 0.0);
        rhsFull_.assign(N_ + 1, 0.0);
        Vwork_.assign(N_ + 1, 0.0);
    }

    // Finite-difference matrix construction
    void buildMatrix(double r, double q) {
        const double dS = spatialStep();

        for (int i = 1; i < N_; ++i) {
            const double Si = stocks_[i];
            const double lambda = defaultIntensities_[i];

            const double drift = (r - q + parameters_.defaultStockJump * lambda) * Si;

            const double diffusion = 0.5 * parameters_.sigma * parameters_.sigma * Si * Si;

            double Am = diffusion / (dS * dS);
            double Ap = diffusion / (dS * dS);

            double Adiag = -2.0 * diffusion / (dS * dS) - (r + lambda);

            if (drift >= 0.0) {
                Ap += drift / dS;
                Adiag -= drift / dS;
            } else {
                Am += -drift / dS;
                Adiag += drift / dS;
            }

            const double dt = timeStep();

            lower_[i] = -dt * Am;
            diagonal_[i] = 1.0 - dt * Adiag;
            upper_[i] = -dt * Ap;

            if (diagonal_[i] <= 0.0 || lower_[i] > 0.0 || upper_[i] > 0.0) {
                throw std::runtime_error("Invalid matrix coefficients.");
            }
        }
    }

    // Right-hand side construction
    void buildRightHandSide() {
        const double dt = timeStep();

        for (int i = 1; i < N_; ++i) {
            rhsFull_[i] = Vnext_[i] + dt * defaultIntensities_[i] * recoveries_[i];
        }
    }

    // PSOR initial guess
    void initializeGuess() {
        Vwork_ = Vnext_;

        Vwork_[0] = boundaryLow_;
        Vwork_[N_] = boundaryHigh_;

        for (int i = 1; i < N_; ++i) {
            Vwork_[i] = std::clamp(Vwork_[i], lowerObstacles_[i], upperObstacles_[i]);
        }
    }

    // PSOR iteration
    bool solvePSOR(int& iterationsUsed, double& finalMaxChange, ResidualCheck& finalCheck) {
        bool converged = false;

        iterationsUsed = 0;
        finalMaxChange = std::numeric_limits<double>::infinity();

        for (int iter = 0; iter < parameters_.maxIterations; ++iter) {
            double maxChange = 0.0;

            for (int i = 1; i < N_; ++i) {
                const double gsValue =
                    (rhsFull_[i] - lower_[i] * Vwork_[i - 1] - upper_[i] * Vwork_[i + 1]) /
                    diagonal_[i];

                const double relaxedValue = Vwork_[i] + parameters_.omega * (gsValue - Vwork_[i]);

                const double newValue =
                    std::clamp(relaxedValue, lowerObstacles_[i], upperObstacles_[i]);

                maxChange = std::max(maxChange, std::abs(newValue - Vwork_[i]));

                Vwork_[i] = newValue;
            }

            iterationsUsed = iter + 1;
            finalMaxChange = maxChange;

            if (maxChange <= parameters_.tolerance) {
                const ResidualCheck check = checkComplementarity(
                    Vwork_, rhsFull_, lower_, diagonal_, upper_, stocks_, parameters_);

                if (check.valid) {
                    converged = true;
                    break;
                }
            }
        }

        finalCheck =
            checkComplementarity(Vwork_, rhsFull_, lower_, diagonal_, upper_, stocks_, parameters_);

        return converged;
    }

    // Diagnostics update
    void updateDiagnostics(int iterationsUsed, double finalMaxChange,
                           const ResidualCheck& finalCheck) {
        maximumIterationsUsed_ = std::max(maximumIterationsUsed_, iterationsUsed);

        worstUpdate_ = std::max(worstUpdate_, finalMaxChange);

        worstResidual_ = std::max(worstResidual_, finalCheck.maxViolation);
    }

    // Store converged solution
    void storeSolution(int n) {
        Vnext_ = Vwork_;
        surface_[n] = Vnext_;
    }

    // One backward time step
    void solveTimeStep(int n) {
        const double t = times_[n];

        const double r = parameters_.r(t);
        const double q = parameters_.q(t);

        buildMatrix(r, q);
        buildRightHandSide();
        initializeGuess();

        int iterationsUsed = 0;
        double finalMaxChange = 0.0;
        ResidualCheck finalCheck;

        const bool converged = solvePSOR(iterationsUsed, finalMaxChange, finalCheck);

        updateDiagnostics(iterationsUsed, finalMaxChange, finalCheck);

        if (!converged || !finalCheck.valid) {
            std::ostringstream message;

            message << std::setprecision(17) << "PSOR failed to converge at time index " << n
                    << ". Iterations = " << iterationsUsed << ", update = " << finalMaxChange
                    << ", complementarity violation = " << finalCheck.maxViolation;

            throw std::runtime_error(message.str());
        }

        storeSolution(n);
    }

    // Result construction
    PricingResult buildResult() {
        PricingResult result;

        result.stocks = std::move(stocks_);
        result.times = std::move(times_);
        result.surface = std::move(surface_);

        result.maximumIterationsUsed = maximumIterationsUsed_;
        result.worstUpdate = worstUpdate_;
        result.worstResidual = worstResidual_;

        result.regions.resize((M_ + 1) * (N_ + 1));

        for (int n = 0; n <= M_; ++n) {
            for (int i = 0; i <= N_; ++i) {
                result.regions[n * (N_ + 1) + i] =
                    exerciseRegion(result.stocks[i], result.surface[n][i], parameters_,
                                   10.0 * parameters_.tolerance);
            }
        }

        return result;
    }
};

// Public pricing function
PricingResult priceConvertibleBond(const Parameters& p) {
    validateParameters(p);

    PricingSolver solver(p);
    return solver.solve();
}
