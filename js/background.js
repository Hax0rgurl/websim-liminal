import * as THREE from 'three';

export function initBackground() {
    const canvas = document.querySelector('#bg-canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.002);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;
    camera.position.y = 1;

    // --- GRID FLOOR ---
    const gridHelper = new THREE.GridHelper(100, 50, 0x00f3ff, 0x003333);
    gridHelper.position.y = -2;
    scene.add(gridHelper);

    // --- FLOATING PARTICLES/ARTIFACTS ---
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    for (let i = 0; i < 500; i++) {
        vertices.push(
            (Math.random() - 0.5) * 50,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 50
        );
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    const material = new THREE.PointsMaterial({ color: 0x00f3ff, size: 0.05, transparent: true, opacity: 0.6 });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // --- VOLUMETRIC NOISE PLANE (Simulated) ---
    // A simple wireframe terrain that moves to simulate "data waves"
    const planeGeo = new THREE.PlaneGeometry(60, 60, 30, 30);
    const planeMat = new THREE.MeshBasicMaterial({ 
        color: 0x005a60, 
        wireframe: true, 
        transparent: true, 
        opacity: 0.1 
    });
    const plane = new THREE.Mesh(planeGeo, planeMat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -5;
    scene.add(plane);

    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const time = clock.getElapsedTime();

        // Rotate grid slightly
        gridHelper.rotation.y = Math.sin(time * 0.1) * 0.1;
        
        // Move points
        points.rotation.y = time * 0.05;
        
        // Undulate plane
        const positions = plane.geometry.attributes.position;
        for (let i = 0; i < positions.count; i++) {
            const x = positions.getX(i);
            const y = positions.getY(i); // Actually z because rotated
            // Simple wave
            const z = Math.sin(x * 0.2 + time) * 1.5 + Math.cos(y * 0.2 + time) * 1.5;
            // We modify Z in local space which maps to Y in world space before rotation
            positions.setZ(i, z);
        }
        positions.needsUpdate = true;

        // Camera float
        camera.position.x = Math.sin(time * 0.2) * 0.5;
        camera.position.y = 1 + Math.cos(time * 0.3) * 0.2;

        renderer.render(scene, camera);
    }

    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

import * as THREE from 'three';

export function initBackground() {
    const canvas = document.querySelector('#bg-canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.002);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;
    camera.position.y = 1;

    // --- GRID FLOOR ---
    const gridHelper = new THREE.GridHelper(100, 50, 0x00f3ff, 0x003333);
    gridHelper.position.y = -2;
    scene.add(gridHelper);

    // --- FLOATING PARTICLES/ARTIFACTS ---
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    for (let i = 0; i < 500; i++) {
        vertices.push(
            (Math.random() - 0.5) * 50,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 50
        );
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    const material = new THREE.PointsMaterial({ color: 0x00f3ff, size: 0.05, transparent: true, opacity: 0.6 });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // --- VOLUMETRIC NOISE PLANE (Simulated) ---
    // A simple wireframe terrain that moves to simulate "data waves"
    const planeGeo = new THREE.PlaneGeometry(60, 60, 30, 30);
    const planeMat = new THREE.MeshBasicMaterial({ 
        color: 0x005a60, 
        wireframe: true, 
        transparent: true, 
        opacity: 0.1 
    });
    const plane = new THREE.Mesh(planeGeo, planeMat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -5;
    scene.add(plane);

    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const time = clock.getElapsedTime();

        // Rotate grid slightly
        gridHelper.rotation.y = Math.sin(time * 0.1) * 0.1;
        
        // Move points
        points.rotation.y = time * 0.05;
        
        // Undulate plane
        const positions = plane.geometry.attributes.position;
        for (let i = 0; i < positions.count; i++) {
            const x = positions.getX(i);
            const y = positions.getY(i); // Actually z because rotated
            // Simple wave
            const z = Math.sin(x * 0.2 + time) * 1.5 + Math.cos(y * 0.2 + time) * 1.5;
            // We modify Z in local space which maps to Y in world space before rotation
            positions.setZ(i, z);
        }
        positions.needsUpdate = true;

        // Camera float
        camera.position.x = Math.sin(time * 0.2) * 0.5;
        camera.position.y = 1 + Math.cos(time * 0.3) * 0.2;

        renderer.render(scene, camera);
    }

    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}