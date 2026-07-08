class CyberAudioSynth {
  constructor() {
    this.ctx = null;
    this.ambientOsc1 = null;
    this.ambientOsc2 = null;
    this.ambientFilter = null;
    this.ambientGain = null;
    this.lfo = null;
    this.isMuted = true;
    this.isInitialized = false;
  }

  init() {
    if (this.isInitialized) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContextClass();
      this.isInitialized = true;
      console.log('CyberAudioSynth: Initialized audio context.');
    } catch (e) {
      console.warn('Web Audio API not supported in this browser:', e);
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMute(mute) {
    this.init();
    this.resume();
    this.isMuted = mute;
    
    if (this.isMuted) {
      this.stopAmbient();
    } else {
      this.startAmbient();
    }
  }

  startAmbient() {
    if (this.isMuted || !this.isInitialized) return;
    this.stopAmbient();

    try {
      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.ambientGain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 2.0); // Smooth fade-in

      this.ambientFilter = this.ctx.createBiquadFilter();
      this.ambientFilter.type = 'lowpass';
      this.ambientFilter.Q.setValueAtTime(4, this.ctx.currentTime);

      // Low pitched Sawtooth for hum
      this.ambientOsc1 = this.ctx.createOscillator();
      this.ambientOsc1.type = 'sawtooth';
      this.ambientOsc1.frequency.setValueAtTime(55, this.ctx.currentTime); // A1 note
      this.ambientOsc1.detune.setValueAtTime(-5, this.ctx.currentTime);

      // Low pitched Triangle for warmth
      this.ambientOsc2 = this.ctx.createOscillator();
      this.ambientOsc2.type = 'triangle';
      this.ambientOsc2.frequency.setValueAtTime(110, this.ctx.currentTime); // A2 note
      this.ambientOsc2.detune.setValueAtTime(5, this.ctx.currentTime);

      // LFO to modulate filter cutoff (breathing effect)
      this.lfo = this.ctx.createOscillator();
      this.lfo.type = 'sine';
      this.lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // Very slow breath

      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(45, this.ctx.currentTime); // Sweep range

      // Connections
      this.lfo.connect(lfoGain);
      lfoGain.connect(this.ambientFilter.frequency);
      
      this.ambientFilter.frequency.setValueAtTime(140, this.ctx.currentTime);

      this.ambientOsc1.connect(this.ambientFilter);
      this.ambientOsc2.connect(this.ambientFilter);
      
      this.ambientFilter.connect(this.ambientGain);
      this.ambientGain.connect(this.ctx.destination);

      this.ambientOsc1.start();
      this.ambientOsc2.start();
      this.lfo.start();
    } catch (e) {
      console.error('Failed to start ambient hum:', e);
    }
  }

  stopAmbient() {
    try {
      if (this.ambientGain) {
        // Fade out before stopping
        const gain = this.ambientGain;
        const osc1 = this.ambientOsc1;
        const osc2 = this.ambientOsc2;
        const l = this.lfo;

        gain.gain.setValueAtTime(gain.gain.value, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.5);

        setTimeout(() => {
          try {
            osc1.stop();
            osc2.stop();
            l.stop();
          } catch(err){}
        }, 550);
      }
    } catch (e) {}

    this.ambientOsc1 = null;
    this.ambientOsc2 = null;
    this.ambientFilter = null;
    this.ambientGain = null;
    this.lfo = null;
  }

  playClick() {
    if (this.isMuted || !this.isInitialized) return;
    this.resume();

    try {
      // Procedural holographic click sound
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1600, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.04);
      
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.04);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start();
      osc.stop(this.ctx.currentTime + 0.05);
    } catch (e) {}
  }

  playBoot() {
    if (this.isMuted || !this.isInitialized) return;
    this.resume();

    try {
      const now = this.ctx.currentTime;
      
      // 1. Ascending high-tech diagnostic chirps
      for (let i = 0; i < 4; i++) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.type = 'triangle';
        const startFreq = 220 * Math.pow(2, i);
        osc.frequency.setValueAtTime(startFreq, now + i * 0.12);
        osc.frequency.exponentialRampToValueAtTime(startFreq * 1.5, now + i * 0.12 + 0.08);
        
        gain.gain.setValueAtTime(0.0, now + i * 0.12);
        gain.gain.linearRampToValueAtTime(0.05, now + i * 0.12 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 0.1);
        
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        
        osc.start(now + i * 0.12);
        osc.stop(now + i * 0.12 + 0.12);
      }

      // 2. Cinematic sub-bass drop
      const subOsc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      const subFilter = this.ctx.createBiquadFilter();

      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(90, now + 0.5);
      subOsc.frequency.exponentialRampToValueAtTime(35, now + 2.5);

      subFilter.type = 'lowpass';
      subFilter.frequency.setValueAtTime(100, now + 0.5);

      subGain.gain.setValueAtTime(0, now + 0.5);
      subGain.gain.linearRampToValueAtTime(0.3, now + 0.7);
      subGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

      subOsc.connect(subFilter);
      subFilter.connect(subGain);
      subGain.connect(this.ctx.destination);

      subOsc.start(now + 0.5);
      subOsc.stop(now + 3.0);
    } catch (e) {}
  }

  playTransition() {
    if (this.isMuted || !this.isInitialized) return;
    this.resume();

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.6);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(200, now);
      filter.frequency.exponentialRampToValueAtTime(1600, now + 0.6);
      filter.Q.setValueAtTime(5, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.06, now + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(now + 0.7);
    } catch (e) {}
  }
}

const audioSynth = new CyberAudioSynth();
export default audioSynth;
