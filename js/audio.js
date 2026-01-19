export class AudioSystem {
    constructor() {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.masterGain = this.ctx.createGain();
        this.masterGain.connect(this.ctx.destination);
        this.masterGain.gain.value = 0.5;
        this.enabled = false;
        
        // Load buffers
        this.buffers = {};
        this.loadSound('hum', 'ambient_hum.mp3');
        this.loadSound('click', 'ui_click.mp3');
        this.loadSound('glitch', 'glitch_burst.mp3');
    }

    async loadSound(name, url) {
        try {
            const response = await fetch(url);
            const arrayBuffer = await response.arrayBuffer();
            this.buffers[name] = await this.ctx.decodeAudioData(arrayBuffer);
        } catch (e) {
            console.warn("Audio load failed", e);
        }
    }

    async enable() {
        if (this.enabled) return;
        await this.ctx.resume();
        this.enabled = true;
        this.playHum();
    }

    playHum() {
        if (!this.buffers.hum) return;
        const source = this.ctx.createBufferSource();
        source.buffer = this.buffers.hum;
        source.loop = true;
        const gain = this.ctx.createGain();
        gain.gain.value = 0.3;
        source.connect(gain);
        gain.connect(this.masterGain);
        source.start(0);
    }

    playClick() {
        if (!this.enabled || !this.buffers.click) return;
        const source = this.ctx.createBufferSource();
        source.buffer = this.buffers.click;
        // Randomize pitch slightly for realism
        source.playbackRate.value = 0.9 + Math.random() * 0.2;
        source.connect(this.masterGain);
        source.start(0);
    }

    playGlitch() {
        if (!this.enabled || !this.buffers.glitch) return;
        const source = this.ctx.createBufferSource();
        source.buffer = this.buffers.glitch;
        const gain = this.ctx.createGain();
        gain.gain.value = 0.4;
        source.connect(gain);
        gain.connect(this.masterGain);
        source.start(0);
    }
}