#include "cb_pricing.h"

#include <emscripten/bind.h>
#include <emscripten/val.h>

#include <cstdint>
#include <stdexcept>
#include <string>
#include <vector>

using emscripten::val;

struct WasmParameters {
    double maturity;
    double face;
    double conversionRatio;
    double putPrice;
    double callPrice;

    double recoveryRate;
    double defaultStockJump;
    double theta;
    double c;
    double b;

    double sigma;
    double riskFreeRate;
    double dividendYield;

    double Smin;
    double Smax;
    double initialStock;

    int NS;
    int NT;

    double omega;
    int maxIterations;
    double tolerance;
};

int regionCode(const std::string &region) {
    if (region == "Put") return 0;
    if (region == "Call") return 1;
    if (region == "Conversion") return 2;
    if (region == "Continuation") return 3;
    if (region == "Boundary") return 4;
    if (region == "Conversion/Boundary") return 5;

    throw std::runtime_error("Unknown exercise region: " + region);
}

val copyFloat64Array(const std::vector<double> &values) {
    val view = val(
        emscripten::typed_memory_view(values.size(), values.data())
    );

    return val::global("Float64Array").new_(view);
}

val copyInt32Array(const std::vector<int> &values) {
    val view = val(
        emscripten::typed_memory_view(values.size(), values.data())
    );

    return val::global("Int32Array").new_(view);
}

val priceConvertibleBondWasm(const WasmParameters &input) {
    Parameters p;

    p.maturity = input.maturity;
    p.face = input.face;
    p.conversionRatio = input.conversionRatio;
    p.putPrice = input.putPrice;
    p.callPrice = input.callPrice;

    p.recoveryRate = input.recoveryRate;
    p.defaultStockJump = input.defaultStockJump;
    p.theta = input.theta;
    p.c = input.c;
    p.b = input.b;

    p.sigma = input.sigma;

    const double riskFreeRate = input.riskFreeRate;
    const double dividendYield = input.dividendYield;

    p.r = [riskFreeRate](double) {
        return riskFreeRate;
    };

    p.q = [dividendYield](double) {
        return dividendYield;
    };

    p.Smin = input.Smin;
    p.Smax = input.Smax;
    p.initialStock = input.initialStock;

    p.NS = input.NS;
    p.NT = input.NT;

    p.omega = input.omega;
    p.maxIterations = input.maxIterations;
    p.tolerance = input.tolerance;

    const PricingResult result = priceConvertibleBond(p);

    std::vector<double> prices;
    prices.reserve(
        static_cast<std::size_t>(p.NT + 1) *
        static_cast<std::size_t>(p.NS + 1)
    );

    for (const auto &timeSlice : result.surface) {
        prices.insert(
            prices.end(),
            timeSlice.begin(),
            timeSlice.end()
        );
    }

    std::vector<int> regions;
    regions.reserve(result.regions.size());

    for (const std::string &region : result.regions) {
        regions.push_back(regionCode(region));
    }

    val output = val::object();

    output.set("stocks", copyFloat64Array(result.stocks));
    output.set("times", copyFloat64Array(result.times));
    output.set("prices", copyFloat64Array(prices));
    output.set("regions", copyInt32Array(regions));

    output.set("initialPrice", result.initialPrice);
    output.set("maximumIterationsUsed", result.maximumIterationsUsed);
    output.set("worstUpdate", result.worstUpdate);
    output.set("worstResidual", result.worstResidual);

    output.set("NS", p.NS);
    output.set("NT", p.NT);

    return output;
}

EMSCRIPTEN_BINDINGS(cb_pricing_module) {
    emscripten::value_object<WasmParameters>("WasmParameters")
        .field("maturity", &WasmParameters::maturity)
        .field("face", &WasmParameters::face)
        .field("conversionRatio", &WasmParameters::conversionRatio)
        .field("putPrice", &WasmParameters::putPrice)
        .field("callPrice", &WasmParameters::callPrice)
        .field("recoveryRate", &WasmParameters::recoveryRate)
        .field("defaultStockJump", &WasmParameters::defaultStockJump)
        .field("theta", &WasmParameters::theta)
        .field("c", &WasmParameters::c)
        .field("b", &WasmParameters::b)
        .field("sigma", &WasmParameters::sigma)
        .field("riskFreeRate", &WasmParameters::riskFreeRate)
        .field("dividendYield", &WasmParameters::dividendYield)
        .field("Smin", &WasmParameters::Smin)
        .field("Smax", &WasmParameters::Smax)
        .field("initialStock", &WasmParameters::initialStock)
        .field("NS", &WasmParameters::NS)
        .field("NT", &WasmParameters::NT)
        .field("omega", &WasmParameters::omega)
        .field("maxIterations", &WasmParameters::maxIterations)
        .field("tolerance", &WasmParameters::tolerance);

    emscripten::function(
        "priceConvertibleBond",
        &priceConvertibleBondWasm
    );
}
