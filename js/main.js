import { AudioSystem } from './audio.js';
import { GalleryUI } from './ui.js';
import * as THREE from 'three';

// Initialize Systems
document.addEventListener('DOMContentLoaded', () => {
    const audio = new AudioSystem();
    const gallery = new GalleryUI(audio);
    
    initBackground();
    
    // Global Parallax on mouse move
    const app = document.getElementById('app');
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        app.style.transform = `perspective(1000px) rotateY(${x * 0.05}deg) rotateX(${-y * 0.05}deg)`;
    });
    
    // Mobile Parallax
    window.addEventListener('deviceorientation', (e) => {
        if (!e.gamma) return;
        const x = e.gamma * 0.5; // Tilt left/right
        const y = e.beta * 0.5;  // Tilt front/back
         app.style.transform = `perspective(1000px) rotateY(${x * 0.1}deg) rotateX(${-y * 0.1}deg)`;
    });
});

// Simple Three.js background for dynamic "Archive" feel (Grid floor)
function initBackground() {
    const canvas = document.getElementById('bg-canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Performance

    const scene = new THREE.Scene();
    // Fog for liminal endlessness
    scene.fog = new THREE.FogExp2(0x050505, 0.02);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;
    camera.position.y = 1;

    // Grid Helper
    const gridHelper = new THREE.GridHelper(100, 100, 0x00ffff, 0x111111);
    scene.add(gridHelper);

    // Floating particles
    const particlesGeom = new THREE.BufferGeometry();
    const particlesCount = 200;
    const posArray = new Float32Array(particlesCount * 3);
    
    for(let i=0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 20;
    }
    
    particlesGeom.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMat = new THREE.PointsMaterial({
        size: 0.05,
        color: 0x00ffff,
        transparent: true,
        opacity: 0.5
    });
    const particles = new THREE.Points(particlesGeom, particlesMat);
    scene.add(particles);

    function animate() {
        requestAnimationFrame(animate);
        
        // Move grid slowly to simulate walking forward
        gridHelper.position.z = (Date.now() * 0.001) % 1; 
        
        // Rotate particles
        particles.rotation.y += 0.001;
        particles.rotation.x += 0.0005;

        renderer.render(scene, camera);
    }
    
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}