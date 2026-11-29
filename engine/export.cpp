#include <fstream>
#include <iomanip>
#include <stdexcept>

#include "pricing.h"

// ============================================================
// CSV export
// ============================================================

void exportSurface(const PricingResult& result, const Parameters& p) {
    std::ofstream file(p.outputFile);

    if (!file) {
        throw std::runtime_error("Could not open output CSV file.");
    }

    file << std::setprecision(15);
    file << "time,stock,price,region\n";

    for (int n = 0; n <= p.NT; ++n) {
        for (int i = 0; i <= p.NS; ++i) {
            const int index = n * (p.NS + 1) + i;

            file << result.times[n] << "," << result.stocks[i] << "," << result.surface[n][i] << ","
                 << result.regions[index] << "\n";
        }
    }

    if (!file) {
        throw std::runtime_error("An error occurred while writing the CSV file.");
    }
}