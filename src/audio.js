export class AudioSystem {
    constructor() {
        this.ctx = null;
        this.droneNode = null;
        this.gainNode = null;
        this.initialized = false;
    }

    async init() {
        if (this.initialized) return;
        
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext();
        
        // Load assets
        this.ambienceBuffer = await this.loadBuffer('ambience_drone.mp3');
        this.clickBuffer = await this.loadBuffer('ui_click.mp3');

        // Setup Main Drone Loop
        this.playAmbience();
        
        this.initialized = true;
    }

    async loadBuffer(url) {
        const response = await fetch(url);
        const arrayBuffer = await response.arrayBuffer();
        return await this.ctx.decodeAudioData(arrayBuffer);
    }

    playAmbience() {
        if (!this.ambienceBuffer) return;
        
        const source = this.ctx.createBufferSource();
        source.buffer = this.ambienceBuffer;
        source.loop = true;
        
        const gain = this.ctx.createGain();
        gain.gain.value = 0.6;
        
        // Lowpass filter for underwater/muffled feel
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 800;

        source.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        
        source.start(0);
    }

    playClick() {
        if (!this.clickBuffer || !this.ctx) return;
        
        const source = this.ctx.createBufferSource();
        source.buffer = this.clickBuffer;
        
        const gain = this.ctx.createGain();
        gain.gain.value = 0.4; // subtle
        
        source.connect(gain);
        gain.connect(this.ctx.destination);
        
        source.start(0);
    }
}