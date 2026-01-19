import { BackgroundScene } from './scene.js';
import { levels } from './data.js';
import { AudioSystem } from './audio.js';

class App {
    constructor() {
        this.currentIndex = 0;
        this.container = document.getElementById('gallery-container');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.indexDisplay = document.getElementById('current-index');
        this.audioModal = document.getElementById('audio-modal');
        this.startBtn = document.getElementById('start-btn');
        
        this.audio = new AudioSystem();
        
        this.init();
    }

    init() {
        // Initialize 3D Background
        const canvas = document.getElementById('bg-canvas');
        this.scene = new BackgroundScene(canvas);

        // UI Listeners
        this.prevBtn.addEventListener('click', () => this.navigate(-1));
        this.nextBtn.addEventListener('click', () => this.navigate(1));
        
        // Touch Swipe Support
        let touchStartX = 0;
        let touchEndX = 0;
        
        this.container.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        }, {passive: true});
        
        this.container.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        }, {passive: true});

        // Audio Start
        this.startBtn.addEventListener('click', async () => {
            await this.audio.init();
            this.audioModal.classList.add('hidden');
            document.getElementById('app').style.opacity = 1;
            this.render();
        });
        
        // Time Code Updater
        setInterval(() => {
            const now = new Date();
            const timeStr = now.toISOString().split('T')[1].split('.')[0];
            document.querySelector('.time-code').textContent = timeStr;
        }, 1000);
    }

    handleSwipe(start, end) {
        if (start - end > 50) this.navigate(1); // Swipe Left -> Next
        if (end - start > 50) this.navigate(-1); // Swipe Right -> Prev
    }

    navigate(dir) {
        const nextIndex = this.currentIndex + dir;
        
        if (nextIndex >= 0 && nextIndex < levels.length) {
            this.audio.playClick();
            
            // Animate current card out
            const currentCard = document.querySelector('.card.active');
            if (currentCard) {
                if (dir > 0) {
                    currentCard.classList.add('hidden-left');
                    currentCard.classList.remove('active');
                } else {
                    currentCard.classList.add('hidden-right');
                    currentCard.classList.remove('active');
                }
            }
            
            this.currentIndex = nextIndex;
            this.updateCounter();
            this.render();
        }
    }
    
    updateCounter() {
        const display = (this.currentIndex + 1).toString().padStart(2, '0');
        this.indexDisplay.textContent = display;
        
        // Trigger glitch on counter
        this.indexDisplay.classList.add('glitch-text');
        setTimeout(() => this.indexDisplay.classList.remove('glitch-text'), 300);
    }

    render() {
        // We only render the current, previous, and next cards to the DOM to save memory
        // But for visual transition, we mainly manipulate the .active class
        
        // Clear container but keep structure? No, let's just append/remove.
        // Actually, a stack is better. Let's maintain the DOM elements.
        
        // If container is empty (first load), build initial stack
        if (this.container.querySelector('.loading-state')) {
            this.container.innerHTML = '';
            // Create all cards but hide them
            levels.forEach((level, index) => {
                const card = this.createCard(level);
                if (index === 0) card.classList.add('active');
                else card.classList.add('hidden-right'); // All start to the right
                this.container.appendChild(card);
            });
            return;
        }

        // State update logic is handled in navigate() via classes, 
        // ensuring the card exists in DOM.
        
        const cards = Array.from(this.container.children);
        
        cards.forEach((card, index) => {
            // Reset state
            card.classList.remove('active', 'hidden-left', 'hidden-right');
            
            if (index === this.currentIndex) {
                card.classList.add('active');
            } else if (index < this.currentIndex) {
                card.classList.add('hidden-left');
            } else {
                card.classList.add('hidden-right');
            }
        });
    }

    createCard(data) {
        const el = document.createElement('div');
        el.className = 'card';
        
        // Add random ARG trigger event
        const isTrigger = Math.random() > 0.8;
        const triggerClass = isTrigger ? 'arg-trigger' : '';
        
        el.innerHTML = `
            <img src="${data.image}" class="card-image" alt="Evidence">
            <div class="card-content">
                <h2 class="level-title ${triggerClass}">${data.title}</h2>
                <p class="level-desc">${data.description}</p>
            </div>
        `;
        
        if (isTrigger) {
            const title = el.querySelector('.level-title');
            title.style.cursor = 'pointer';
            title.addEventListener('click', (e) => {
                e.stopPropagation();
                this.triggerMicroEvent(title);
            });
        }
        
        return el;
    }
    
    triggerMicroEvent(element) {
        this.audio.playClick();
        const originalText = element.textContent;
        const messages = ["RUN", "IT SEES YOU", "WAKE UP", "NULL REFERENCE"];
        const msg = messages[Math.floor(Math.random() * messages.length)];
        
        element.textContent = msg;
        element.style.color = 'red';
        
        // Screen shake
        document.body.style.transform = `translate(${Math.random()*10 - 5}px, ${Math.random()*10 - 5}px)`;
        
        setTimeout(() => {
            element.textContent = originalText;
            element.style.color = '';
            document.body.style.transform = 'none';
        }, 1000);
    }
}

// Start
window.addEventListener('DOMContentLoaded', () => {
    new App();
});