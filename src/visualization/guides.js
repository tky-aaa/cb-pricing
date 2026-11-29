
export function initializeGuides(THREE, scene, plotGroup, axisScale, result) {
    let { stocks, times, prices, NS, NT } = result;

    let stockMin = stocks[0];
    let stockMax = stocks[NS];
    let timeMin = times[0];
    let timeMax = times[NT];

    let minPrice = Infinity;
    let maxPrice = -Infinity;

    for (const price of prices) {
        if (price < minPrice) minPrice = price;
        if (price > maxPrice) maxPrice = price;
    }

    const gridGroup = new THREE.Group();
    const axesGroup = new THREE.Group();
    const labelGroup = new THREE.Group();

    plotGroup.add(gridGroup);
    plotGroup.add(axesGroup);
    scene.add(labelGroup);

    const settings = {
        stockInterval: 20,
        timeInterval: 0.5,
        priceInterval: 10,
        floorVisible: true,
        sideVisible: true,
        surfaceVisible: true,
        axesVisible: true
    };

    function getPrice(i, j) {
        return prices[j * (NS + 1) + i];
    }

    function nearestStockIndex(S) {
        return THREE.MathUtils.clamp(
            Math.round((S - stockMin) / (stockMax - stockMin) * NS),
            0,
            NS
        );
    }

    function nearestTimeIndex(t) {
        return THREE.MathUtils.clamp(
            Math.round((t - timeMin) / (timeMax - timeMin) * NT),
            0,
            NT
        );
    }

    function createLine(points, color, opacity = 1) {
        if (points.length < 2) return;

        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
            color,
            transparent: opacity < 1,
            opacity,
            depthWrite: false
        });

        gridGroup.add(new THREE.Line(geometry, material));
    }

    function createSegments(positions, color, opacity = 1) {
        if (positions.length === 0) return;

        const geometry = new THREE.BufferGeometry();

        geometry.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(positions, 3)
        );

        const material = new THREE.LineBasicMaterial({
            color,
            transparent: opacity < 1,
            opacity,
            depthWrite: false
        });

        gridGroup.add(new THREE.LineSegments(geometry, material));
    }

    function createTextSprite(text, options = {}) {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');

        const fontSize = options.fontSize ?? 48;
        const color = options.color ?? '#374151';

        context.font = `600 ${fontSize}px sans-serif`;

        const padding = 12;
        const textWidth = Math.ceil(context.measureText(text).width);

        canvas.width = textWidth + padding * 2;
        canvas.height = fontSize + padding * 2;

        context.font = `600 ${fontSize}px sans-serif`;
        context.fillStyle = color;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(text, canvas.width / 2, canvas.height / 2);

        const texture = new THREE.CanvasTexture(canvas);
        texture.colorSpace = THREE.SRGBColorSpace;

        const material = new THREE.SpriteMaterial({
            map: texture,
            transparent: true,
            depthTest: false
        });

        const sprite = new THREE.Sprite(material);

        const scale = options.scale ?? 0.12;
        sprite.scale.set(
            canvas.width * scale,
            canvas.height * scale,
            1
        );

        sprite.renderOrder = 10;

        return sprite;
    }

    function addLabel(text, position, options = {}) {
        const sprite = createTextSprite(text, options);

        sprite.position.set(
            position[0] * axisScale.stock,
            position[1] * axisScale.time,
            position[2] * axisScale.price
        );

        labelGroup.add(sprite);
    }

    function generateTicks(min, max, interval) {
        const values = [];

        if (!Number.isFinite(interval) || interval <= 0) {
            return values;
        }

        const epsilon = interval * 1.0e-8;
        const first = Math.ceil((min - epsilon) / interval);

        for (let k = first; ; k++) {
            const value = k * interval;

            if (value > max + epsilon) break;

            values.push(value);

            if (values.length > 1000) {
                throw new Error('Too many grid lines. Increase the grid interval.');
            }
        }

        return values;
    }

    function formatTick(value) {
        return Number(value.toFixed(6)).toString();
    }

    function buildFloorGrid() {
        const positions = [];

        for (const S of generateTicks(
            stockMin,
            stockMax,
            settings.stockInterval
        )) {
            positions.push(S, timeMin, 0, S, timeMax, 0);
        }

        for (const t of generateTicks(
            timeMin,
            timeMax,
            settings.timeInterval
        )) {
            positions.push(stockMin, t, 0, stockMax, t, 0);
        }

        createSegments(positions, 0x9ca3af, 0.8);
    }

    function buildSideGrids(zMax) {
        const positions = [];

        const stockTicks = generateTicks(
            stockMin,
            stockMax,
            settings.stockInterval
        );

        const timeTicks = generateTicks(
            timeMin,
            timeMax,
            settings.timeInterval
        );

        const priceTicks = generateTicks(
            0,
            zMax,
            settings.priceInterval
        );

        // S-V plane at t = timeMin
        for (const S of stockTicks) {
            positions.push(S, timeMin, 0, S, timeMin, zMax);
        }

        for (const V of priceTicks) {
            positions.push(stockMin, timeMin, V, stockMax, timeMin, V);
        }

        // t-V plane at S = stockMin
        for (const t of timeTicks) {
            positions.push(stockMin, t, 0, stockMin, t, zMax);
        }

        for (const V of priceTicks) {
            positions.push(stockMin, timeMin, V, stockMin, timeMax, V);
        }

        createSegments(positions, 0x9ca3af, 0.65);
    }

    function buildSurfaceGrid() {
        const lift = Math.max(0.05, (maxPrice - minPrice) * 0.001);

        // Curves in the S direction, at fixed time values
        for (const t of generateTicks(
            timeMin,
            timeMax,
            settings.timeInterval
        )) {
            const j = nearestTimeIndex(t);
            const points = [];

            for (let i = 0; i <= NS; i++) {
                points.push(
                    new THREE.Vector3(
                        stocks[i],
                        times[j],
                        getPrice(i, j) + lift
                    )
                );
            }

            createLine(points, 0x263238, 0.8);
        }

        // Curves in the t direction, at fixed stock values
        for (const S of generateTicks(
            stockMin,
            stockMax,
            settings.stockInterval
        )) {
            const i = nearestStockIndex(S);
            const points = [];

            for (let j = 0; j <= NT; j++) {
                points.push(
                    new THREE.Vector3(
                        stocks[i],
                        times[j],
                        getPrice(i, j) + lift
                    )
                );
            }

            createLine(points, 0x263238, 0.8);
        }
    }

    function buildAxes(zMax) {
        const axisColor = 0x374151;
        const tickColor = 0x4b5563;

        const axisPositions = [
            stockMin, timeMin, 0, stockMax, timeMin, 0,
            stockMin, timeMin, 0, stockMin, timeMax, 0,
            stockMin, timeMin, 0, stockMin, timeMin, zMax
        ];

        const axisGeometry = new THREE.BufferGeometry();

        axisGeometry.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(axisPositions, 3)
        );

        axesGroup.add(
            new THREE.LineSegments(
                axisGeometry,
                new THREE.LineBasicMaterial({ color: axisColor })
            )
        );

        const tickPositions = [];

        // S-axis ticks and labels
        for (const S of generateTicks(
            stockMin,
            stockMax,
            settings.stockInterval
        )) {
            tickPositions.push(
                S, timeMin, 0,
                S, timeMin - 0.06, 0
            );

            addLabel(
                formatTick(S),
                [S, timeMin - 0.18, -2],
                { fontSize: 38, scale: 0.10 }
            );
        }

        // t-axis ticks and labels
        for (const t of generateTicks(
            timeMin,
            timeMax,
            settings.timeInterval
        )) {
            tickPositions.push(
                stockMin, t, 0,
                stockMin - 3, t, 0
            );

            addLabel(
                formatTick(t),
                [stockMin - 9, t, -2],
                { fontSize: 38, scale: 0.10 }
            );
        }

        // V-axis ticks and labels
        for (const V of generateTicks(
            0,
            zMax,
            settings.priceInterval
        )) {
            tickPositions.push(
                stockMin, timeMin, V,
                stockMin - 3, timeMin, V
            );

            addLabel(
                formatTick(V),
                [stockMin - 10, timeMin, V],
                { fontSize: 38, scale: 0.10 }
            );
        }

        const tickGeometry = new THREE.BufferGeometry();

        tickGeometry.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(tickPositions, 3)
        );

        axesGroup.add(
            new THREE.LineSegments(
                tickGeometry,
                new THREE.LineBasicMaterial({ color: tickColor })
            )
        );

        // Axis symbols
        addLabel(
            'S',
            [stockMax + 12, timeMin - 0.12, 0],
            { fontSize: 64, scale: 0.16 }
        );

        addLabel(
            't',
            [stockMin - 8, timeMax + 0.25, 0],
            { fontSize: 64, scale: 0.16 }
        );

        addLabel(
            'V',
            [stockMin - 10, timeMin, zMax + 12],
            { fontSize: 64, scale: 0.16 }
        );
    }

    function disposeGroup(group) {
        group.traverse((object) => {
            if (object.geometry) {
                object.geometry.dispose();
            }

            if (object.material) {
                const materials = Array.isArray(object.material)
                    ? object.material
                    : [object.material];

                for (const material of materials) {
                    for (const value of Object.values(material)) {
                        if (value && value.isTexture) {
                            value.dispose();
                        }
                    }

                    material.dispose();
                }
            }
        });

        group.clear();
    }

    function rebuild() {
        disposeGroup(gridGroup);
        disposeGroup(axesGroup);
        disposeGroup(labelGroup);

        const zMax = Math.max(
            settings.priceInterval,
            Math.ceil(maxPrice / settings.priceInterval) * settings.priceInterval
        );

        if (settings.floorVisible) {
            buildFloorGrid();
        }

        if (settings.sideVisible) {
            buildSideGrids(zMax);
        }

        if (settings.surfaceVisible) {
            buildSurfaceGrid();
        }

        if (settings.axesVisible) {
            buildAxes(zMax);
        }
    }

    function bindNumberInput(id, settingName) {
        const input = document.querySelector(`#${id}`);

        input.addEventListener('change', () => {
            const value = Number(input.value);

            if (!Number.isFinite(value) || value <= 0) {
                input.value = settings[settingName];
                return;
            }

            settings[settingName] = value;
            rebuild();
        });
    }

    bindNumberInput('stock-grid-interval', 'stockInterval');
    bindNumberInput('time-grid-interval', 'timeInterval');
    bindNumberInput('price-grid-interval', 'priceInterval');

    function bindAxisScaleInput(id, axisName) {
        const input = document.querySelector(`#${id}`);

        input.addEventListener('change', () => {
            const value = Number(input.value);
            const min = Number(input.min);
            const max = Number(input.max);

            if (!Number.isFinite(value) || value < min || value > max) {
                input.value = axisScale[axisName];
                return;
            }

            axisScale[axisName] = value;

            plotGroup.scale.set(
                axisScale.stock,
                axisScale.time,
                axisScale.price
            );

            rebuild();
        });
    }

    bindAxisScaleInput('stock-axis-scale', 'stock');
    bindAxisScaleInput('time-axis-scale', 'time');
    bindAxisScaleInput('price-axis-scale', 'price');

    function bindCheckbox(id, settingName) {
        const input = document.querySelector(`#${id}`);

        input.addEventListener('change', () => {
            settings[settingName] = input.checked;
            rebuild();
        });
    }

    bindCheckbox('floor-grid-toggle', 'floorVisible');
    bindCheckbox('side-grid-toggle', 'sideVisible');
    bindCheckbox('surface-grid-toggle', 'surfaceVisible');
    bindCheckbox('axes-toggle', 'axesVisible');

    rebuild();

    function updateResult(nextResult) {
        ({ stocks, times, prices, NS, NT } = nextResult);

        stockMin = stocks[0];
        stockMax = stocks[NS];
        timeMin = times[0];
        timeMax = times[NT];

        minPrice = Infinity;
        maxPrice = -Infinity;

        for (const price of prices) {
            if (price < minPrice) minPrice = price;
            if (price > maxPrice) maxPrice = price;
        }

        rebuild();
    }

    return {
        rebuild,
        updateResult
    };
}
