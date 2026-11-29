
#include <exception>
#include <iostream>

void testModel();
void testValidation();
void testSolver();
void testExport();

int main() {
    try {
        testModel();
        std::cout << "[PASS] Model tests\n";

        testValidation();
        std::cout << "[PASS] Validation tests\n";

        testSolver();
        std::cout << "[PASS] Solver tests\n";

        testExport();
        std::cout << "[PASS] Export tests\n";

        std::cout << "All native tests passed.\n";
        return 0;
    } catch (const std::exception& error) {
        std::cerr << "[FAIL] " << error.what() << '\n';
        return 1;
    }
}
