
export async function initializeScene(container) {
    // Load Three.js dynamically
    const THREE = await import('three');
    const { OrbitControls } = await import(
        'three/addons/controls/OrbitControls.js'
    );

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4f6f8);

    // Axis scaling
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
        150 * axisScale.stock,
        2.5 * axisScale.time,
        110 * axisScale.price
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

    return {
        THREE,
        scene,
        camera,
        renderer,
        controls,
        axisScale
    };
}
