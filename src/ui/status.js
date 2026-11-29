const calculationStatus = document.querySelector("#calculation-status");

export function setCalculationStatus(message) {
    calculationStatus.textContent = message;
}
