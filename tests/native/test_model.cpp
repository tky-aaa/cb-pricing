#include <cmath>
#include <stdexcept>
#include <string>

#include "../../engine/pricing.h"

namespace {

void expectNear(double actual, double expected, double tolerance, const std::string& message) {
    if (std::abs(actual - expected) > tolerance) {
        throw std::runtime_error(message + ": expected " + std::to_string(expected) + ", got " +
                                 std::to_string(actual));
    }
}

void expectEqual(const std::string& actual, const std::string& expected,
                 const std::string& message) {
    if (actual != expected) {
        throw std::runtime_error(message + ": expected \"" + expected + "\", got \"" + actual +
                                 "\"");
    }
}

template <typename Exception, typename Function>
void expectThrows(Function function, const std::string& message) {
    try {
        function();
    } catch (const Exception&) {
        return;
    }

    throw std::runtime_error(message + ": expected exception was not thrown");
}

}  // namespace

void testModel() {
    Parameters p;

    // lowerObstacle
    expectNear(lowerObstacle(50.0, p), 100.0, 1e-12, "lowerObstacle: put price dominates");
    expectNear(lowerObstacle(150.0, p), 150.0, 1e-12, "lowerObstacle: conversion value dominates");

    // upperObstacle
    expectNear(upperObstacle(50.0, p), 105.0, 1e-12, "upperObstacle: call price dominates");
    expectNear(upperObstacle(150.0, p), 150.0, 1e-12, "upperObstacle: conversion value dominates");

    // defaultIntensity
    expectNear(defaultIntensity(10.0, p), p.theta + p.c / std::pow(10.0, p.b), 1e-12,
               "defaultIntensity");

    expectThrows<std::domain_error>([&] { defaultIntensity(0.0, p); },
                                    "defaultIntensity: zero stock price");

    expectThrows<std::domain_error>([&] { defaultIntensity(-1.0, p); },
                                    "defaultIntensity: negative stock price");

    // recovery
    expectNear(recovery(10.0, p), 40.0, 1e-12, "recovery: face-value recovery dominates");

    p.recoveryRate = 0.10;
    expectNear(recovery(200.0, p), p.conversionRatio * (1.0 - p.defaultStockJump) * 200.0, 1e-12,
               "recovery: post-jump conversion value dominates");

    // terminalPayoff
    expectNear(terminalPayoff(50.0, p), 100.0, 1e-12, "terminalPayoff: face value dominates");
    expectNear(terminalPayoff(150.0, p), 150.0, 1e-12,
               "terminalPayoff: conversion value dominates");

    // lowerBoundary: lower clipping
    p = Parameters{};
    expectNear(lowerBoundary(p), 100.0, 1e-12, "lowerBoundary: lower clipping");

    // lowerBoundary: no clipping
    p.putPrice = 20.0;
    p.callPrice = 60.0;
    p.recoveryRate = 0.40;
    expectNear(lowerBoundary(p), 40.0, 1e-12, "lowerBoundary: recovery inside obstacle interval");

    // lowerBoundary: upper clipping
    p.recoveryRate = 0.80;
    expectNear(lowerBoundary(p), 60.0, 1e-12, "lowerBoundary: upper clipping");

    // lowerBoundary: c must be positive
    p.c = 0.0;
    expectThrows<std::invalid_argument>([&] { lowerBoundary(p); }, "lowerBoundary: non-positive c");

    // upperBoundary
    p = Parameters{};
    expectNear(upperBoundary(p), p.conversionRatio * p.Smax, 1e-12, "upperBoundary");
}