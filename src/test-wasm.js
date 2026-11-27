import createCBPricingModule from '../public/cb_engine.js';

const Module = await createCBPricingModule();

const parameters = {
    maturity: 5.0,
    face: 100.0,
    conversionRatio: 1.0,
    putPrice: 100.0,
    callPrice: 105.0,

    recoveryRate: 0.40,
    defaultStockJump: 0.20,
    theta: 0.02,
    c: 0.15,
    b: 1.0,

    sigma: 0.25,
    riskFreeRate: 0.03,
    dividendYield: 0.01,

    Smin: 0.01,
    Smax: 300.0,
    initialStock: 50.0,

    NS: 400,
    NT: 400,

    omega: 1.25,
    maxIterations: 10000,
    tolerance: 1.0e-10
};

const result = Module.priceConvertibleBond(parameters);

console.log('Initial price:', result.initialPrice);
console.log('Maximum PSOR iterations:', result.maximumIterationsUsed);
console.log('Worst update:', result.worstUpdate);
console.log('Worst residual:', result.worstResidual);

console.log('Stocks:', result.stocks.length);
console.log('Times:', result.times.length);
console.log('Prices:', result.prices.length);
console.log('Regions:', result.regions.length);

console.log('Stock range:', result.stocks[0], result.stocks.at(-1));
console.log('Time range:', result.times[0], result.times.at(-1));
console.log('Price at (t=0, S=50):', result.prices[67]);
console.log('Region codes:', [...new Set(result.regions)]);
