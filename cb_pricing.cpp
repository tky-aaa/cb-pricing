#include "cb_pricing.h"

#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <string>

int main(int argc, char *argv[]) {
    try {
        Parameters p;

        // Usage:
        // ./cb_pricing [NS NT initialStock outputFile]
        if (argc != 1 && argc != 5) {
            throw std::invalid_argument(
                "Usage: ./cb_pricing [NS NT initialStock outputFile]"
            );
        }

        if (argc == 5) {
            std::size_t pos = 0;

            p.NS = std::stoi(argv[1], &pos);
            if (pos != std::string(argv[1]).size()) {
                throw std::invalid_argument("Invalid NS.");
            }

            p.NT = std::stoi(argv[2], &pos);
            if (pos != std::string(argv[2]).size()) {
                throw std::invalid_argument("Invalid NT.");
            }

            p.initialStock = std::stod(argv[3], &pos);
            if (pos != std::string(argv[3]).size()) {
                throw std::invalid_argument("Invalid initialStock.");
            }

            p.outputFile = argv[4];
        }

        const PricingResult result = priceConvertibleBond(p);

        exportSurface(result, p);

        std::cout << std::setprecision(12);
        std::cout << "CB pricing completed successfully.\n";
        std::cout << "Initial stock price: " << p.initialStock << "\n";
        std::cout << "CB price: " << result.initialPrice << "\n";
        std::cout << "Maximum PSOR iterations: "
                  << result.maximumIterationsUsed << "\n";
        std::cout << "Worst update: " << result.worstUpdate << "\n";
        std::cout << "Worst complementarity violation: "
                  << result.worstResidual << "\n";
        std::cout << "CSV output: " << p.outputFile << "\n";

    } catch (const std::exception &e) {
        std::cerr << "ERROR: " << e.what() << "\n";
        return 1;
    }

    return 0;
}
