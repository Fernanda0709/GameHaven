// Animación 3D de la portada (Three.js)
(function () {
    const contenedor = document.getElementById('product-cube-container1');
    if (!contenedor || typeof THREE === 'undefined') return;

    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Escena, cámara y render
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 2.5, 0.1, 1000);
    camera.position.z = 5.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    contenedor.appendChild(renderer.domElement);

    function ajustarTamano() {
        const ancho = contenedor.clientWidth;
        const alto = contenedor.clientHeight;
        renderer.setSize(ancho, alto);
        camera.aspect = ancho / alto;
        camera.updateProjectionMatrix();
    }
    ajustarTamano();
    window.addEventListener('resize', ajustarTamano);

    // Cruz roja
    const material = new THREE.MeshPhongMaterial({ color: 0xff0322 });
    const crossGroup = new THREE.Group();
    crossGroup.add(new THREE.Mesh(new THREE.BoxGeometry(1, 0.3, 0.3), material));
    crossGroup.add(new THREE.Mesh(new THREE.BoxGeometry(0.3, 1, 0.3), material));
    crossGroup.rotation.z = 15;
    crossGroup.scale.setScalar(1.5);
    scene.add(crossGroup);

    // Cubo, cono y toroide
    const cube1 = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.MeshPhysicalMaterial({ color: 0xffd7fd })
    );
    const sphere = new THREE.Mesh(
        new THREE.ConeGeometry(0.5, 1, 32),
        new THREE.MeshPhongMaterial({ color: 0x00aeff })
    );
    const torus = new THREE.Mesh(
        new THREE.TorusGeometry(0.5, 0.1, 16, 100),
        new THREE.MeshPhongMaterial({ color: 0x49ffcb })
    );
    [cube1, sphere, torus].forEach(function (f) { f.scale.setScalar(1.5); });
    scene.add(cube1, sphere, torus);

    // Luces
    const light = new THREE.PointLight(0x9e00ff, 2, 300);
    const light1 = new THREE.PointLight(0x8400ff, 2, 400);
    const light2 = new THREE.PointLight(0x0042ff, 2, 500);
    const light3 = new THREE.PointLight(0xff00e0, 4, 500);
    scene.add(light, light1, light2, light3);

    // El puntero mueve suavemente la cámara
    const puntero = { x: 0, y: 0 };
    window.addEventListener('pointermove', function (evento) {
        puntero.x = (evento.clientX / window.innerWidth) * 2 - 1;
        puntero.y = -(evento.clientY / window.innerHeight) * 2 + 1;
    });

    let t = 0.005;

    function actualizar() {
        t += 0.02;

        const figuras = [crossGroup, cube1, sphere, torus];
        figuras.forEach(function (figura, i) {
            const fase = t + i * (Math.PI / 2);
            figura.position.x = 4.2 * Math.sin(fase);   // órbita ancha
            figura.position.z = 2.2 * Math.cos(fase);
            figura.position.y = 0.35 * Math.sin(t * 1.5 + i);
            figura.rotation.y += 0.01;
        });

        light1.position.set(0, -3 * Math.sin(t), -3 * Math.cos(t));
        light2.position.set(0, -3 * Math.sin(t), 3 * Math.cos(t));
        light3.position.set(4 * Math.sin(t), 4 * Math.sin(t), 0);

        camera.position.x += (puntero.x * 0.6 - camera.position.x) * 0.05;
        camera.position.y += (puntero.y * 0.4 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
    }

    function animar() {
        requestAnimationFrame(animar);
        actualizar();
    }

    if (reducirMovimiento) {
        actualizar(); // una sola imagen fija
    } else {
        animar();
    }
})();
