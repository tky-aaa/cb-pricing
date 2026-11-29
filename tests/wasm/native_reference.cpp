
#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

#include "../../engine/pricing.h"

int regionCode(const std::string& region) {
    if (region == "Put") return 0;
    if (region == "Call") return 1;
    if (region == "Conversion") return 2;
    if (region == "Continuation") return 3;
    if (region == "Boundary") return 4;
    if (region == "Conversion/Boundary") return 5;

    throw std::runtime_error("Unknown exercise region: " + region);
}

template <typename T>
void printArray(const std::vector<T>& values) {
    std::cout << '[';

    for (std::size_t i = 0; i < values.size(); ++i) {
        if (i > 0) std::cout << ',';
        std::cout << values[i];
    }

    std::cout << ']';
}

int main() {
    Parameters p;

    p.maturity = 5.0;
    p.face = 100.0;
    p.conversionRatio = 1.0;
    p.putPrice = 100.0;
    p.callPrice = 105.0;
    p.recoveryRate = 0.40;
    p.defaultStockJump = 0.20;
    p.theta = 0.02;
    p.c = 0.15;
    p.b = 1.0;
    p.sigma = 0.25;
    p.r = [](double) { return 0.03; };
    p.q = [](double) { return 0.01; };
    p.Smin = 0.01;
    p.Smax = 300.0;
    p.NS = 40;
    p.NT = 40;
    p.omega = 1.25;
    p.maxIterations = 10000;
    p.tolerance = 1.0e-9;

    const PricingResult result = priceConvertibleBond(p);

    std::vector<double> prices;
    prices.reserve(result.stocks.size() * result.times.size());

    for (const auto& timeSlice : result.surface) {
        prices.insert(prices.end(), timeSlice.begin(), timeSlice.end());
    }

    std::vector<int> regions;
    regions.reserve(result.regions.size());

    for (const std::string& region : result.regions) {
        regions.push_back(regionCode(region));
    }

    std::cout << std::setprecision(17);

    std::cout << '{';

    std::cout << "\"NS\":" << p.NS << ',';
    std::cout << "\"NT\":" << p.NT << ',';

    std::cout << "\"stocks\":";
    printArray(result.stocks);
    std::cout << ',';

    std::cout << "\"times\":";
    printArray(result.times);
    std::cout << ',';

    std::cout << "\"prices\":";
    printArray(prices);
    std::cout << ',';

    std::cout << "\"regions\":";
    printArray(regions);
    std::cout << ',';

    std::cout << "\"maximumIterationsUsed\":" << result.maximumIterationsUsed << ',';

    std::cout << "\"worstUpdate\":" << result.worstUpdate << ',';

    std::cout << "\"worstResidual\":" << result.worstResidual;

    std::cout << "}\n";

    return 0;
}
