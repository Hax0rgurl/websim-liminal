export class AudioSystem {
    constructor() {
        this.ctx = null;
        this.humNode = null;
        this.gainNode = null;
        this.initialized = false;
        
        this.assets = {
            hum: 'ambient_hum.mp3',
            click: 'ui_click.mp3'
        };
        
        this.buffers = {};
    }

    async init() {
        if (this.initialized) return;
        
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.gainNode = this.ctx.createGain();
        this.gainNode.connect(this.ctx.destination);
        
        // Load buffers
        await this.loadSound('hum', this.assets.hum);
        await this.loadSound('click', this.assets.click);
        
        this.initialized = true;
        this.startHum();
    }
    
    async loadSound(key, url) {
        try {
            const response = await fetch(url);
            const arrayBuffer = await response.arrayBuffer();
            const audioBuffer = await this.ctx.decodeAudioData(arrayBuffer);
            this.buffers[key] = audioBuffer;
        } catch (e) {
            console.error('Audio load error:', e);
        }
    }

    startHum() {
        if (!this.buffers.hum) return;
        
        this.humNode = this.ctx.createBufferSource();
        this.humNode.buffer = this.buffers.hum;
        this.humNode.loop = true;
        
        const humGain = this.ctx.createGain();
        humGain.gain.value = 0.3; // Low volume
        
        this.humNode.connect(humGain);
        humGain.connect(this.gainNode);
        
        this.humNode.start(0);
        
        // Add a lowpass filter for muffling effect
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 400;
        humGain.disconnect();
        humGain.connect(filter);
        filter.connect(this.gainNode);
    }

    playClick() {
        if (!this.initialized || !this.buffers.click) return;
        
        const source = this.ctx.createBufferSource();
        source.buffer = this.buffers.click;
        
        const clickGain = this.ctx.createGain();
        clickGain.gain.value = 0.5;
        
        source.connect(clickGain);
        clickGain.connect(this.gainNode);
        
        // Randomized pitch for glitch effect
        source.playbackRate.value = 0.8 + Math.random() * 0.4;
        
        source.start(0);
    }
}