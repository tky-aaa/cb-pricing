import { initializeScene } from '../visualization/scene.js';
import {
    createPriceSurface,
    buildSurfaceGeometry
} from '../visualization/surface.js';
import { initializeGuides } from '../visualization/guides.js';
import { initializeInteraction } from '../visualization/interaction.js';
import { initializeAnimation } from '../visualization/animation.js';

import { initializePanels } from '../ui/panels.js';
import {
    readPricingParameters,
    initializeGridStepDisplay
} from '../ui/parameters.js';
import { setCalculationStatus } from '../ui/status.js';

import {
    initializePricingModule,
    calculateConvertibleBond
} from '../pricing/pricing.js';

export async function initializeApp() {
    const container = document.querySelector('#graph');
    const coordinateDisplay = document.querySelector('#coordinates');
    const calculateButton = document.querySelector('#calculate-button');

    initializePanels();

    const updateGridSteps = initializeGridStepDisplay();

    // Initialize WebAssembly module
    const Module = await initializePricingModule();

    // Initial pricing calculation
    const parameters = readPricingParameters();
    let result = calculateConvertibleBond(Module, parameters);

    console.log('Maximum PSOR iterations:', result.maximumIterationsUsed);
    console.log('Worst update:', result.worstUpdate);
    console.log('Worst residual:', result.worstResidual);

    setCalculationStatus('Calculation completed.');

    // Initialize Three.js scene
    const {
        THREE,
        scene,
        camera,
        renderer,
        controls,
        axisScale
    } = await initializeScene(container);

    // Create price surface
    const surface = createPriceSurface(THREE, result);

    // Initialize visualization groups
    const plotGroup = new THREE.Group();

    plotGroup.add(surface);
    plotGroup.scale.set(
        axisScale.stock,
        axisScale.time,
        axisScale.price
    );

    scene.add(plotGroup);

    // Initialize grids, axes, and labels
    const guides = initializeGuides(
        THREE,
        scene,
        plotGroup,
        axisScale,
        result
    );

    updateGridSteps();

    // Recalculate pricing with current input parameters
    calculateButton.addEventListener('click', () => {
        calculateButton.disabled = true;
        setCalculationStatus('Calculating...');

        try {
            const nextParameters = readPricingParameters();
            const nextResult = calculateConvertibleBond(Module, nextParameters);

            const { prices: nextPrices } = nextResult;

            for (const price of nextPrices) {
                if (!Number.isFinite(price)) {
                    throw new Error(
                        'Pricing result contains a non-finite value.'
                    );
                }
            }

            // Update price surface geometry
            const nextGeometry = buildSurfaceGeometry(THREE, nextResult);

            surface.geometry.dispose();
            surface.geometry = nextGeometry;

            // Update pricing result
            result = nextResult;

            // Update grids, axes, and labels
            guides.updateResult(nextResult);

            updateGridSteps();

            // Report calculation results
            console.log(
                'Maximum PSOR iterations:',
                result.maximumIterationsUsed
            );
            console.log('Worst update:', result.worstUpdate);
            console.log('Worst residual:', result.worstResidual);

            setCalculationStatus('Calculation completed.');

        } catch (error) {
            console.error('Pricing calculation failed:', error);

            const errorMessage =
                error?.message || String(error) || 'Unknown error';

            setCalculationStatus(`Calculation failed: ${errorMessage}`);

        } finally {
            calculateButton.disabled = false;
        }
    });

    // Initialize mouse coordinate display
    initializeInteraction(
        THREE,
        renderer,
        camera,
        surface,
        coordinateDisplay
    );

    // Initialize animation and resize handling
    initializeAnimation(
        scene,
        camera,
        renderer,
        controls
    );
}
