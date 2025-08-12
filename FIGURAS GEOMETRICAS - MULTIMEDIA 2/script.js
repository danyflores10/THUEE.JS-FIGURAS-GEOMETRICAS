const escena = new THREE.Scene();
const camara = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
const renderizador = new THREE.WebGLRenderer({ antialias: true });
renderizador.setSize(window.innerWidth, window.innerHeight);
document.getElementById("scene-container").appendChild(renderizador.domElement);

// ----- FIGURAS -----
const materialWire = new THREE.MeshBasicMaterial({ color: 0xff0000, wireframe: true });

// (donut)
const geometriaToro = new THREE.TorusGeometry(1, 0.4, 16, 100);
const toro = new THREE.Mesh(geometriaToro, materialWire.clone());
toro.position.x = -3;
escena.add(toro);

// Octaedro
const geometriaOctaedro = new THREE.OctahedronGeometry(1.2);
const octaedro = new THREE.Mesh(geometriaOctaedro, materialWire.clone());
octaedro.material.color.set(0x00ff00);
escena.add(octaedro);

// Icosaedro
const geometriaIcosaedro = new THREE.IcosahedronGeometry(1.2);
const icosaedro = new THREE.Mesh(geometriaIcosaedro, materialWire.clone());
icosaedro.material.color.set(0x0000ff);
icosaedro.position.x = 3;
escena.add(icosaedro);

// Posicionar la cámara-----------------------
camara.position.z = 7;

// Control de animación
let girar = true;

// Función animación
function animacion() {
    requestAnimationFrame(animacion);

    if (girar) {
        toro.rotation.x += 0.01;
        toro.rotation.y += 0.01;

        octaedro.rotation.x += 0.01;
        octaedro.rotation.y += 0.01;

        icosaedro.rotation.x += 0.01;
        icosaedro.rotation.y += 0.01;
    }

    renderizador.render(escena, camara);
}
animacion();

// ---- BOTONES ----
document.getElementById("btnCubo").addEventListener("click", () => {
    toro.material.color.set(Math.random() * 0xffffff);
});

document.getElementById("btnEsfera").addEventListener("click", () => {
    octaedro.material.color.set(Math.random() * 0xffffff);
});

document.getElementById("btnCono").addEventListener("click", () => {
    icosaedro.material.color.set(Math.random() * 0xffffff);
});

document.getElementById("btnPausa").addEventListener("click", () => {
    girar = !girar;
});

// Ajustar ventana-------
window.addEventListener("resize", () => {
    camara.aspect = window.innerWidth / window.innerHeight;
    camara.updateProjectionMatrix();
    renderizador.setSize(window.innerWidth, window.innerHeight);
});
