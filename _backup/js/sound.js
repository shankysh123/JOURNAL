// Web Audio API Synthesizer for Life OS Supreme
const SoundManager = {
  ctx: null,
  enabled: false,
  ambientOsc: null,
  ambientGain: null,

  init() {
    if (this.ctx) return;
    try {
      // Create audio context
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.enabled = true;
      this.showHudIndicator("AUDIO SYSTEM ONLINE");
      
      // Start ambient hum if requested
      this.startAmbientHum();
    } catch (e) {
      console.warn("Web Audio API not supported", e);
    }
  },

  toggle() {
    if (!this.ctx) {
      this.init();
      return this.enabled;
    }
    
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
      this.enabled = true;
      this.startAmbientHum();
      this.showHudIndicator("AUDIO SYSTEM REACTIVATED");
    } else {
      this.enabled = false;
      this.stopAmbientHum();
      this.showHudIndicator("AUDIO SYSTEM OFFLINE");
    }
    return this.enabled;
  },

  showHudIndicator(text) {
    const ind = document.getElementById("sound-hud-indicator");
    if (ind) {
      ind.innerHTML = `<i class="fas ${this.enabled ? 'fa-volume-up' : 'fa-volume-mute'}"></i> SYSTEM: ${text}`;
      ind.classList.add("active");
      setTimeout(() => ind.classList.remove("active"), 2000);
    }
  },

  playClick() {
    if (!this.enabled || !this.ctx) return;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.08);
    
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  },

  playTacticalClick() {
    if (!this.enabled || !this.ctx) return;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1500, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.04);
    
    gain.gain.setValueAtTime(0.03, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.04);
  },

  playAuthSuccess() {
    if (!this.enabled || !this.ctx) return;

    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C4, E4, G4, C5, E5, G5, C6
    const now = this.ctx.currentTime;
    
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      
      gain.gain.setValueAtTime(0, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.3);
    });
  },

  playAlert() {
    if (!this.enabled || !this.ctx) return;
    
    const now = this.ctx.currentTime;
    
    // Warning sequence (2 short double-beeps)
    [0, 0.15].forEach(delay => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(880, now + delay);
      
      gain.gain.setValueAtTime(0.06, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.1);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + delay);
      osc.stop(now + delay + 0.12);
    });
  },

  playLevelUp() {
    if (!this.enabled || !this.ctx) return;
    
    const now = this.ctx.currentTime;
    // Cyberpunk Level-up arpeggio
    const arpeggio = [261.63, 392.00, 523.25, 587.33, 783.99, 1046.50, 1318.51]; // C4, G4, C5, D5, G5, C6, E6
    
    arpeggio.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now + idx * 0.06);
      
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2000, now + idx * 0.06);
      filter.frequency.exponentialRampToValueAtTime(500, now + idx * 0.06 + 0.3);
      
      gain.gain.setValueAtTime(0, now + idx * 0.06);
      gain.gain.linearRampToValueAtTime(0.06, now + idx * 0.06 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.45);
      
      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + idx * 0.06);
      osc2.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.5);
      osc2.stop(now + idx * 0.06 + 0.5);
    });
  },

  startAmbientHum() {
    if (!this.enabled || !this.ctx) return;
    if (this.ambientOsc) return;

    try {
      this.ambientOsc = this.ctx.createOscillator();
      this.ambientOsc.type = 'sine';
      this.ambientOsc.frequency.setValueAtTime(55, this.ctx.currentTime); // A1 hum (55Hz)

      // Add a minor second harmonic for subtle robotic texture
      const harmonic = this.ctx.createOscillator();
      harmonic.type = 'sine';
      harmonic.frequency.setValueAtTime(110, this.ctx.currentTime);

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.setValueAtTime(0.015, this.ctx.currentTime); // extremely quiet background hum

      this.ambientOsc.connect(this.ambientGain);
      harmonic.connect(this.ambientGain);
      this.ambientGain.connect(this.ctx.destination);

      this.ambientOsc.start();
      harmonic.start();
      
      // Keep reference to harmonic so we can stop it together
      this.ambientOsc.secondary = harmonic;
    } catch (e) {
      console.warn("Unable to launch ambient reactor hum", e);
    }
  },

  stopAmbientHum() {
    if (this.ambientOsc) {
      try {
        this.ambientOsc.stop();
        if (this.ambientOsc.secondary) {
          this.ambientOsc.secondary.stop();
        }
      } catch (e) {}
      this.ambientOsc = null;
      this.ambientGain = null;
    }
  }
};

window.SoundManager = SoundManager;
