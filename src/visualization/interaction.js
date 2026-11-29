
export function initializeInteraction(
    THREE,
    renderer,
    camera,
    surface,
    coordinateDisplay
) {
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
}
