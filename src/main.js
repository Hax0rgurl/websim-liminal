import { BackgroundSystem } from './bg.js';
import { levels } from './data.js';
import { AudioSystem } from './audio.js';

class App {
    constructor() {
        this.bg = new BackgroundSystem(document.getElementById('bg-canvas'));
        this.audio = new AudioSystem();
        this.track = document.getElementById('gallery-track');
        this.modal = document.getElementById('level-modal');
        
        this.init();
    }

    init() {
        this.renderGallery();
        this.setupInteractions();
        this.glitchLogo();
        this.updateCoords();
    }

    renderGallery() {
        levels.forEach((level, index) => {
            const card = document.createElement('div');
            card.className = 'level-card';
            card.style.animationDelay = `${index * 0.05}s`; // Staggered entry
            
            card.innerHTML = `
                <img src="${level.image}" class="card-thumb" loading="lazy">
                <div class="card-info">
                    <div class="card-title">${level.title}</div>
                    <div class="card-sub">${level.subtitle}</div>
                </div>
            `;
            
            card.addEventListener('click', () => this.openLevel(level));
            this.track.appendChild(card);
        });
    }

    setupInteractions() {
        // Modal Close
        document.querySelector('.close-btn').addEventListener('click', () => {
            this.modal.classList.add('hidden');
            this.audio.playClick();
        });

        // Audio Toggle
        document.getElementById('audio-toggle').addEventListener('click', (e) => {
            this.audio.init();
            e.target.innerText = "AUDIO: ONLINE";
            e.target.style.color = "var(--neon-aqua)";
            this.audio.playClick();
        });

        // ARG Trigger
        const argTrigger = document.getElementById('arg-element');
        argTrigger.addEventListener('click', () => {
            console.log("%c SYSTEM BREACH DETECTED. ", "background: #f00; color: #fff; font-size: 20px");
            console.log("Payload: You have found the eye. But it has also found you.");
            // Slight visual corruption effect could go here
            document.body.style.filter = "invert(1)";
            setTimeout(() => document.body.style.filter = "none", 100);
        });
    }

    openLevel(level) {
        this.audio.playClick();
        
        document.getElementById('modal-img').src = level.image;
        document.getElementById('modal-title').innerText = level.title;
        document.getElementById('modal-class').innerText = level.class;
        document.getElementById('modal-safety').innerText = level.safety;
        
        // Typewriter effect for description
        const descEl = document.getElementById('modal-desc');
        descEl.innerText = "";
        this.typewriter(descEl, level.description);

        this.modal.classList.remove('hidden');
    }

    typewriter(element, text, index = 0) {
        if (index < text.length) {
            element.innerHTML += text.charAt(index);
            // Random typing speed variation
            setTimeout(() => this.typewriter(element, text, index + 1), Math.random() * 30 + 10);
        }
    }

    glitchLogo() {
        const title = document.querySelector('.glitch-text');
        const originalText = title.getAttribute('data-text');
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890@#$%^&*";
        
        title.addEventListener('mouseover', () => {
            let iterations = 0;
            const interval = setInterval(() => {
                title.innerText = title.innerText.split("")
                    .map((letter, index) => {
                        if(index < iterations) return originalText[index];
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("");
                
                if(iterations >= originalText.length) clearInterval(interval);
                iterations += 1/3;
            }, 30);
            this.audio.playClick();
        });
    }

    updateCoords() {
        const coordDisplay = document.getElementById('coord-display');
        setInterval(() => {
            const x = Math.floor(Math.random() * 99);
            const y = Math.floor(Math.random() * 99);
            coordDisplay.innerText = `X:${x} Y:${y}`;
        }, 1000);
    }
}

// Start
new App();