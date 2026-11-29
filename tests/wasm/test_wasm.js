
import assert from 'node:assert/strict';
import { test } from 'node:test';
import createCBPricingModule from './cb_engine.js';
import { readFileSync } from 'node:fs';

const Module = await createCBPricingModule();

const nativeReference = JSON.parse(
    readFileSync(new URL('./native_reference.json', import.meta.url), 'utf8')
);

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
    NS: 40,
    NT: 40,
    omega: 1.25,
    maxIterations: 10000,
    tolerance: 1.0e-9
};

const result = Module.priceConvertibleBond(parameters);

const NS = parameters.NS;
const NT = parameters.NT;
const rowLength = NS + 1;
const columnLength = NT + 1;
const numericalTolerance = 1.0e-8;

function priceAt(i, j) {
    return result.prices[i * rowLength + j];
}

function lowerObstacle(S) {
    return Math.max(
        parameters.putPrice,
        parameters.conversionRatio * S
    );
}

function upperObstacle(S) {
    return Math.max(
        parameters.callPrice,
        parameters.conversionRatio * S
    );
}

function terminalPayoff(S) {
    return Math.max(
        parameters.face,
        parameters.conversionRatio * S
    );
}

function recovery(S) {
    return Math.max(
        parameters.recoveryRate * parameters.face,
        parameters.conversionRatio
        * (1.0 - parameters.defaultStockJump)
        * S
    );
}

function lowerBoundary() {
    const S = parameters.Smin;
    return Math.min(
        upperObstacle(S),
        Math.max(lowerObstacle(S), recovery(S))
    );
}

function assertClose(actual, expected, tolerance, message) {
    assert.ok(
        Math.abs(actual - expected) <= tolerance,
        `${message}: expected ${expected}, got ${actual}`
    );
}

test('WASM module loads and exposes priceConvertibleBond', () => {
    assert.equal(typeof Module.priceConvertibleBond, 'function');
});

test('WASM pricing function returns correctly sized arrays', () => {
    assert.ok(result);

    assert.equal(result.NS, NS);
    assert.equal(result.NT, NT);

    assert.equal(result.stocks.length, NS + 1);
    assert.equal(result.times.length, NT + 1);
    assert.equal(result.prices.length, (NS + 1) * (NT + 1));
    assert.equal(result.regions.length, result.prices.length);
});

test('Stock and time grids have correct ranges and monotonicity', () => {
    assertClose(result.stocks[0], parameters.Smin, numericalTolerance,
        'Minimum stock');
    assertClose(result.stocks[NS], parameters.Smax, numericalTolerance,
        'Maximum stock');

    assertClose(result.times[0], 0.0, numericalTolerance,
        'Initial time');
    assertClose(result.times[NT], parameters.maturity, numericalTolerance,
        'Maturity');

    for (let j = 1; j <= NS; j++) {
        assert.ok(
            result.stocks[j] > result.stocks[j - 1],
            `Stock grid is not strictly increasing at index ${j}`
        );
    }

    for (let i = 1; i <= NT; i++) {
        assert.ok(
            result.times[i] > result.times[i - 1],
            `Time grid is not strictly increasing at index ${i}`
        );
    }
});

test('All prices are finite and satisfy obstacle constraints', () => {
    for (let i = 0; i <= NT; i++) {
        for (let j = 0; j <= NS; j++) {
            const S = result.stocks[j];
            const V = priceAt(i, j);

            assert.ok(
                Number.isFinite(V),
                `Non-finite price at time index ${i}, stock index ${j}`
            );

            assert.ok(
                V >= lowerObstacle(S) - numericalTolerance,
                `Lower obstacle violated at (${i}, ${j}): ${V}`
            );

            assert.ok(
                V <= upperObstacle(S) + numericalTolerance,
                `Upper obstacle violated at (${i}, ${j}): ${V}`
            );
        }
    }
});

test('Terminal prices equal terminal payoff', () => {
    for (let j = 0; j <= NS; j++) {
        const expected = terminalPayoff(result.stocks[j]);

        assertClose(
            priceAt(NT, j),
            expected,
            numericalTolerance,
            `Terminal payoff at stock index ${j}`
        );
    }
});

test('Boundary conditions hold at every time node', () => {
    const expectedLower = lowerBoundary();
    const expectedUpper =
        parameters.conversionRatio * parameters.Smax;

    for (let i = 0; i <= NT; i++) {
        assertClose(
            priceAt(i, 0),
            expectedLower,
            numericalTolerance,
            `Lower boundary at time index ${i}`
        );

        assertClose(
            priceAt(i, NS),
            expectedUpper,
            numericalTolerance,
            `Upper boundary at time index ${i}`
        );
    }
});

test('Exercise region codes are valid', () => {
    const validCodes = new Set([0, 1, 2, 3, 4, 5]);

    for (let i = 0; i < result.regions.length; i++) {
        assert.ok(
            validCodes.has(result.regions[i]),
            `Invalid region code ${result.regions[i]} at index ${i}`
        );
    }
});

test('PSOR diagnostics are finite and within tolerance', () => {
    assert.ok(Number.isInteger(result.maximumIterationsUsed));
    assert.ok(result.maximumIterationsUsed > 0);
    assert.ok(result.maximumIterationsUsed <= parameters.maxIterations);

    assert.ok(Number.isFinite(result.worstUpdate));
    assert.ok(Number.isFinite(result.worstResidual));

    assert.ok(
        result.worstUpdate <= parameters.tolerance,
        `Worst update exceeds tolerance: ${result.worstUpdate}`
    );

    assert.ok(
        result.worstResidual <= parameters.tolerance,
        `Worst residual exceeds tolerance: ${result.worstResidual}`
    );
});

test('Native and WASM results agree', () => {
    const arrayComparisons = [
        {
            name: 'stocks',
            actual: result.stocks,
            expected: nativeReference.stocks,
            tolerance: 1.0e-12
        },
        {
            name: 'times',
            actual: result.times,
            expected: nativeReference.times,
            tolerance: 1.0e-12
        },
        {
            name: 'prices',
            actual: result.prices,
            expected: nativeReference.prices,
            tolerance: 1.0e-8
        }
    ];

    assert.equal(result.NS, nativeReference.NS);
    assert.equal(result.NT, nativeReference.NT);

    for (const comparison of arrayComparisons) {
        assert.equal(
            comparison.actual.length,
            comparison.expected.length,
            `${comparison.name}: array length mismatch`
        );

        let maximumDifference = 0;
        let maximumDifferenceIndex = -1;

        for (let i = 0; i < comparison.actual.length; i++) {
            const difference = Math.abs(
                comparison.actual[i] - comparison.expected[i]
            );

            if (difference > maximumDifference) {
                maximumDifference = difference;
                maximumDifferenceIndex = i;
            }
        }

        assert.ok(
            maximumDifference <= comparison.tolerance,
            `${comparison.name}: maximum difference ${maximumDifference} ` +
            `at index ${maximumDifferenceIndex}, ` +
            `tolerance ${comparison.tolerance}`
        );

        console.log(
            `${comparison.name}: maximum difference = ${maximumDifference}`
        );
    }

    assert.deepEqual(
        Array.from(result.regions),
        nativeReference.regions,
        'Exercise region codes differ'
    );

    assert.equal(
        result.maximumIterationsUsed,
        nativeReference.maximumIterationsUsed,
        'Maximum PSOR iterations differ'
    );

    assert.ok(
        Math.abs(result.worstUpdate - nativeReference.worstUpdate) <= 1.0e-8,
        'Worst update differs'
    );

    assert.ok(
        Math.abs(result.worstResidual - nativeReference.worstResidual) <= 1.0e-8,
        'Worst residual differs'
    );
});