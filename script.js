class LiminalSpace {
    constructor() {
        this.currentSection = 'home';
        this.currentImageIndex = 0;
        this.glitchLevel = 1;
        this.blueprintActive = false;
        this.audioEnabled = false;
        
        this.galleryData = this.generateGalleryData();
        this.unlockedSecrets = new Set();
        this.inputBuffer = '';
        
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupGallery();
        this.setupControls();
        this.setupLightbox();
        this.setupCursor();
        this.setupLoreInteractions();
        this.setupKeyboardShortcuts();
        this.setupTerminal();
        this.applyGlitchEffect();
        this.setupTerminalFeed();
        this.setupSecretTriggers();
        
        // Dynamic title text for glitch
        document.querySelectorAll('.line').forEach(line => {
            line.setAttribute('data-text', line.textContent);
        });

        // Check for time-based ARG events
        this.checkTimeEvents();
        setInterval(() => this.checkTimeEvents(), 60000); // Check every minute
    }

    generateGalleryData() {
        const levels = [
            {
                id: 'level-0',
                title: 'LEVEL 0',
                description: 'The endless office maze. Yellow walls, buzzing fluorescents, and the smell of old moist carpet.',
                coords: '34.0522°N, 118.2437°W',
                notes: 'First documented threshold. Entry point for most wanderers. Approximately 600 million square miles of office space.',
                exif: 'Captured: 1991-03-15 | Depth: Unknown | Temperature: 22°C',
                image: 'level_0.png'
            },
            {
                id: 'level-1',
                title: 'LEVEL 1',
                description: 'Concrete maintenance halls with exposed pipes and the distant hum of machinery.',
                coords: '40.7128°N, 74.0060°W',
                notes: 'Industrial limbo. No windows. Time moves differently here.',
                exif: 'Captured: 1994-07-22 | Depth: Sub-basement | Temperature: 18°C',
                image: 'level_1.png'
            },
            {
                id: 'level-2',
                title: 'LEVEL 2',
                description: 'Dark maintenance tunnels with concrete walls and the occasional maintenance door.',
                coords: '51.5074°N, 0.1278°W',
                notes: 'The sound of water dripping echoes endlessly. Maintenance logs found dating back to 1962.',
                exif: 'Captured: 1998-11-03 | Depth: -50m | Temperature: 15°C',
                image: 'level_2.png'
            },
            {
                id: 'level-3',
                title: 'LEVEL 3',
                description: 'Electrical stations with buzzing transformers and warning signs in multiple languages.',
                coords: '35.6762°N, 139.6503°E',
                notes: 'High electromagnetic interference. Compasses spin wildly. Digital devices malfunction.',
                exif: 'Captured: 2001-05-17 | Depth: -75m | Temperature: 28°C',
                image: 'level_3.png'
            },
            {
                id: 'level-4',
                title: 'LEVEL 4',
                description: 'Office space but wrong. Desks face walls. Phones ring but no one answers.',
                coords: '48.8566°N, 2.3522°E',
                notes: 'Corporate purgatory. Coffee cups still warm. Computer screens show ERROR 404.',
                exif: 'Captured: 2003-09-12 | Depth: Floor 73 | Temperature: 21°C',
                image: 'level_4.png'
            },
            {
                id: 'level-5',
                title: 'LEVEL 5',
                description: 'A hotel that goes on forever. The check-in desk is always unmanned.',
                coords: '37.7749°N, 122.4194°W',
                notes: 'Room 237 is always occupied. The elevator only goes down.',
                exif: 'Captured: 2005-12-24 | Depth: Unknown | Temperature: 19°C',
                image: 'level_5.png'
            },
            {
                id: 'level-6',
                title: 'LEVEL 6',
                description: 'Suburban void. Houses with no doors, windows that show only darkness.',
                coords: '41.8781°N, 87.6298°W',
                notes: 'Every mailbox has the same name. Street signs change when not observed.',
                exif: 'Captured: 2007-06-30 | Depth: Surface | Temperature: 16°C',
                image: 'level_6.png'
            },
            {
                id: 'level-7',
                title: 'LEVEL 7',
                description: 'Thalassophobic ocean. The water is perfectly still and impossibly deep.',
                coords: '0.0000°N, 0.0000°E',
                notes: 'No horizon visible. Depth unknown. Something moves beneath the surface.',
                exif: 'Captured: 2009-04-01 | Depth: Unknown | Temperature: 4°C',
                image: 'level_7.png'
            },
            {
                id: 'level-8',
                title: 'LEVEL 8',
                description: 'Cave systems that seem to breathe. The walls pulse with an unknown rhythm.',
                coords: '36.1627°N, 86.7816°W',
                notes: 'Geological surveys impossible. Compass points to magnetic anomaly.',
                exif: 'Captured: 2011-08-15 | Depth: -200m | Temperature: 12°C',
                image: 'level_8.png'
            },
            {
                id: 'level-9',
                title: 'LEVEL 9',
                description: 'Suburban neighborhood but every house is identical, every lawn perfectly maintained.',
                coords: '39.7392°N, 104.9903°W',
                notes: 'No residents ever seen. Newspapers dated tomorrow arrive daily.',
                exif: 'Captured: 2013-10-31 | Depth: Surface | Temperature: 18°C',
                image: 'level_9.png'
            },
            {
                id: 'level-10',
                title: 'LEVEL 10',
                description: 'Wheat field under an eternal sunset. The grain never grows, never dies.',
                coords: '44.2619°N, 72.5806°W',
                notes: 'No wind, but the wheat moves. Footsteps leave no traces.',
                exif: 'Captured: 2015-07-04 | Depth: Surface | Temperature: 24°C',
                image: 'level_10.png'
            },
            {
                id: 'level-11',
                title: 'LEVEL 11',
                description: 'Shopping mall after closing. All the stores are open but empty.',
                coords: '33.4484°N, 112.0740°W',
                notes: 'Muzak plays the same song. Escalators run to nowhere.',
                exif: 'Captured: 2017-02-14 | Depth: Floor 2 | Temperature: 20°C',
                image: 'level_11.png'
            },
            {
                id: 'level-37',
                title: 'LEVEL 37',
                description: 'Poolrooms. Endless swimming pools under humming fluorescent lights.',
                coords: '25.7617°N, 80.1918°W',
                notes: 'Water temperature constant at 26°C. No deep end. No shallow end.',
                exif: 'Captured: 2019-05-27 | Depth: Pool level | Temperature: 26°C',
                image: 'level_37.png'
            },
            {
                id: 'level-188',
                title: 'LEVEL 188',
                description: 'School hallways that echo with the ghosts of bells that never ring.',
                coords: '42.3601°N, 71.0589°W',
                notes: 'Lockers open to infinite darkness. Classroom clocks stopped at 3:33.',
                exif: 'Captured: 2020-09-01 | Depth: Floor 1 | Temperature: 22°C',
                image: 'level_188.png'
            },
            {
                id: 'level-9223372036854775807',
                title: 'LEVEL ∞',
                description: 'The place between places. Where documentation ends and experience begins.',
                coords: '∞.∞∞∞∞°∞, ∞.∞∞∞∞°∞',
                notes: 'Error: Memory overflow. Cannot compute. Do not seek. Do not find.',
                exif: 'Captured: ERROR | Depth: NULL | Temperature: undefined',
                image: 'level_inf.png'
            }
        ];
        
        return levels;
    }

    setupNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section');
        
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetSection = link.getAttribute('href').substring(1);
                this.switchSection(targetSection);
            });
        });

        // Enter button
        const enterButton = document.getElementById('enterButton');
        enterButton.addEventListener('click', () => {
            this.switchSection('gallery');
        });
    }

    switchSection(sectionId) {
        // Update nav active state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[href="#${sectionId}"]`).classList.add('active');

        // Update section visibility
        document.querySelectorAll('section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionId).classList.add('active');

        this.currentSection = sectionId;
    }

    setupGallery() {
        const galleryGrid = document.getElementById('galleryGrid');
        
        this.galleryData.forEach((item, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.dataset.index = index;
            
            const bgUrl = item.image || '';
            galleryItem.innerHTML = `
                <div class="gallery-item-image" style="${bgUrl ? `background-image: url('${bgUrl}'); background-size: cover; background-position: center;` : ''}">
                    <span>${item.title}</span>
                </div>
                <div class="gallery-item-coords">${item.coords}</div>
                <div class="gallery-item-info">
                    <h3 class="gallery-item-title">${item.title}</h3>
                    <p class="gallery-item-description">${item.description}</p>
                </div>
            `;
            
            galleryItem.addEventListener('click', () => {
                this.openLightbox(index);
            });
            
            galleryGrid.appendChild(galleryItem);
        });
    }

    setupLightbox() {
        const lightbox = document.getElementById('lightbox');
        const closeBtn = document.getElementById('lightboxClose');
        const prevBtn = document.getElementById('prevImage');
        const nextBtn = document.getElementById('nextImage');
        const tabButtons = document.querySelectorAll('.tab-button');

        closeBtn.addEventListener('click', () => this.closeLightbox());
        prevBtn.addEventListener('click', () => this.navigateImage(-1));
        nextBtn.addEventListener('click', () => this.navigateImage(1));

        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabName = btn.dataset.tab;
                this.switchTab(tabName);
            });
        });

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                this.closeLightbox();
            }
        });
    }

    openLightbox(index) {
        this.currentImageIndex = index;
        const item = this.galleryData[index];
        const lightbox = document.getElementById('lightbox');
        
        // Update lightbox content
        document.getElementById('lightboxTitle').textContent = item.title;
        document.getElementById('lightboxDescription').textContent = item.description;
        document.getElementById('lightboxCoords').textContent = item.coords;
        document.getElementById('notesTab').textContent = item.notes;
        document.getElementById('exifTab').textContent = item.exif;
        document.getElementById('imageCounter').textContent = `${index + 1} / ${this.galleryData.length}`;
        
        // Show placeholder image
        const lightboxImage = document.getElementById('lightboxImage');
        const imgSrc = item.image || '';
        lightboxImage.src = imgSrc;
        lightboxImage.alt = item.title;
        
        lightbox.classList.add('active');
    }

    closeLightbox() {
        document.getElementById('lightbox').classList.remove('active');
    }

    navigateImage(direction) {
        this.currentImageIndex += direction;
        
        if (this.currentImageIndex >= this.galleryData.length) {
            this.currentImageIndex = 0;
        } else if (this.currentImageIndex < 0) {
            this.currentImageIndex = this.galleryData.length - 1;
        }
        
        this.openLightbox(this.currentImageIndex);
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabName}Tab`).classList.add('active');
    }

    setupControls() {
        const blueprintToggle = document.getElementById('blueprintToggle');
        const glitchSlider = document.getElementById('glitchSlider');
        const audioToggle = document.getElementById('audioToggle');

        blueprintToggle.addEventListener('click', () => {
            this.toggleBlueprint();
        });

        glitchSlider.addEventListener('input', (e) => {
            this.glitchLevel = parseInt(e.target.value);
            this.applyGlitchEffect();
        });

        audioToggle.addEventListener('click', () => {
            this.toggleAudio();
        });
    }

    toggleBlueprint() {
        this.blueprintActive = !this.blueprintActive;
        const overlay = document.getElementById('blueprintOverlay');
        const button = document.getElementById('blueprintToggle');
        
        if (this.blueprintActive) {
            overlay.classList.add('active');
            button.textContent = 'ACTIVE [B]';
        } else {
            overlay.classList.remove('active');
            button.textContent = 'TOGGLE [B]';
        }
    }

    applyGlitchEffect() {
        // Remove existing glitch classes
        document.body.classList.remove('glitch-0', 'glitch-1', 'glitch-2', 'glitch-3');
        // Add current glitch level
        document.body.classList.add(`glitch-${this.glitchLevel}`);
    }

    toggleAudio() {
        this.audioEnabled = !this.audioEnabled;
        const button = document.getElementById('audioToggle');
        button.textContent = this.audioEnabled ? 'ON' : 'OFF';
        
        if (this.audioEnabled) {
            this.playAmbient();
        } else if (this.audioContext) {
            this.audioContext.suspend();
        }
    }

    async playAmbient() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const response = await fetch('asset_name.mp3');
            const arrayBuffer = await response.arrayBuffer();
            this.audioBuffer = await this.audioContext.decodeAudioData(arrayBuffer);
        }
        
        if (this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }

        const source = this.audioContext.createBufferSource();
        source.buffer = this.audioBuffer;
        source.loop = true;
        
        const gainNode = this.audioContext.createGain();
        gainNode.gain.value = 0.3;
        
        source.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        source.start();
    }

    setupLoreInteractions() {
        const loreEntries = document.querySelectorAll('.lore-entry');
        loreEntries.forEach(entry => {
            entry.addEventListener('click', () => {
                entry.classList.toggle('expanded');
                
                // Trigger a terminal message for immersion
                const feed = document.getElementById('terminalFeed');
                const line = document.createElement('div');
                line.className = 'feed-line';
                line.textContent = `> ACCESSING_SECURED_FILE: ${entry.querySelector('h3').textContent.replace(' ', '_')}`;
                feed.appendChild(line);
                if (feed.children.length > 5) feed.removeChild(feed.firstChild);
                
                // Play a subtle click sound if audio is on
                if (this.audioEnabled && this.audioContext) {
                    const osc = this.audioContext.createOscillator();
                    const gain = this.audioContext.createGain();
                    osc.type = 'square';
                    osc.frequency.setValueAtTime(150, this.audioContext.currentTime);
                    osc.frequency.exponentialRampToValueAtTime(40, this.audioContext.currentTime + 0.1);
                    gain.gain.setValueAtTime(0.05, this.audioContext.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
                    osc.connect(gain);
                    gain.connect(this.audioContext.destination);
                    osc.start();
                    osc.stop(this.audioContext.currentTime + 0.1);
                }
            });
        });
    }

    setupCursor() {
        document.addEventListener('mousemove', (e) => {
            document.documentElement.style.setProperty('--cursor-x', e.clientX + 'px');
            document.documentElement.style.setProperty('--cursor-y', e.clientY + 'px');
            
            // Subtle parallax for blueprint
            if (this.blueprintActive) {
                const moveX = (e.clientX - window.innerWidth / 2) / 50;
                const moveY = (e.clientY - window.innerHeight / 2) / 50;
                document.getElementById('blueprintOverlay').style.transform = `translate(${moveX}px, ${moveY}px)`;
            }
        });
    }

    setupSecretTriggers() {
        // Typing "VOID" anywhere triggers a glitch
        document.addEventListener('keydown', (e) => {
            this.inputBuffer += e.key.toUpperCase();
            if (this.inputBuffer.length > 10) this.inputBuffer = this.inputBuffer.substring(1);
            
            if (this.inputBuffer.includes('VOID')) {
                this.inputBuffer = '';
                this.triggerSecretEffect('void');
            }
            if (this.inputBuffer.includes('1991')) {
                this.revealTerminal();
            }
        });

        // Click on the sigil secret
        const sigil = document.querySelector('.sigil');
        sigil.addEventListener('click', () => {
            sigil.style.color = 'var(--danger)';
            this.terminalLog("SYSTEM_COMPROMISED: UNAUTHORIZED_INPUT_DETECTED");
        });
    }

    revealTerminal() {
        const nav = document.getElementById('navTerminal');
        if (nav.style.display === 'none') {
            nav.style.display = 'block';
            this.terminalLog("PATHWAY_OPENED: TERMINAL_LINK_ESTABLISHED");
            this.triggerSecretEffect('flash');
        }
    }

    triggerSecretEffect(type) {
        if (type === 'void') {
            document.body.classList.add('glitch-3');
            setTimeout(() => this.applyGlitchEffect(), 2000);
            this.terminalLog("CRITICAL_ERROR: REALITY_FRACTURE_DETECTED");
        } else if (type === 'flash') {
            const overlay = document.createElement('div');
            overlay.className = 'secret-unlock-overlay';
            overlay.style.display = 'block';
            document.body.appendChild(overlay);
            setTimeout(() => {
                overlay.style.opacity = '0';
                setTimeout(() => overlay.remove(), 500);
            }, 50);
        }
    }

    setupTerminal() {
        const input = document.getElementById('terminalInput');
        const output = document.getElementById('terminalOutput');

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const cmd = input.value.trim().toLowerCase();
                input.value = '';
                this.handleCommand(cmd);
            }
        });
    }

    terminalLog(text, type = 'info') {
        const output = document.getElementById('terminalOutput');
        const line = document.createElement('div');
        line.className = `term-line ${type}`;
        line.textContent = `> ${text}`;
        output.appendChild(line);
        output.scrollTop = output.scrollHeight;

        // Also add to the small HUD feed
        const feed = document.getElementById('terminalFeed');
        const feedLine = document.createElement('div');
        feedLine.className = 'feed-line';
        feedLine.textContent = `> ${text.substring(0, 25)}`;
        feed.appendChild(feedLine);
        if (feed.children.length > 5) feed.removeChild(feed.firstChild);
    }

    handleCommand(cmd) {
        this.terminalLog(cmd, 'success');
        
        switch(cmd) {
            case 'help':
                this.terminalLog("AVAILABLE: HELP, STATUS, SCAN, DECRYPT [KEY], CLEAR");
                break;
            case 'status':
                this.terminalLog("SYSTEM: UNSTABLE | CORE: OVERHEATING | LAYERS: 15 DETECTED");
                break;
            case 'scan':
                this.terminalLog("SCANNING FOR HIDDEN FREQUENCIES...");
                setTimeout(() => {
                    this.terminalLog("FREQUENCY_MATCH: 440Hz [FOUND_IN_ARCHIVE_FOOTER]", 'success');
                }, 1500);
                break;
            case 'decrypt':
                this.terminalLog("ERROR: MISSING_PARAMETER [KEY]");
                break;
            case 'decrypt room 237':
                this.terminalLog("DECRYPTING...", 'info');
                setTimeout(() => {
                    this.terminalLog("DECRYPTION_SUCCESS: 'THERE_IS_NO_EXIT'", 'success');
                }, 2000);
                break;
            case 'clear':
                document.getElementById('terminalOutput').innerHTML = '';
                break;
            case '1991':
                this.terminalLog("YEAR_VALIDATED. ACCESS_GRANTED_TO_SECTOR_00.", 'success');
                this.unlockedSecrets.add('sector_00');
                this.addSecretLevel();
                break;
            default:
                this.terminalLog(`UNKNOWN_COMMAND: ${cmd}`, 'error');
        }
    }

    addSecretLevel() {
        if (this.galleryData.find(l => l.id === 'level-secret')) return;

        const secretLevel = {
            id: 'level-secret',
            title: 'SECTOR 00',
            description: 'The root of the architecture. A fracture where code becomes physical.',
            coords: '00.0000°N, 00.0000°E',
            notes: 'Do not stay here long. The refresh rate is failing.',
            exif: 'Captured: NULL | Depth: ROOT | Temperature: 0°K',
            image: 'level_secret.png'
        };

        this.galleryData.push(secretLevel);
        const galleryGrid = document.getElementById('galleryGrid');
        galleryGrid.innerHTML = '';
        this.setupGallery(); // Re-render gallery
        
        // Play sound
        this.playSecretSound();
    }

    async playSecretSound() {
        if (!this.audioContext) {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.audioContext.state === 'suspended') this.audioContext.resume();

        try {
            const response = await fetch('static_noise.mp3');
            const arrayBuffer = await response.arrayBuffer();
            const buffer = await this.audioContext.decodeAudioData(arrayBuffer);
            const source = this.audioContext.createBufferSource();
            source.buffer = buffer;
            source.connect(this.audioContext.destination);
            source.start();
        } catch (e) {
            console.error("Audio failed", e);
        }
    }

    setupTerminalFeed() {
        const feed = document.getElementById('terminalFeed');
        const logs = [
            "SCANNING_SECTOR_07...",
            "RECURSION_LEVEL: CRITICAL",
            "NON_EUCLIDEAN_DETECTED",
            "THRESHOLD_UNSTABLE",
            "COORDINATES_MISMATCH",
            "ECHO_DETECTED_IN_HALL_04"
        ];

        setInterval(() => {
            if (Math.random() > 0.7) {
                const line = document.createElement('div');
                line.className = 'feed-line';
                line.textContent = `> ${logs[Math.floor(Math.random() * logs.length)]}`;
                feed.appendChild(line);
                if (feed.children.length > 5) feed.removeChild(feed.firstChild);
            }
        }, 3000);
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Blueprint toggle (B key)
            if (e.key.toLowerCase() === 'b' && !e.shiftKey) {
                e.preventDefault();
                this.toggleBlueprint();
            }
            
            // Survey mode (Shift + B)
            if (e.key.toLowerCase() === 'b' && e.shiftKey) {
                e.preventDefault();
                // Intensified blueprint mode
                this.blueprintActive = true;
                document.getElementById('blueprintOverlay').style.opacity = '1';
                document.getElementById('blueprintOverlay').style.filter = 'brightness(1.5)';
            }
            
            // Gallery navigation
            if (document.getElementById('lightbox').classList.contains('active')) {
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    this.navigateImage(-1);
                } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    this.navigateImage(1);
                }
            }
        });

        document.addEventListener('keyup', (e) => {
            // Reset survey mode
            if (e.key.toLowerCase() === 'b' && e.shiftKey) {
                document.getElementById('blueprintOverlay').style.filter = 'none';
            }
        });
    }

    checkTimeEvents() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        
        // ARG event at 03:13
        if (hours === 3 && minutes === 13) {
            this.triggerWhisperEvent();
        }
    }

    triggerWhisperEvent() {
        // Create subtle visual disturbance
        const whisper = document.createElement('div');
        whisper.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            color: ${getComputedStyle(document.documentElement).getPropertyValue('--danger')};
            font-family: 'Orbitron', monospace;
            font-size: 0.8rem;
            opacity: 0;
            pointer-events: none;
            z-index: 10000;
            animation: whisper-fade 3s ease-in-out;
        `;
        whisper.textContent = 'THE COORDINATES ARE SHIFTING';
        
        document.body.appendChild(whisper);
        
        // Remove after animation
        setTimeout(() => {
            document.body.removeChild(whisper);
        }, 3000);
        
        // Add whisper animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes whisper-fade {
                0%, 100% { opacity: 0; }
                50% { opacity: 0.7; }
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LiminalSpace();
});