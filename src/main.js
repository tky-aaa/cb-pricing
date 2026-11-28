import createCBPricingModule from '../public/cb_engine.js';
import './style.css';

async function main() {
  const container = document.querySelector('#graph');
  const coordinateDisplay = document.querySelector('#coordinates');
  const calculationStatus = document.querySelector('#calculation-status');
  const settingsToggle = document.querySelector('#settings-toggle');
  const settingsPanel = document.querySelector('#settings-panel');

  // Settings panel
  settingsToggle.addEventListener('click', () => {
    settingsPanel.classList.toggle('closed');
  });

  // Pricing parameters panel
  const pricingToggle = document.querySelector('#pricing-toggle');
  const pricingPanel = document.querySelector('#pricing-panel');

  pricingToggle.addEventListener('click', () => {
    pricingPanel.classList.toggle('closed');
  });

  // Update derived numerical grid steps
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

  // Initialize WebAssembly module
  const Module = await createCBPricingModule();

  const readPricingParameters = () => ({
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
  });

  let parameters = readPricingParameters();
  let result = Module.priceConvertibleBond(parameters);

  let {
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

  console.log('Maximum PSOR iterations:', result.maximumIterationsUsed);
  console.log('Worst update:', result.worstUpdate);
  console.log('Worst residual:', result.worstResidual);

  calculationStatus.textContent = 'Calculation completed.';

  let stockMin = stocks[0];
  let stockMax = stocks[NS];
  let timeMin = times[0];
  let timeMax = times[NT];

  let minPrice = Infinity;
  let maxPrice = -Infinity;

  for (let i = 0; i < prices.length; i++) {
    if (prices[i] < minPrice) minPrice = prices[i];
    if (prices[i] > maxPrice) maxPrice = prices[i];
  }

  // Load Three.js dynamically
  const THREE = await import('three');
  const { OrbitControls } = await import(
    'three/addons/controls/OrbitControls.js'
  );

  // Scene
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf4f6f8);

  const axisScale = {
    stock: Number(document.querySelector('#stock-axis-scale').value),
    time: Number(document.querySelector('#time-axis-scale').value),
    price: Number(document.querySelector('#price-axis-scale').value)
  };

  const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    3000
  );

  // X = Stock Price, Y = Time, Z = CB Price
  camera.up.set(0, 0, 1);

  const initialViewTarget = new THREE.Vector3(
    150 * Number(document.querySelector('#stock-axis-scale').value),
    2.5 * Number(document.querySelector('#time-axis-scale').value),
    110 * Number(document.querySelector('#price-axis-scale').value)
  );

  camera.position.copy(initialViewTarget).add(
    new THREE.Vector3(240, -470, 150)
  );
  camera.lookAt(initialViewTarget);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(initialViewTarget);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;

  // Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 1.5));

  const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
  directionalLight.position.set(150, -100, 250);
  scene.add(directionalLight);

  // Exercise-region colors
  const regionColors = {
    0: new THREE.Color(0xe76f51), // Put
    1: new THREE.Color(0x457b9d), // Call
    2: new THREE.Color(0x2a9d8f), // Conversion
    3: new THREE.Color(0xb8c0cc), // Continuation
    4: new THREE.Color(0xe9c46a), // Boundary
    5: new THREE.Color(0xf4a261)  // Conversion/Boundary
  };

  // Build price surface geometry
  function buildSurfaceGeometry(stocks, times, prices, regions, NS, NT) {
    const vertexCount = (NS + 1) * (NT + 1);
    const vertices = new Float32Array(vertexCount * 3);
    const colors = new Float32Array(vertexCount * 3);

    for (let j = 0; j <= NT; j++) {
      for (let i = 0; i <= NS; i++) {
        const index = j * (NS + 1) + i;
        const vertexIndex = index * 3;

        vertices[vertexIndex] = stocks[i];
        vertices[vertexIndex + 1] = times[j];
        vertices[vertexIndex + 2] = prices[index];

        const color = regionColors[regions[index]];
        if (!color) {
          throw new Error(`Unknown exercise region code: ${regions[index]}`);
        }

        colors[vertexIndex] = color.r;
        colors[vertexIndex + 1] = color.g;
        colors[vertexIndex + 2] = color.b;
      }
    }

    const indices = new Uint32Array(NS * NT * 6);
    let indexOffset = 0;

    for (let j = 0; j < NT; j++) {
      for (let i = 0; i < NS; i++) {
        const a = j * (NS + 1) + i;
        const b = a + NS + 1;

        indices[indexOffset++] = a;
        indices[indexOffset++] = b;
        indices[indexOffset++] = a + 1;
        indices[indexOffset++] = b;
        indices[indexOffset++] = b + 1;
        indices[indexOffset++] = a + 1;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(vertices, 3)
    );
    geometry.setAttribute(
      'color',
      new THREE.BufferAttribute(colors, 3)
    );
    geometry.setIndex(new THREE.BufferAttribute(indices, 1));
    geometry.computeVertexNormals();

    return geometry;
  }

  const geometry = buildSurfaceGeometry(
    stocks, times, prices, regions, NS, NT
  );

  const surface = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      side: THREE.DoubleSide,
      roughness: 0.65,
      metalness: 0.05
    })
  );

  // Axis scaling
  // Groups that can be rebuilt when settings change
  const plotGroup = new THREE.Group();
  const gridGroup = new THREE.Group();
  const axesGroup = new THREE.Group();
  const labelGroup = new THREE.Group();

  plotGroup.add(surface);
  plotGroup.add(gridGroup);
  plotGroup.add(axesGroup);
  plotGroup.scale.set(axisScale.stock, axisScale.time, axisScale.price);

  scene.add(plotGroup);
  scene.add(labelGroup);

  // Read price at grid indices
  function getPrice(i, j) {
    return prices[j * (NS + 1) + i];
  }

  // Find nearest grid index for a coordinate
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

  // Create a line from 3D points
  function createLine(points, color, opacity = 1) {
    if (points.length < 2) return;

    const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);

    const lineMaterial = new THREE.LineBasicMaterial({
      color,
      transparent: opacity < 1,
      opacity,
      depthWrite: false
    });

    gridGroup.add(new THREE.Line(lineGeometry, lineMaterial));
  }

  // Create line segments from flat coordinate arrays
  function createSegments(positions, color, opacity = 1) {
    if (positions.length === 0) return;

    const segmentGeometry = new THREE.BufferGeometry();

    segmentGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(positions, 3)
    );

    const segmentMaterial = new THREE.LineBasicMaterial({
      color,
      transparent: opacity < 1,
      opacity,
      depthWrite: false
    });

    gridGroup.add(new THREE.LineSegments(segmentGeometry, segmentMaterial));
  }

  // Create text labels using canvas textures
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

    const spriteMaterial = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false
    });

    const sprite = new THREE.Sprite(spriteMaterial);

    const scale = options.scale ?? 0.12;
    sprite.scale.set(
      canvas.width * scale,
      canvas.height * scale,
      1
    );

    sprite.renderOrder = 10;

    return sprite;
  }

  function addLabel(group, text, position, options = {}) {
    const sprite = createTextSprite(text, options);
    sprite.position.set(
      position[0] * axisScale.stock,
      position[1] * axisScale.time,
      position[2] * axisScale.price
    );
    labelGroup.add(sprite);
  }

  // Generate regular coordinates within an interval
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

  // Grid and axis settings
  const settings = {
    stockInterval: 20,
    timeInterval: 0.5,
    priceInterval: 10,
    floorVisible: true,
    sideVisible: true,
    surfaceVisible: true,
    axesVisible: true
  };

  // Draw floor grid on S-t plane
  function buildFloorGrid() {
    const positions = [];

    for (const S of generateTicks(stockMin, stockMax, settings.stockInterval)) {
      positions.push(S, timeMin, 0, S, timeMax, 0);
    }

    for (const t of generateTicks(timeMin, timeMax, settings.timeInterval)) {
      positions.push(stockMin, t, 0, stockMax, t, 0);
    }

    createSegments(positions, 0x9ca3af, 0.8);
  }

  // Draw side grids on S-V and t-V planes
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

  // Draw grid lines that follow the actual price surface
  function buildSurfaceGrid() {
    const lift = Math.max(0.05, (maxPrice - minPrice) * 0.001);

    // Curves in the S direction, at fixed time values
    for (const t of generateTicks(timeMin, timeMax, settings.timeInterval)) {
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
    for (const S of generateTicks(stockMin, stockMax, settings.stockInterval)) {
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

  // Draw axes, tick marks, and labels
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
    for (const S of generateTicks(stockMin, stockMax, settings.stockInterval)) {
      tickPositions.push(
        S, timeMin, 0,
        S, timeMin - 0.06, 0
      );

      addLabel(
        axesGroup,
        formatTick(S),
        [S, timeMin - 0.18, -2],
        { fontSize: 38, scale: 0.10 }
      );
    }

    // t-axis ticks and labels
    for (const t of generateTicks(timeMin, timeMax, settings.timeInterval)) {
      tickPositions.push(
        stockMin, t, 0,
        stockMin - 3, t, 0
      );

      addLabel(
        axesGroup,
        formatTick(t),
        [stockMin - 9, t, -2],
        { fontSize: 38, scale: 0.10 }
      );
    }

    // V-axis ticks and labels
    for (const V of generateTicks(0, zMax, settings.priceInterval)) {
      tickPositions.push(
        stockMin, timeMin, V,
        stockMin - 3, timeMin, V
      );

      addLabel(
        axesGroup,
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
      axesGroup,
      'S',
      [stockMax + 12, timeMin - 0.12, 0],
      { fontSize: 64, scale: 0.16 }
    );

    addLabel(
      axesGroup,
      't',
      [stockMin - 8, timeMax + 0.25, 0],
      { fontSize: 64, scale: 0.16 }
    );

    addLabel(
      axesGroup,
      'V',
      [stockMin - 10, timeMin, zMax + 12],
      { fontSize: 64, scale: 0.16 }
    );
  }

  // Dispose and clear all objects in a group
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


  // Rebuild grid and axes after settings change
  function rebuildGuides() {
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

  // Bind numeric settings
  function bindNumberInput(id, settingName) {
    const input = document.querySelector(`#${id}`);

    input.addEventListener('change', () => {
      const value = Number(input.value);

      if (!Number.isFinite(value) || value <= 0) {
        input.value = settings[settingName];
        return;
      }

      settings[settingName] = value;
      rebuildGuides();
    });
  }

  bindNumberInput('stock-grid-interval', 'stockInterval');
  bindNumberInput('time-grid-interval', 'timeInterval');
  bindNumberInput('price-grid-interval', 'priceInterval');

  // Bind axis scale settings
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

      rebuildGuides();
    });
  }

  bindAxisScaleInput('stock-axis-scale', 'stock');
  bindAxisScaleInput('time-axis-scale', 'time');
  bindAxisScaleInput('price-axis-scale', 'price');

  // Bind visibility settings
  function bindCheckbox(id, settingName) {
    const input = document.querySelector(`#${id}`);

    input.addEventListener('change', () => {
      settings[settingName] = input.checked;
      rebuildGuides();
    });
  }

  bindCheckbox('floor-grid-toggle', 'floorVisible');
  bindCheckbox('side-grid-toggle', 'sideVisible');
  bindCheckbox('surface-grid-toggle', 'surfaceVisible');
  bindCheckbox('axes-toggle', 'axesVisible');

  rebuildGuides();

  // Recalculate pricing with current input parameters
  const calculateButton = document.querySelector('#calculate-button');

  calculateButton.addEventListener('click', () => {
    calculateButton.disabled = true;
    calculationStatus.textContent = 'Calculating...';

    try {
      // Validate all pricing inputs
      const inputs = document.querySelectorAll(
        '#pricing-panel input[type="number"]'
      );

      for (const input of inputs) {
        if (!input.checkValidity() || input.value.trim() === '') {
          input.reportValidity();
          throw new Error(`Invalid input: ${input.id}`);
        }
      }

      const nextParameters = readPricingParameters();

      // Recalculate the pricing surface
      const nextResult = Module.priceConvertibleBond(nextParameters);

      const {
        stocks: nextStocks,
        times: nextTimes,
        prices: nextPrices,
        regions: nextRegions,
        NS: nextNS,
        NT: nextNT
      } = nextResult;

      // Validate result dimensions
      if (
        nextStocks.length !== nextNS + 1 ||
        nextTimes.length !== nextNT + 1 ||
        nextPrices.length !== (nextNS + 1) * (nextNT + 1) ||
        nextRegions.length !== nextPrices.length
      ) {
        throw new Error('Invalid pricing result dimensions.');
      }

      // Calculate new price range
      let nextMinPrice = Infinity;
      let nextMaxPrice = -Infinity;

      for (const price of nextPrices) {
        if (!Number.isFinite(price)) {
          throw new Error('Pricing result contains a non-finite value.');
        }

        if (price < nextMinPrice) nextMinPrice = price;
        if (price > nextMaxPrice) nextMaxPrice = price;
      }

      // Build new geometry before replacing the existing surface
      const nextGeometry = buildSurfaceGeometry(
        nextStocks,
        nextTimes,
        nextPrices,
        nextRegions,
        nextNS,
        nextNT
      );

      // Replace the surface geometry
      surface.geometry.dispose();
      surface.geometry = nextGeometry;

      // Update pricing data
      result = nextResult;
      parameters = nextParameters;

      stocks = nextStocks;
      times = nextTimes;
      prices = nextPrices;
      regions = nextRegions;
      NS = nextNS;
      NT = nextNT;

      // Update coordinate and price ranges
      stockMin = stocks[0];
      stockMax = stocks[NS];
      timeMin = times[0];
      timeMax = times[NT];
      minPrice = nextMinPrice;
      maxPrice = nextMaxPrice;

      // Rebuild grid, axes, and labels
      rebuildGuides();

      // Update derived grid-step displays
      updateGridSteps();

      // Report calculation results
      console.log('Maximum PSOR iterations:', result.maximumIterationsUsed);
      console.log('Worst update:', result.worstUpdate);
      console.log('Worst residual:', result.worstResidual);

      calculationStatus.textContent = 'Calculation completed.';

    } catch (error) {
      console.error('Pricing calculation failed:', error);

      const errorMessage =
        error?.message || String(error) || 'Unknown error';

      calculationStatus.textContent =
        `Calculation failed: ${errorMessage}`;

    } finally {
      calculateButton.disabled = false;
    }
  });




  // Mouse coordinates on the price surface
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();

  renderer.domElement.addEventListener('pointermove', (event) => {
    const rect = renderer.domElement.getBoundingClientRect();

    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    const intersections = raycaster.intersectObject(surface);

    if (intersections.length > 0) {
      const point = intersections[0].point;

      coordinateDisplay.textContent =
        `S: ${point.x.toFixed(2)}　t: ${point.y.toFixed(3)}　V: ${point.z.toFixed(2)}`;
    }
  });

  // Animation
  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  }

  animate();

  // Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

main().catch((error) => {
  console.error('CB Pricing Visualization error:', error);

  const coordinateDisplay = document.querySelector('#coordinates');

  if (coordinateDisplay) {
    coordinateDisplay.textContent = `Error: ${error.message}`;
  }
});
