import { levels } from './data.js';
import { ScrambleText } from './glitch.js';
import gsap from 'gsap';

export class GalleryUI {
    constructor(audioSystem) {
        this.audio = audioSystem;
        this.currentIndex = 0;
        this.track = document.getElementById('gallery-track');
        this.title = new ScrambleText(document.getElementById('level-title'));
        this.desc = new ScrambleText(document.getElementById('level-desc'));
        this.levelInd = document.getElementById('current-level');
        this.metaTags = document.getElementById('level-meta');
        this.items = [];
        
        this.init();
    }

    init() {
        // Create DOM elements for all levels
        // We only render a window of them to DOM for performance, but 30 is low enough for modern mobile DOM
        // Actually, let's keep all 30 but hide them, animating transform
        
        levels.forEach((level, index) => {
            const el = document.createElement('div');
            el.className = 'gallery-item';
            el.style.backgroundImage = `url(${level.image})`;
            el.dataset.index = index;
            
            // ARG Trigger: Rare chance to have a hidden clickable
            if (level.glitchFactor > 0.9) {
                const trigger = document.createElement('div');
                trigger.style.position = 'absolute';
                trigger.style.width = '20px';
                trigger.style.height = '20px';
                trigger.style.top = `${Math.random()*80}%`;
                trigger.style.left = `${Math.random()*80}%`;
                trigger.style.cursor = 'crosshair';
                trigger.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.triggerARG();
                });
                el.appendChild(trigger);
            }
            
            this.track.appendChild(el);
            this.items.push(el);
        });

        // Controls
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.audio.enable(); // Ensure audio starts
                this.audio.playClick();
                const dir = parseInt(e.target.dataset.dir);
                this.navigate(dir);
            });
        });

        // Swipe support
        let touchStartX = 0;
        this.track.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
            this.audio.enable();
        });
        this.track.addEventListener('touchend', e => {
            const diff = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(diff) > 50) {
                this.audio.playClick();
                this.navigate(diff > 0 ? -1 : 1);
            }
        });

        this.updateView(true);
    }

    navigate(dir) {
        const newIndex = this.currentIndex + dir;
        if (newIndex >= 0 && newIndex < levels.length) {
            this.currentIndex = newIndex;
            this.updateView();
            
            // Random glitch sound effect on navigation
            if (Math.random() > 0.8) this.audio.playGlitch();
        }
    }

    updateView(instant = false) {
        // Update Gallery Visuals
        this.items.forEach((item, i) => {
            const offset = i - this.currentIndex;
            
            // 3D Card Stack Effect
            // Center item: 0, 0, 1
            // Left item: -100%, -20px z, 0.5 opacity
            // Right item: 100%, -20px z, 0.5 opacity
            
            let x = '0%';
            let scale = 1;
            let opacity = 0;
            let zIndex = 0;
            let rotateY = 0;

            if (offset === 0) {
                x = '0%';
                scale = 1;
                opacity = 1;
                zIndex = 10;
                rotateY = 0;
                item.classList.add('active');
            } else if (offset === -1) {
                x = '-110%'; // Push off screen slightly
                scale = 0.8;
                opacity = 0.3;
                zIndex = 5;
                rotateY = 15;
                item.classList.remove('active');
            } else if (offset === 1) {
                x = '110%';
                scale = 0.8;
                opacity = 0.3;
                zIndex = 5;
                rotateY = -15;
                item.classList.remove('active');
            } else {
                // Far off items
                x = offset > 0 ? '200%' : '-200%';
                opacity = 0;
                item.classList.remove('active');
            }

            gsap.to(item, {
                duration: instant ? 0 : 0.6,
                x: x,
                scale: scale,
                opacity: opacity,
                zIndex: zIndex,
                rotationY: rotateY,
                ease: "power3.out"
            });
        });

        // Update Data Readout
        const currentData = levels[this.currentIndex];
        this.title.setText(currentData.title);
        this.desc.setText(currentData.description);
        this.levelInd.innerText = currentData.levelCode.split('-')[1];
        
        // Update Meta Tags
        this.metaTags.innerHTML = '';
        const tags = [currentData.security, `GLITCH: ${(currentData.glitchFactor * 100).toFixed(0)}%`];
        tags.forEach(t => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.innerText = t;
            if (t === 'DANGEROUS' || t === 'UNSTABLE') span.style.color = '#ff0055';
            this.metaTags.appendChild(span);
        });
    }
    
    triggerARG() {
        this.audio.playGlitch();
        const log = document.getElementById('sys-log');
        log.innerHTML = `> UNAUTHORIZED_ACCESS_DETECTED<br>> TRACING_IP...`;
        log.style.color = '#ff0055';
        
        setTimeout(() => {
            alert("THE THRESHOLD IS UNSTABLE. TURN BACK.");
            log.innerHTML = `> SYSTEM_RESTORED`;
            log.style.color = 'var(--neon-aqua)';
        }, 1000);
    }
}