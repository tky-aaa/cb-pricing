
import createCBPricingModule from '../../public/cb_engine.js';

// Initialize the WebAssembly module
export async function initializePricingModule() {
    return createCBPricingModule();
}

// Execute convertible bond pricing and validate the result
export function calculateConvertibleBond(Module, parameters) {
    const result = Module.priceConvertibleBond(parameters);

    const {
        stocks,
        times,
        prices,
        regions,
        NS,
        NT
    } = result;

    if (
        stocks.length !== NS + 1 ||
        times.length !== NT + 1 ||
        prices.length !== (NS + 1) * (NT + 1) ||
        regions.length !== prices.length
    ) {
        throw new Error('Invalid pricing result dimensions.');
    }

    return result;
}
