import { calculateConvertibleBond, initializePricingModule } from "../pricing/pricing.js";
import { exportPricingResultToCSV } from "../ui/csv.js";
import { initializePanels } from "../ui/panels.js";
import { initializeGridStepDisplay, readPricingParameters } from "../ui/parameters.js";
import { setCalculationStatus } from "../ui/status.js";
import { initializeAnimation } from "../visualization/animation.js";
import { initializeGuides } from "../visualization/guides.js";
import { initializeInteraction } from "../visualization/interaction.js";
import { initializeScene } from "../visualization/scene.js";
import {
    buildSurfaceGeometry,
    createPriceSurface,
    REGION_DEFINITIONS,
} from "../visualization/surface.js";

function initializeRegionLegend() {
    const app = document.querySelector("#app");
    const legend = document.createElement("aside");

    legend.id = "region-legend";
    legend.setAttribute("aria-label", "Exercise region legend");

    const title = document.createElement("h2");
    title.textContent = "Exercise Regions";
    legend.appendChild(title);

    const list = document.createElement("ul");

    for (const region of REGION_DEFINITIONS) {
        const item = document.createElement("li");

        const swatch = document.createElement("span");
        swatch.className = "region-legend-swatch";
        swatch.style.backgroundColor = region.color;
        swatch.setAttribute("aria-hidden", "true");

        const label = document.createElement("span");
        label.textContent = region.name;

        item.appendChild(swatch);
        item.appendChild(label);
        list.appendChild(item);
    }

    legend.appendChild(list);
    app.appendChild(legend);
}

export async function initializeApp() {
    const container = document.querySelector("#graph");
    const coordinateDisplay = document.querySelector("#coordinates");
    const calculateButton = document.querySelector("#calculate-button");
    const exportCSVButton = document.querySelector("#export-csv-button");

    initializePanels();
    initializeRegionLegend();

    const updateGridSteps = initializeGridStepDisplay();

    // Initialize WebAssembly module
    const Module = await initializePricingModule();

    // Initial pricing calculation
    let parameters = readPricingParameters();
    let result = calculateConvertibleBond(Module, parameters);

    console.log("Maximum PSOR iterations:", result.maximumIterationsUsed);
    console.log("Worst update:", result.worstUpdate);
    console.log("Worst residual:", result.worstResidual);

    setCalculationStatus("Calculation completed.");

    // Export the current pricing result as CSV
    exportCSVButton.addEventListener("click", () => {
        try {
            exportPricingResultToCSV(result, parameters);
        } catch (error) {
            console.error("CSV export failed:", error);

            const errorMessage = error?.message || String(error) || "Unknown error";

            setCalculationStatus(`CSV export failed: ${errorMessage}`);
        }
    });

    // Initialize Three.js scene
    const { THREE, scene, camera, renderer, controls, axisScale } =
        await initializeScene(container);

    // Create price surface
    const surface = createPriceSurface(THREE, result);

    // Initialize visualization groups
    const plotGroup = new THREE.Group();

    plotGroup.add(surface);
    plotGroup.scale.set(axisScale.stock, axisScale.time, axisScale.price);

    scene.add(plotGroup);

    // Initialize grids, axes, and labels
    const guides = initializeGuides(THREE, scene, plotGroup, axisScale, result);

    updateGridSteps();

    // Recalculate pricing with current input parameters
    calculateButton.addEventListener("click", () => {
        calculateButton.disabled = true;
        setCalculationStatus("Calculating...");

        try {
            const nextParameters = readPricingParameters();
            const nextResult = calculateConvertibleBond(Module, nextParameters);
            const { prices: nextPrices } = nextResult;

            for (const price of nextPrices) {
                if (!Number.isFinite(price)) {
                    throw new Error("Pricing result contains a non-finite value.");
                }
            }

            // Update price surface geometry
            const nextGeometry = buildSurfaceGeometry(THREE, nextResult);

            surface.geometry.dispose();
            surface.geometry = nextGeometry;

            // Update pricing result and parameters
            result = nextResult;
            parameters = nextParameters;

            // Update grids, axes, and labels
            guides.updateResult(nextResult);
            updateGridSteps();

            // Report calculation results
            console.log("Maximum PSOR iterations:", result.maximumIterationsUsed);
            console.log("Worst update:", result.worstUpdate);
            console.log("Worst residual:", result.worstResidual);

            setCalculationStatus("Calculation completed.");
        } catch (error) {
            console.error("Pricing calculation failed:", error);

            const errorMessage = error?.message || String(error) || "Unknown error";

            setCalculationStatus(`Calculation failed: ${errorMessage}`);
        } finally {
            calculateButton.disabled = false;
        }
    });

    // Initialize mouse coordinate display
    initializeInteraction(THREE, renderer, camera, surface, coordinateDisplay);

    // Initialize animation and resize handling
    initializeAnimation(scene, camera, renderer, controls);
}
