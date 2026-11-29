export function initializePanels() {
    const settingsToggle = document.querySelector("#settings-toggle");
    const settingsPanel = document.querySelector("#settings-panel");

    settingsToggle.addEventListener("click", () => {
        settingsPanel.classList.toggle("closed");
    });

    const pricingToggle = document.querySelector("#pricing-toggle");
    const pricingPanel = document.querySelector("#pricing-panel");

    pricingToggle.addEventListener("click", () => {
        pricingPanel.classList.toggle("closed");
    });
}
