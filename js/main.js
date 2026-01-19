import { spawnBackground } from './background.js';
import { levels } from './levels.js';
import { gsap } from 'gsap';

// --- STATE ---
let currentIndex = 0;
let isAudioInit = false;
let audioCtx;
let gainNode;

// --- DOM ELEMENTS ---
const app = document.getElementById('app');
const loader = document.getElementById('loader');
const loadPct = document.getElementById('load-pct');
const clickSfx = document.getElementById('sfx-click');
const hoverSfx = document.getElementById('sfx-hover');

function playClick() {
    if (clickSfx) {
        clickSfx.currentTime = 0;
        clickSfx.volume = 0.5;
        clickSfx.play().catch(() => {});
    }
}

function playHover() {
    if (hoverSfx) {
        hoverSfx.currentTime = 0;
        hoverSfx.volume = 0.2;
        hoverSfx.play().catch(() => {});
    }
}

// --- AUDIO SYSTEM ---
async function initAudio() {
    if (isAudioInit) return;
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();
        
        // Load the drone sample
        const response = await fetch('ambient_hum.mp3');
        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
        
        const source = audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.loop = true;
        
        gainNode = audioCtx.createGain();
        gainNode.gain.value = 0; // Start silent, fade in
        
        // Filter for muffling effect
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 400; // Muffled concrete sound
        
        source.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        source.start();
        
        // Fade in
        gainNode.gain.linearRampToValueAtTime(0.6, audioCtx.currentTime + 5);
        
        isAudioInit = true;
    } catch (e) {
        console.warn("Audio init failed", e);
    }
}

// --- UI GENERATION ---
function renderApp() {
    app.innerHTML = `
        <div class="container">
            <header>
                <div class="brand">
                    <img src="sigil.png" alt="Sigil" class="logo-img">
                    <div class="brand-text">LIMINALSPACE<span style="opacity:0.5">.CLICK</span></div>
                </div>
                <div class="status-badge">CONN: ENCRYPTED</div>
            </header>
            
            <div class="viewer" id="viewer">
                <!-- Level Card Inserted Here -->
            </div>

            <div class="controls">
                <button class="nav-btn" id="prev-btn" aria-label="Previous Level">&lt; PREV</button>
                <div class="level-indicator">
                    <span style="font-size: 0.7rem; opacity: 0.5; display: block; margin-bottom: 2px;">FILE ID</span>
                    <span id="idx-disp" style="font-size: 1.2rem; color: white;">00</span> <span style="font-size: 0.8rem; opacity: 0.5;">/ 08</span>
                </div>
                <button class="nav-btn" id="next-btn" aria-label="Next Level">NEXT &gt;</button>
            </div>
        </div>
    `;

    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    prevBtn.addEventListener('click', () => { playClick(); changeLevel(-1); });
    nextBtn.addEventListener('click', () => { playClick(); changeLevel(1); });
    
    prevBtn.addEventListener('mouseenter', playHover);
    nextBtn.addEventListener('mouseenter', playHover);

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { playClick(); changeLevel(-1); }
        if (e.key === 'ArrowRight') { playClick(); changeLevel(1); }
    });
    
    // Initial Level Load
    loadLevel(0);
    
    // Add 3D Tilt Effect
    const viewer = document.getElementById('viewer');
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        const card = viewer.querySelector('.level-card');
        if(card) {
            gsap.to(card, {
                rotationY: x,
                rotationX: -y,
                duration: 0.5,
                ease: 'power2.out'
            });
        }
    });
}

function loadLevel(index) {
    if (index < 0) index = levels.length - 1;
    if (index >= levels.length) index = 0;
    
    currentIndex = index;
    
    const viewer = document.getElementById('viewer');
    const level = levels[index];
    
    document.getElementById('idx-disp').innerText = String(index).padStart(2, '0');

    // Update theme based on level danger
    const themeColor = level.theme || '#0ff';
    document.documentElement.style.setProperty('--neon-aqua', themeColor);

    // Create new card off-screen or faded
    const cardHTML = `
        <div class="level-card" id="card-${index}" style="border-color: ${themeColor}; box-shadow: 0 0 20px ${themeColor}20;">
            <div class="card-image-container">
                <img src="${level.image}" alt="${level.title}" class="level-img">
                <div class="scan-line"></div>
                <div class="glitch-overlay"></div>
            </div>
            <div class="card-content">
                <div class="level-header">
                    <h2 class="level-title glitch-text" data-text="${level.title}" style="text-shadow: 2px 2px 0 #000;">${level.title}</h2>
                    <span class="level-class" style="color: ${themeColor}; border: 1px solid ${themeColor}; padding: 2px 6px; font-size: 0.8rem;">${level.class}</span>
                </div>
                <div style="font-size: 0.9rem; margin-bottom: 0.8rem; color: ${themeColor}; letter-spacing: 1px; font-weight: bold; text-transform: uppercase;">// ${level.subtitle}</div>
                <div class="level-desc" style="border-left-color: ${themeColor};">${glitchText(level.description, level.glitchFactor)}</div>
                
                <div class="data-grid" style="border-top-color: ${themeColor}40;">
                    <div class="data-item">
                        <span>SAFETY</span>
                        <b style="color: #fff;">${level.safety}</b>
                    </div>
                    <div class="data-item">
                        <span>ENTITIES</span>
                        <b style="color: #fff;">${level.entities}</b>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Transition Logic
    const oldCard = viewer.querySelector('.level-card');
    
    if (oldCard) {
        gsap.to(oldCard, {
            opacity: 0,
            x: -50,
            rotationY: -10,
            duration: 0.3,
            onComplete: () => {
                oldCard.remove();
                insertNewCard(cardHTML);
            }
        });
    } else {
        insertNewCard(cardHTML);
    }
}

function insertNewCard(html) {
    const viewer = document.getElementById('viewer');
    viewer.innerHTML = html;
    
    const newCard = viewer.querySelector('.level-card');
    gsap.fromTo(newCard, 
        { opacity: 0, x: 50, rotationY: 10 },
        { opacity: 1, x: 0, rotationY: 0, duration: 0.4, ease: "power2.out" }
    );
    
    startGlitchEffect(newCard);
}

function changeLevel(dir) {
    if (!isAudioInit) initAudio(); // Ensure audio starts on interaction
    loadLevel(currentIndex + dir);
}

// --- GLITCH UTILS ---
function glitchText(text, factor) {
    if (factor < 0.2) return text;
    const chars = '#@%$&?!<>[]{}';
    return text.split('').map(char => {
        if (Math.random() < (factor * 0.05)) {
            return chars[Math.floor(Math.random() * chars.length)];
        }
        return char;
    }).join('');
}

function startGlitchEffect(cardElement) {
    const overlay = cardElement.querySelector('.glitch-overlay');
    const img = cardElement.querySelector('.level-img');
    const title = cardElement.querySelector('.level-title');

    // Random timing glitches
    const triggerGlitch = () => {
        if (!document.contains(cardElement)) return; // Stop if removed

        // Visual Glitch
        gsap.to(overlay, {
            opacity: Math.random() * 0.5,
            duration: 0.05,
            yoyo: true,
            repeat: 3,
            onComplete: () => {
                overlay.style.opacity = 0;
            }
        });

        // Image Shift
        gsap.to(img, {
            x: (Math.random() - 0.5) * 10,
            scale: 1.05,
            filter: 'hue-rotate(90deg) contrast(2)',
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            onComplete: () => {
                gsap.set(img, { x: 0, scale: 1, filter: 'sepia(0.2) contrast(1.1) brightness(0.9)' });
            }
        });

        // Text Scramble momentarily
        if (Math.random() > 0.7 && title) {
            const originalText = title.getAttribute('data-text');
            title.innerText = glitchText(originalText, 0.8);
            setTimeout(() => {
                title.innerText = originalText;
            }, 150);
        }

        // ARG Easter Egg
        if (Math.random() > 0.98) {
            console.log("%c SYSTEM BREACH DETECTED: KEY_492_ALPHA", "color: red; background: black; font-size: 20px");
        }

        setTimeout(triggerGlitch, Math.random() * 3000 + 1000);
    };

    setTimeout(triggerGlitch, 2000);
}


// --- INITIALIZATION FLOW ---
window.addEventListener('load', () => {
    spawnBackground();
    
    // Simulating loading
    let pct = 0;
    const int = setInterval(() => {
        pct += Math.floor(Math.random() * 5) + 1;
        if (pct > 100) pct = 100;
        loadPct.innerText = pct;
        
        if (pct === 100) {
            clearInterval(int);
            // Change text to prompt user interaction for audio policy
            loader.innerHTML = `
                <div class="loader-text" style="cursor: pointer; border: 1px solid var(--neon-aqua); padding: 20px;">INITIALIZE SYSTEM</div>
                <div style="margin-top: 20px; font-size: 0.8rem; opacity: 0.7;">ASSETS LOADED // WAITING FOR INPUT</div>
            `;
            
            const startBtn = loader.querySelector('.loader-text');
            startBtn.addEventListener('click', () => {
                initAudio();
                playClick();
                
                // dramatic entry
                gsap.to(loader, {
                    backgroundColor: '#fff',
                    duration: 0.1,
                    yoyo: true,
                    repeat: 1,
                    onComplete: () => {
                        gsap.to(loader, {
                            opacity: 0,
                            duration: 1.5,
                            pointerEvents: 'none',
                            onComplete: renderApp
                        });
                    }
                });
            });
        }
    }, 30);
});