export const REGION_DEFINITIONS = [
    { code: 0, name: "Put", color: "#e76f51", hex: 0xe76f51 },
    { code: 1, name: "Call", color: "#457b9d", hex: 0x457b9d },
    { code: 2, name: "Conversion", color: "#2a9d8f", hex: 0x2a9d8f },
    { code: 3, name: "Continuation", color: "#b8c0cc", hex: 0xb8c0cc },
    { code: 4, name: "Boundary", color: "#e9c46a", hex: 0xe9c46a },
    {
        code: 5,
        name: "Conversion / Boundary",
        color: "#f4a261",
        hex: 0xf4a261,
    },
];

// Build price surface geometry from a pricing result
export function buildSurfaceGeometry(THREE, result) {
    const { stocks, times, prices, regions, NS, NT } = result;

    const vertexCount = (NS + 1) * (NT + 1);
    const vertices = new Float32Array(vertexCount * 3);
    const colors = new Float32Array(vertexCount * 3);

    const regionColors = Object.fromEntries(
        REGION_DEFINITIONS.map(({ code, hex }) => [code, new THREE.Color(hex)]),
    );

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

    geometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));

    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    geometry.setIndex(new THREE.BufferAttribute(indices, 1));
    geometry.computeVertexNormals();

    return geometry;
}

// Create the price surface mesh

export function createPriceSurface(THREE, result) {
    const geometry = buildSurfaceGeometry(THREE, result);

    return new THREE.Mesh(
        geometry,
        new THREE.MeshStandardMaterial({
            vertexColors: true,
            side: THREE.DoubleSide,
            roughness: 0.65,
            metalness: 0.05,
        }),
    );
}
