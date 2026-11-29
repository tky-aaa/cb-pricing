
#include <cstdio>
#include <fstream>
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

std::vector<std::string> readLines(const std::string& path) {
    std::ifstream file(path);
    if (!file) {
        throw std::runtime_error("Could not read test CSV file.");
    }

    std::vector<std::string> lines;
    std::string line;

    while (std::getline(file, line)) {
        lines.push_back(line);
    }

    return lines;
}

}  // namespace

void testExport() {
    Parameters p;
    p.NS = 1;
    p.NT = 1;
    p.outputFile = "tests/native/test_output.csv";

    PricingResult result;
    result.stocks = {10.0, 20.0};
    result.times = {0.0, 1.0};
    result.surface = {{100.0, 110.0}, {101.0, 111.0}};
    result.regions = {"Put", "Call", "Conversion", "Continuation"};

    // Export CSV.
    exportSurface(result, p);

    // Read exported data.
    const std::vector<std::string> lines = readLines(p.outputFile);

    expect(lines.size() == 5, "Export: expected header and four data rows");

    expect(lines[0] == "time,stock,price,region", "Export: CSV header");

    expect(lines[1] == "0,10,100,Put", "Export: first data row");

    expect(lines[2] == "0,20,110,Call", "Export: second data row");

    expect(lines[3] == "1,10,101,Conversion", "Export: third data row");

    expect(lines[4] == "1,20,111,Continuation", "Export: fourth data row");

    // Remove generated test file.
    if (std::remove(p.outputFile.c_str()) != 0) {
        throw std::runtime_error("Export: could not remove temporary test CSV");
    }

    // An invalid output directory must cause an exception.
    Parameters invalid = p;
    invalid.outputFile = "tests/native/nonexistent_directory/output.csv";

    bool exceptionThrown = false;

    try {
        exportSurface(result, invalid);
    } catch (const std::runtime_error&) {
        exceptionThrown = true;
    }

    expect(exceptionThrown, "Export: invalid output path must throw");
}
