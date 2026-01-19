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
        
        const response = await fetch('ambient_hum.mp3');
        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
        
        const source = audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.loop = true;
        
        gainNode = audioCtx.createGain();
        gainNode.gain.value = 0;
        
        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 400;
        
        source.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        source.start();
        gainNode.gain.linearRampToValueAtTime(0.6, audioCtx.currentTime + 5);
        
        isAudioInit = true;
    } catch (e) {
        console.warn("Audio init failed", e);
    }
}

// --- UI GENERATION ---
function renderApp() {
    app.innerHTML = `
        <div class="dashboard">
            <header class="top-bar">
                <div class="brand">
                    <img src="sigil.png" alt="Sigil">
                    <span>LIMINAL.ARCHIVE // CLASS_ified</span>
                </div>
                <div class="sys-status">
                    <span>NET: SECURE</span>
                    <span>T-492-X</span>
                </div>
            </header>
            
            <div class="main-grid">
                <!-- VISUAL FEED -->
                <section class="visual-feed">
                    <img id="feed-img" class="feed-img" src="" alt="NO SIGNAL">
                    
                    <div class="rec-indicator">
                        <div class="rec-dot"></div> REC
                    </div>
                    
                    <div class="corner-bracket tl"></div>
                    <div class="corner-bracket tr"></div>
                    <div class="corner-bracket bl"></div>
                    <div class="corner-bracket br"></div>
                </section>

                <!-- DATA TERMINAL -->
                <section class="data-terminal">
                    <div id="level-id">00</div>
                    
                    <div class="terminal-header">
                        <h1 class="level-name" id="level-title">LOADING...</h1>
                        <div class="level-sub" id="level-sub">INITIALIZING</div>
                    </div>

                    <div class="data-content">
                        <div class="stat-row">
                            <span class="stat-label">CLASS</span>
                            <span class="stat-val" id="val-class">-</span>
                        </div>
                        <div class="stat-row">
                            <span class="stat-label">SAFETY</span>
                            <span class="stat-val" id="val-safe">-</span>
                        </div>
                        <div class="stat-row">
                            <span class="stat-label">ENTITIES</span>
                            <span class="stat-val" id="val-ent">-</span>
                        </div>

                        <div class="desc-box" id="level-desc">
                            AWAITING INPUT...
                        </div>
                    </div>

                    <div class="nav-controls">
                        <button class="nav-btn" id="prev-btn">&lt; PREV</button>
                        <button class="nav-btn" id="next-btn">NEXT &gt;</button>
                    </div>
                </section>
            </div>
        </div>
    `;

    // Setup Listeners
    document.getElementById('prev-btn').addEventListener('click', () => { playClick(); changeLevel(-1); });
    document.getElementById('next-btn').addEventListener('click', () => { playClick(); changeLevel(1); });
    
    // Keyboard Support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { playClick(); changeLevel(-1); }
        if (e.key === 'ArrowRight') { playClick(); changeLevel(1); }
    });

    loadLevel(0);
}

function loadLevel(index) {
    if (index < 0) index = levels.length - 1;
    if (index >= levels.length) index = 0;
    currentIndex = index;

    const level = levels[index];
    const theme = level.theme || '#0ff';

    // Update CSS Variables
    document.documentElement.style.setProperty('--theme-color', theme);
    document.documentElement.style.setProperty('--border-color', theme + '60');

    // DOM Elements
    const imgEl = document.getElementById('feed-img');
    const titleEl = document.getElementById('level-title');
    const subEl = document.getElementById('level-sub');
    const descEl = document.getElementById('level-desc');
    const idEl = document.getElementById('level-id');

    // ANIMATION: GLITCH TRANSITION
    // 1. Image Glitch
    gsap.to(imgEl, {
        opacity: 0.2,
        filter: 'grayscale(100%) contrast(2)',
        duration: 0.1,
        yoyo: true,
        repeat: 3,
        onComplete: () => {
            imgEl.src = level.image;
            gsap.to(imgEl, { opacity: 0.9, filter: 'grayscale(0%)', duration: 0.5 });
        }
    });

    // 2. Text Update
    idEl.innerText = String(index).padStart(2, '0');
    titleEl.innerText = level.title;
    subEl.innerText = level.subtitle;
    
    document.getElementById('val-class').innerText = level.class;
    document.getElementById('val-safe').innerText = level.safety;
    document.getElementById('val-ent').innerText = level.entities;

    // Typewriter effect for description
    descEl.innerText = '';
    const descText = glitchText(level.description, 0.05);
    let i = 0;
    
    // Clear any existing interval if we were to store it, but simple recursion works here
    // For simplicity in this structure, we'll just set it. 
    // To be fancy, let's do a simple scramble first
    descEl.innerText = descText;
    
    // Trigger visual glitch on the whole terminal
    gsap.fromTo('.data-terminal', 
        { x: -5, opacity: 0.8 }, 
        { x: 0, opacity: 1, duration: 0.1, clearProps: 'all' }
    );
}

function changeLevel(dir) {
    if (!isAudioInit) initAudio();
    loadLevel(currentIndex + dir);
}

function glitchText(text, factor) {
    if (factor < 0.1) return text;
    const chars = '#@%&?<>[]';
    return text.split('').map(char => {
        return Math.random() < (factor * 0.02) ? chars[Math.floor(Math.random() * chars.length)] : char;
    }).join('');
}

window.addEventListener('load', () => {
    spawnBackground();
    
    let pct = 0;
    const int = setInterval(() => {
        pct += Math.floor(Math.random() * 5) + 3;
        if (pct >= 100) {
            pct = 100;
            clearInterval(int);
            
            loader.innerHTML = `<div class="loader-text">ENTER ARCHIVE</div>`;
            const btn = loader.querySelector('.loader-text');
            
            btn.addEventListener('click', () => {
                initAudio();
                playClick();
                gsap.to(loader, {
                    opacity: 0,
                    duration: 1,
                    pointerEvents: 'none',
                    onComplete: renderApp
                });
            });
        }
        if(loadPct) loadPct.innerText = pct;
    }, 50);
});