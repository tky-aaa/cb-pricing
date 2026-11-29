export function readPricingParameters() {
    return {
        maturity: Number(document.querySelector('#maturity').value),
        face: Number(document.querySelector('#face').value),
        conversionRatio: Number(document.querySelector('#conversion-ratio').value),
        putPrice: Number(document.querySelector('#put-price').value),
        callPrice: Number(document.querySelector('#call-price').value),
        recoveryRate: Number(document.querySelector('#recovery-rate').value),
        defaultStockJump: Number(document.querySelector('#default-stock-jump').value),
        theta: Number(document.querySelector('#theta').value),
        c: Number(document.querySelector('#c').value),
        b: Number(document.querySelector('#b').value),
        sigma: Number(document.querySelector('#sigma').value),
        riskFreeRate: Number(document.querySelector('#risk-free-rate').value),
        dividendYield: Number(document.querySelector('#dividend-yield').value),
        Smin: Number(document.querySelector('#s-min').value),
        Smax: Number(document.querySelector('#s-max').value),
        NS: Number(document.querySelector('#ns').value),
        NT: Number(document.querySelector('#nt').value),
        omega: Number(document.querySelector('#omega').value),
        maxIterations: Number(document.querySelector('#max-iterations').value),
        tolerance: Number(document.querySelector('#tolerance').value)
    };
}

export function initializeGridStepDisplay() {
    const updateGridSteps = () => {
        const Smin = Number(document.querySelector('#s-min').value);
        const Smax = Number(document.querySelector('#s-max').value);
        const NS = Number(document.querySelector('#ns').value);
        const maturity = Number(document.querySelector('#maturity').value);
        const NT = Number(document.querySelector('#nt').value);

        document.querySelector('#delta-s').textContent =
            Number.isFinite(Smin) && Number.isFinite(Smax) &&
                Number.isFinite(NS) && NS > 0
                ? ((Smax - Smin) / NS).toPrecision(8)
                : '--';

        document.querySelector('#delta-t').textContent =
            Number.isFinite(maturity) && Number.isFinite(NT) && NT > 0
                ? (maturity / NT).toPrecision(8)
                : '--';
    };

    ['#s-min', '#s-max', '#ns', '#maturity', '#nt'].forEach((selector) => {
        document.querySelector(selector).addEventListener('input', updateGridSteps);
    });

    updateGridSteps();

    return updateGridSteps;
}