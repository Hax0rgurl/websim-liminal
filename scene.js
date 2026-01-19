import * as THREE from 'three';

export class BackgroundScene {
    constructor(canvas) {
        this.canvas = canvas;
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.time = 0;
        
        this.init();
    }

    init() {
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: false, // Better performance, grittier look
            powerPreference: "high-performance"
        });
        this.renderer.setSize(this.width, this.height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, this.width / this.height, 0.1, 1000);
        this.camera.position.z = 5;

        this.createGrid();
        this.createParticles();
        
        // Post-processing vibe via direct geometry for simplicity/perf
        // (Avoiding full Composer stack for mobile performance)
        
        window.addEventListener('resize', this.onResize.bind(this));
        this.animate();
    }

    createGrid() {
        // A rolling wireframe terrain
        const geometry = new THREE.PlaneGeometry(40, 40, 40, 40);
        
        // Displace vertices for terrain effect
        const count = geometry.attributes.position.count;
        const randoms = new Float32Array(count);
        for(let i = 0; i < count; i++) {
            randoms[i] = Math.random();
        }
        geometry.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1));

        const material = new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uColor: { value: new THREE.Color(0x00FFFF) }
            },
            vertexShader: `
                uniform float uTime;
                varying float vElevation;
                attribute float aRandom;
                
                void main() {
                    vec3 pos = position;
                    // Move grid towards camera
                    pos.y -= uTime * 2.0;
                    pos.y = mod(pos.y, 20.0) - 10.0;
                    
                    // Wave effect
                    float elevation = sin(pos.x * 0.5 + uTime) * sin(pos.y * 0.5 + uTime) * 0.5;
                    pos.z += elevation;
                    vElevation = elevation;
                    
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 uColor;
                varying float vElevation;
                
                void main() {
                    float alpha = 1.0 - smoothstep(0.0, 10.0, abs(vElevation));
                    // Distance fade (fog hack)
                    float depth = gl_FragCoord.z / gl_FragCoord.w;
                    float fog = 1.0 - smoothstep(0.0, 15.0, depth);
                    
                    gl_FragColor = vec4(uColor, fog * 0.3); // Low opacity
                }
            `,
            wireframe: true,
            transparent: true
        });

        this.grid = new THREE.Mesh(geometry, material);
        this.grid.rotation.x = -Math.PI / 2.5;
        this.scene.add(this.grid);
    }

    createParticles() {
        const geometry = new THREE.BufferGeometry();
        const count = 200;
        const positions = new Float32Array(count * 3);
        
        for(let i = 0; i < count * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 20;
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        
        const material = new THREE.PointsMaterial({
            color: 0x00FFFF,
            size: 0.05,
            transparent: true,
            opacity: 0.6
        });
        
        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);
    }

    onResize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.renderer.setSize(this.width, this.height);
        this.camera.aspect = this.width / this.height;
        this.camera.updateProjectionMatrix();
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));
        
        this.time += 0.01;
        
        // Update Grid Shader
        if (this.grid) {
            this.grid.material.uniforms.uTime.value = this.time;
        }

        // Rotate particles
        if (this.particles) {
            this.particles.rotation.y = this.time * 0.1;
        }

        this.renderer.render(this.scene, this.camera);
    }
}