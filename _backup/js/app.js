// Main Application Controller for Life OS Supreme
document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Core Systems
  Database.init();
  UI.renderPanel('dashboard');

  // Start Boot Sequence
  AppController.startBootSequence();
});

const AppController = {
  bootLogs: [
    "LOADING CORE LIFE OS KERNEL FILES...",
    "ESTABLISHING BIOMETRIC GRID INTERFACES... SECURED",
    "INITIALIZING WEBAUDIO CORE MATRIX... READY",
    "DECRYPTING LOCAL DATA STORAGE VECTORS... COMPLETE",
    "POPULATING SECTOR TRACKERS & MACRO SCHEDULES... OK",
    "SYNCHRONIZING ANTI-GRAVITY PROPULSION GRAPHICS... ONLINE",
    "CALCULATING GLOBAL LIFE MASTERY COEFFICIENTS... STABLE",
    "SYSTEM SECURE. COMMAND LOCK GATES INITIALIZED."
  ],

  startBootSequence() {
    const term = document.getElementById("boot-terminal");
    const bar = document.getElementById("boot-progress");
    const btn = document.getElementById("boot-btn");
    
    if (!term || !bar) return;

    let logIndex = 0;
    let progress = 0;

    const interval = setInterval(() => {
      // Add progress
      progress += Math.random() * 8 + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        // Show start button
        btn.style.display = "inline-block";
        term.innerHTML += `<br><span class="text-green">[SYSTEM]: ALL CHANNELS ACTIVE. COMMANDER IDENTITY DECODE REQUIRED.</span>`;
        term.scrollTop = term.scrollHeight;
      }
      bar.style.width = `${progress}%`;

      // Print logs
      if (logIndex < this.bootLogs.length && progress > (logIndex * (100 / this.bootLogs.length))) {
        term.innerHTML += `<div class="log-line">> ${this.bootLogs[logIndex]}</div>`;
        term.scrollTop = term.scrollHeight;
        logIndex++;
      }
    }, 120);

    // Bind Boot Button
    btn.addEventListener("click", () => {
      // Activate Audio Context
      SoundManager.init();
      if (SoundManager.enabled) {
        SoundManager.playTacticalClick();
      }

      // Transition to security check gate
      const bootScreen = document.getElementById("boot-screen");
      const authGate = document.getElementById("auth-gate");
      
      bootScreen.style.opacity = 0;
      setTimeout(() => {
        bootScreen.classList.add("hidden");
        authGate.classList.remove("hidden");
      }, 1000);
    });

    this.bindAuthGateEvents();
  },

  bindAuthGateEvents() {
    const scanner = document.getElementById("auth-scanner");
    const passcodeInp = document.getElementById("auth-passcode");
    const submitBtn = document.getElementById("auth-submit-btn");

    if (scanner) {
      scanner.addEventListener("click", () => {
        if (scanner.classList.contains("scanning")) return;
        
        scanner.classList.add("scanning");
        if (SoundManager.enabled) SoundManager.playClick();
        
        // Simulate biometric scan
        let scanTicks = 0;
        const tickInterval = setInterval(() => {
          if (SoundManager.enabled) SoundManager.playTacticalClick();
          scanTicks++;
          if (scanTicks >= 6) {
            clearInterval(tickInterval);
            this.unlockApp();
          }
        }, 250);
      });
    }

    if (submitBtn && passcodeInp) {
      submitBtn.addEventListener("click", () => {
        if (passcodeInp.value === "0000" || passcodeInp.value.trim() !== "") {
          this.unlockApp();
        } else {
          if (SoundManager.enabled) SoundManager.playAlert();
          passcodeInp.style.borderColor = "var(--neon-red)";
          setTimeout(() => passcodeInp.style.borderColor = "", 1000);
        }
      });
    }
  },

  unlockApp() {
    const authGate = document.getElementById("auth-gate");
    const appShell = document.getElementById("app-shell");

    if (SoundManager.enabled) {
      SoundManager.playAuthSuccess();
    }

    authGate.style.opacity = 0;
    authGate.style.transform = "scale(0.95) translateY(-20px)";

    setTimeout(() => {
      authGate.classList.add("hidden");
      appShell.classList.add("active");
      
      // Initialize visuals
      ParticleEngine.init();
      
      // Spawn welcoming confetti burst!
      setTimeout(() => {
        ParticleEngine.triggerConfetti();
      }, 800);

      // Start live clock feeds
      this.startClock();

      // Bind Main Shell Events
      this.bindShellEvents();
      
      // Populate AI welcome message
      AICoach.initializeCoachWelcome();
    }, 800);
  },

  startClock() {
    const clockVal = document.getElementById("hud-clock-val");
    const dateVal = document.getElementById("hud-date-val");

    setInterval(() => {
      const now = new Date();
      if (clockVal) clockVal.innerText = now.toTimeString().split(' ')[0];
      if (dateVal) {
        const d = now.toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' });
        dateVal.innerText = d.toUpperCase();
      }
    }, 1000);
  },

  bindShellEvents() {
    // Nav view switching
    const navItems = document.querySelectorAll(".nav-item");
    navItems.forEach(item => {
      item.addEventListener("click", () => {
        const panelId = item.getAttribute("data-panel");
        UI.switchTab(panelId);
      });
    });

    // Sound system toggle widget
    const soundBtn = document.getElementById("sound-toggle-btn");
    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        const enabled = SoundManager.toggle();
        soundBtn.innerHTML = `<i class="fas ${enabled ? 'fa-volume-up' : 'fa-volume-mute'}"></i>`;
        
        if (enabled) {
          soundBtn.style.color = "var(--neon-cyan)";
          soundBtn.style.borderColor = "var(--neon-cyan)";
        } else {
          soundBtn.style.color = "#475569";
          soundBtn.style.borderColor = "rgba(255,255,255,0.1)";
        }
      });
    }

    // AI Coach drawer toggle button
    const coachBtn = document.getElementById("coach-toggle-btn");
    const aiDrawer = document.getElementById("ai-drawer");
    const aiCloseBtn = document.getElementById("ai-close-btn");

    if (coachBtn && aiDrawer) {
      coachBtn.addEventListener("click", () => {
        if (SoundManager.enabled) SoundManager.playClick();
        aiDrawer.classList.add("active");
        AICoach.renderInitialSuggestions();
      });
    }
    if (aiCloseBtn && aiDrawer) {
      aiCloseBtn.addEventListener("click", () => {
        if (SoundManager.enabled) SoundManager.playClick();
        aiDrawer.classList.remove("active");
      });
    }

    // Floating Quick Add FAB Modal Toggle
    const fab = document.getElementById("fab-quick-action");
    const qClose = document.getElementById("quick-log-close");
    const qModal = document.getElementById("modal-quick-log");
    const qSelect = document.getElementById("quick-log-select");

    if (fab && qModal) {
      fab.addEventListener("click", () => {
        UI.openQuickLog('water');
      });
    }
    if (qClose && qModal) {
      qClose.addEventListener("click", () => {
        if (SoundManager.enabled) SoundManager.playClick();
        qModal.classList.remove("active");
      });
    }
    if (qSelect) {
      qSelect.addEventListener("change", (e) => {
        UI.updateQuickLogLabels(e.target.value);
      });
    }

    const qSubmit = document.getElementById("quick-log-submit");
    if (qSubmit) {
      qSubmit.addEventListener("click", () => {
        UI.submitQuickLog();
      });
    }

    // AI Chat Panel Submit
    const aiInp = document.getElementById("ai-user-query");
    const aiSend = document.getElementById("ai-send-btn");

    if (aiInp && aiSend) {
      aiSend.addEventListener("click", () => AICoach.processQuery());
      aiInp.addEventListener("keypress", (e) => {
        if (e.key === 'Enter') AICoach.processQuery();
      });
    }

    // Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      // Escape closes modal/drawers
      if (e.key === 'Escape') {
        if (qModal) qModal.classList.remove("active");
        if (aiDrawer) aiDrawer.classList.remove("active");
      }
      
      // Alt+F for Focus timer quick action
      if (e.altKey && e.key === 'f') {
        UI.switchTab('focus');
      }

      // Alt+Q for Quick Log modal
      if (e.altKey && e.key === 'q') {
        UI.openQuickLog('water');
      }
    });
  }
};

// ==========================================
// DEEP WORK FOCUS TIMER MODULE
// ==========================================
const FocusTimer = {
  active: false,
  startTime: null,
  elapsedMs: 0,
  interval: null,
  binauralOsc: null,
  binauralOsc2: null,
  binauralGain: null,

  toggle() {
    if (this.active) {
      this.pause();
    } else {
      this.start();
    }
  },

  start() {
    this.active = true;
    this.startTime = Date.now() - this.elapsedMs;
    
    if (SoundManager.enabled) {
      SoundManager.playAuthSuccess();
      this.startBinauralBinauralWave();
    }

    this.interval = setInterval(() => {
      this.elapsedMs = Date.now() - this.startTime;
      this.updateDisplay();
    }, 1000);
  },

  pause() {
    this.active = false;
    clearInterval(this.interval);
    
    if (SoundManager.enabled) {
      SoundManager.playClick();
      this.stopBinauralBinauralWave();
    }

    // Save deep work duration automatically to database when paused
    const hrs = parseFloat((this.elapsedMs / 3600000).toFixed(2));
    if (hrs >= 0.01) {
      Database.logDeepWork(hrs);
    }
  },

  reset() {
    this.active = false;
    clearInterval(this.interval);
    this.stopBinauralBinauralWave();
    this.elapsedMs = 0;
    this.updateDisplay();
  },

  getElapsedString() {
    const totalSecs = Math.floor(this.elapsedMs / 1000);
    const hrs = Math.floor(totalSecs / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;
    
    const hStr = String(hrs).padStart(2, '0');
    const mStr = String(mins).padStart(2, '0');
    const sStr = String(secs).padStart(2, '0');
    
    return `${hStr}:${mStr}:${sStr}`;
  },

  updateDisplay() {
    const disp = document.getElementById("focus-clock-display");
    if (disp) {
      disp.innerText = this.getElapsedString();
    }
  },

  startBinauralBinauralWave() {
    if (!SoundManager.ctx) return;
    try {
      // Left channel sound wave (150Hz)
      this.binauralOsc = SoundManager.ctx.createOscillator();
      this.binauralOsc.type = 'sine';
      this.binauralOsc.frequency.setValueAtTime(150, SoundManager.ctx.currentTime);

      // Right channel sound wave (158Hz) -> creates 8Hz alpha wave beat in brain
      this.binauralOsc2 = SoundManager.ctx.createOscillator();
      this.binauralOsc2.type = 'sine';
      this.binauralOsc2.frequency.setValueAtTime(158, SoundManager.ctx.currentTime);

      // Pan nodes
      const panL = SoundManager.ctx.createStereoPanner ? SoundManager.ctx.createStereoPanner() : null;
      const panR = SoundManager.ctx.createStereoPanner ? SoundManager.ctx.createStereoPanner() : null;

      this.binauralGain = SoundManager.ctx.createGain();
      this.binauralGain.gain.setValueAtTime(0.02, SoundManager.ctx.currentTime); // extremely quiet binaural focus wave

      if (panL && panR) {
        panL.pan.setValueAtTime(-1, SoundManager.ctx.currentTime);
        panR.pan.setValueAtTime(1, SoundManager.ctx.currentTime);

        this.binauralOsc.connect(panL);
        panL.connect(this.binauralGain);

        this.binauralOsc2.connect(panR);
        panR.connect(this.binauralGain);
      } else {
        this.binauralOsc.connect(this.binauralGain);
        this.binauralOsc2.connect(this.binauralGain);
      }

      this.binauralGain.connect(SoundManager.ctx.destination);
      
      this.binauralOsc.start();
      this.binauralOsc2.start();
    } catch(e) {
      console.warn("Unable to start deep work alpha hum", e);
    }
  },

  stopBinauralBinauralWave() {
    try {
      if (this.binauralOsc) this.binauralOsc.stop();
      if (this.binauralOsc2) this.binauralOsc2.stop();
    } catch(e) {}
    this.binauralOsc = null;
    this.binauralOsc2 = null;
    this.binauralGain = null;
  }
};
window.FocusTimer = FocusTimer;

// ==========================================
// RULES-BASED AI COACH MODULE
// ==========================================
const AICoach = {
  initializeCoachWelcome() {
    const log = document.getElementById("ai-chat-log");
    if (!log) return;
    
    log.innerHTML = `
      <div class="ai-msg assistant">
        Welcome Commander Phoenix. I have analyzed local database partitions. <br><br>
        <strong>Operational Index:</strong> <span class="text-cyan">${Database.data.scores.daily}% Harmony</span><br>
        <strong>Streak:</strong> ${Database.data.user.streak} Cycles active.<br><br>
        Please review your directives. I stand ready to assist.
      </div>
    `;
    this.triggerDiagnosticsAlerts();
  },

  triggerDiagnosticsAlerts() {
    const data = Database.data;
    const log = document.getElementById("ai-chat-log");
    if (!log) return;

    let warnings = [];
    
    // Check Water
    if (data.health.waterIntake < 2000) {
      warnings.push(`<i class="fas fa-glass-water text-cyan"></i> Hydration is below standard parameters (${data.health.waterIntake}ml). Log 500ml now.`);
    }

    // Check Dopamine caps exceeded
    Object.keys(data.dopamine.caps).forEach(key => {
      if (data.dopamine.today[key] > data.dopamine.caps[key]) {
        warnings.push(`<i class="fas fa-circle-exclamation text-orange"></i> Dopamine breach: ${key.toUpperCase()} usage is exceeding threshold.`);
      }
    });

    // Check high priority task uncompleted
    const incompleteHigh = data.work.tasks.filter(t => !t.done && t.priority === 'High');
    if (incompleteHigh.length > 0) {
      warnings.push(`<i class="fas fa-triangle-exclamation text-red"></i> ${incompleteHigh.length} critical directive(s) are active in work logs.`);
    }

    if (warnings.length > 0) {
      setTimeout(() => {
        log.innerHTML += `
          <div class="ai-msg assistant" style="border-color: rgba(255, 108, 0, 0.35); background: rgba(255, 108, 0, 0.03);">
            <strong class="text-orange"><i class="fas fa-circle-exclamation"></i> BIO-REGULATORY ALERT</strong><br><br>
            ${warnings.map(w => `<div style="margin-bottom: 5px; font-size: 0.85rem;">${w}</div>`).join('')}
          </div>
        `;
        log.scrollTop = log.scrollHeight;
        if (SoundManager.enabled) SoundManager.playAlert();
      }, 1500);
    }
  },

  renderInitialSuggestions() {
    // Simply pushes visual options to chat log
  },

  processQuery() {
    const inp = document.getElementById("ai-user-query");
    const log = document.getElementById("ai-chat-log");
    
    if (!inp || !log || inp.value.trim() === "") return;

    const query = inp.value.trim();
    inp.value = "";

    // Render User Msg
    log.innerHTML += `
      <div class="ai-msg user">
        ${query}
      </div>
    `;
    log.scrollTop = log.scrollHeight;
    
    if (SoundManager.enabled) SoundManager.playTacticalClick();

    // Generate response bubble
    setTimeout(() => {
      const resp = this.analyzeText(query);
      log.innerHTML += `
        <div class="ai-msg assistant">
          ${resp}
        </div>
      `;
      log.scrollTop = log.scrollHeight;
      if (SoundManager.enabled) SoundManager.playClick();
    }, 600);
  },

  analyzeText(text) {
    const query = text.toLowerCase();
    const data = Database.data;

    if (query.includes("review") || query.includes("analytics") || query.includes("score")) {
      return `
        <strong>QUANTUM ANALYTICAL SHARDS:</strong><br><br>
        Health Efficiency: <span class="text-cyan">${data.scores.health}%</span><br>
        Financial Index: <span class="text-green">${data.scores.wealth}%</span><br>
        Deep Productivity: <span class="text-purple">${data.scores.productivity}%</span><br>
        Discipline Index: <span class="text-orange">${data.scores.discipline}%</span><br>
        Spiritual Balance: <span class="text-pink">${data.scores.spirituality}%</span><br><br>
        <strong>Global Life Mastery Rating:</strong> <span class="text-cyan" style="font-weight: 700;">${data.scores.life}%</span>
      `;
    }

    if (query.includes("health") || query.includes("diet") || query.includes("macro") || query.includes("workout")) {
      const weight = data.health.metricsHistory[data.health.metricsHistory.length - 1]?.weight || 77.0;
      const steps = data.health.stepsCount;
      return `
        <strong>HEALTH DIRECTIVE INSIGHTS:</strong><br><br>
        • Last recorded mass is <strong>${weight} kg</strong>.<br>
        • Steps count today is <strong>${steps}</strong>.<br>
        • Ensure macros align with daily targets: 175g Protein is the primary rebuilding target.<br>
        • Yoga, running, or pushing sets are scheduled in workout partitions.
      `;
    }

    if (query.includes("wealth") || query.includes("money") || query.includes("expense") || query.includes("savings")) {
      const savings = data.wealth.transactions.filter(t => t.type === 'Investment' || t.type === 'Savings').reduce((sum, t) => sum + Math.abs(t.amount), 0);
      return `
        <strong>WEALTH DIRECTIVE REPORT:</strong><br><br>
        • Active gross Monthly Income parameters are $<strong>${data.wealth.monthlyIncome}</strong>.<br>
        • Savings log index shows $<strong>${savings}</strong> logged recently.<br>
        • Capture startup concept designs inside your Idea Vault for additional capital growth assets.
      `;
    }

    if (query.includes("focus") || query.includes("deep") || query.includes("timer")) {
      const totalWork = data.work.deepWorkTotal;
      return `
        <strong>FOCUS MATRIX ANALYSIS:</strong><br><br>
        • Total accumulative deep work log is <strong>${totalWork} hours</strong>.<br>
        • Utilize the <strong>Deep Work Pulse Timelock</strong> on Focus station.<br>
        • Alpha wave frequency synthesis is automatically active when starting deep timers. Puts the brain into rapid flow states.
      `;
    }

    if (query.includes("help") || query.includes("command") || query.includes("sop")) {
      return `
        Available queries keywords to invoke specific advisor directives:<br>
        - <strong>review</strong> (Full analytical score report)<br>
        - <strong>health</strong> (Workout & macro dietary logs)<br>
        - <strong>wealth</strong> (Balances & transaction ledger analysis)<br>
        - <strong>focus</strong> (Deep work history indices)
      `;
    }

    // Default JARVIS reply
    return `
      Commander, database metrics are stable. Global Harmony coefficient is ${data.scores.daily}%.<br><br>
      To review operational statuses, ask: <strong>"weekly review"</strong> or <strong>"health diagnostics"</strong>.
    `;
  }
};

window.AICoach = AICoach;
