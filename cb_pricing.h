#ifndef CB_PRICING_H
#define CB_PRICING_H

#include <functional>
#include <string>
#include <vector>

struct Parameters {
    // Contract terms
    double maturity = 5.0;
    double face = 100.0;
    double conversionRatio = 1.0;
    double putPrice = 100.0;
    double callPrice = 105.0;

    // Default model
    double recoveryRate = 0.40;
    double defaultStockJump = 0.20;
    double theta = 0.02;
    double c = 0.15;
    double b = 1.0;

    // Market parameters
    double sigma = 0.25;

    // Time-dependent market rates
    std::function<double(double)> r = [](double) { return 0.03; };
    std::function<double(double)> q = [](double) { return 0.01; };

    // Spatial and temporal domain
    double Smin = 0.01;
    double Smax = 300.0;
    double initialStock = 50.0;

    int NS = 400;
    int NT = 400;

    // PSOR settings
    double omega = 1.25;
    int maxIterations = 10000;
    double tolerance = 1.0e-10;

    // Output
    std::string outputFile = "cb_price_surface.csv";
};

struct ResidualCheck {
    double maxViolation = 0.0;
    bool valid = true;
};

struct PricingResult {
    std::vector<double> stocks;
    std::vector<double> times;
    std::vector<std::vector<double>> surface;
    std::vector<std::string> regions;

    double initialPrice = 0.0;
    int maximumIterationsUsed = 0;
    double worstUpdate = 0.0;
    double worstResidual = 0.0;
};

void validateParameters(const Parameters &p);

double lowerObstacle(double S, const Parameters &p);
double upperObstacle(double S, const Parameters &p);
double defaultIntensity(double S, const Parameters &p);
double recovery(double S, const Parameters &p);
double terminalPayoff(double S, const Parameters &p);

double lowerBoundary(const Parameters &p);
double upperBoundary(const Parameters &p);

std::string exerciseRegion(
    double S,
    double V,
    const Parameters &p,
    double priceTolerance
);

ResidualCheck checkComplementarity(
    const std::vector<double> &V,
    const std::vector<double> &rhs,
    const std::vector<double> &lower,
    const std::vector<double> &diag,
    const std::vector<double> &upper,
    const std::vector<double> &S,
    const Parameters &p
);

double interpolate(
    double targetS,
    const std::vector<double> &S,
    const std::vector<double> &V
);

PricingResult priceConvertibleBond(const Parameters &p);

void exportSurface(
    const PricingResult &result,
    const Parameters &p
);

#endif
