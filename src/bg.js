import * as THREE from 'three';

export class BackgroundSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: false }); // Disable AA for retro feel
        
        this.time = 0;
        this.mouse = { x: 0, y: 0 };
        
        this.init();
        this.animate();
    }

    init() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        
        // Fog for depth
        this.scene.fog = new THREE.FogExp2(0x050505, 0.03);

        // Create Grid Floor
        const gridHelper = new THREE.GridHelper(100, 50, 0x00f3ff, 0x111111);
        gridHelper.position.y = -2;
        this.scene.add(gridHelper);

        // Create Grid Ceiling (mirrored)
        const gridCeil = new THREE.GridHelper(100, 50, 0x00f3ff, 0x111111);
        gridCeil.position.y = 2;
        this.scene.add(gridCeil);

        // Floating Particles (Data dust)
        const particlesGeometry = new THREE.BufferGeometry();
        const particleCount = 200;
        const posArray = new Float32Array(particleCount * 3);

        for(let i = 0; i < particleCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 50;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const material = new THREE.PointsMaterial({
            size: 0.1,
            color: 0x00f3ff,
            transparent: true,
            opacity: 0.8
        });

        this.particlesMesh = new THREE.Points(particlesGeometry, material);
        this.scene.add(this.particlesMesh);

        this.camera.position.z = 5;

        // Events
        window.addEventListener('resize', this.onResize.bind(this));
        window.addEventListener('mousemove', this.onMouseMove.bind(this));
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    onMouseMove(event) {
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));
        this.time += 0.005;

        // Subtle camera movement
        this.camera.position.z -= 0.02;
        if(this.camera.position.z < 0) this.camera.position.z = 10;

        // Parallax look
        this.camera.rotation.y = this.mouse.x * 0.05;
        this.camera.rotation.x = this.mouse.y * 0.05;

        // Pulse fog
        this.scene.fog.density = 0.03 + Math.sin(this.time) * 0.005;

        this.renderer.render(this.scene, this.camera);
    }
}