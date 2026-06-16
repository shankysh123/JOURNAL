// Interactive Canvas Anti-Gravity Particle Engine for LIFE OS Supreme
const ParticleEngine = {
  canvas: null,
  ctx: null,
  particles: [],
  trailParticles: [],
  burstParticles: [],
  maxParticles: 60,
  fieldRotation: 0,
  mouse: { x: null, y: null, targetX: null, targetY: null },
  colors: ['#00f3ff', '#bd00ff', '#39ff14', '#ff007f', '#ff6c00'],
  
  init() {
    this.canvas = document.getElementById("bg-canvas");
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");
    
    this.resizeCanvas();
    window.addEventListener("resize", () => this.resizeCanvas());
    
    // Track mouse movement
    window.addEventListener("mousemove", (e) => {
      this.mouse.targetX = e.clientX;
      this.mouse.targetY = e.clientY;
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      
      // Update custom cursor position
      const cursor = document.getElementById("custom-cursor");
      if (cursor) {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
      }
      
      // Spawn floating tail dust on movement
      if (Math.random() < 0.35) {
        this.spawnTrail(e.clientX, e.clientY);
      }
    });

    // Reset mouse when leaving screen
    window.addEventListener("mouseout", () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });

    // Add mouse click anti-gravity blast wave
    window.addEventListener("mousedown", (e) => {
      this.triggerAntiGravityWave(e.clientX, e.clientY);
    });

    // Handle cursor hover expansions
    document.addEventListener("mouseover", (e) => {
      const cursor = document.getElementById("custom-cursor");
      if (!cursor) return;
      
      const target = e.target;
      const isHoverable = target.closest('button') || 
                          target.closest('.nav-item') || 
                          target.closest('.glass-card') ||
                          target.closest('.quick-stat-box') ||
                          target.closest('.habit-cell') ||
                          target.closest('a') ||
                          target.classList.contains('star-icon') ||
                          target.classList.contains('card-action');
                          
      if (isHoverable) {
        cursor.classList.add("hover");
      } else {
        cursor.classList.remove("hover");
      }
    });

    // Populate initial background nodes
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push(this.createNode(true));
    }
    
    // Start animation loop
    this.animate();
  },

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  },

  createNode(randomY = false) {
    const size = Math.random() * 4 + 1.5;
    
    // Choose graphical shape type: small orb, hollow bubble, or rotating shard
    const typeRoll = Math.random();
    let type = 'circle';
    if (typeRoll > 0.85) {
      type = 'triangle';
    } else if (typeRoll > 0.6) {
      type = 'bubble';
    }

    // Set baseline upward drift speed (anti-gravity upward movement)
    // Larger objects float slightly faster or slower to give a 3D parallax depth effect
    const baseVy = -(Math.random() * 0.7 + 0.2) * (size > 3 ? 1.3 : 0.8);

    return {
      x: Math.random() * this.canvas.width,
      y: randomY ? Math.random() * this.canvas.height : this.canvas.height + 20,
      vx: (Math.random() - 0.5) * 0.3,
      vy: baseVy,
      baseVy: baseVy,
      size: size,
      type: type,
      color: this.colors[Math.floor(Math.random() * this.colors.length)],
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.03
    };
  },

  spawnTrail(x, y) {
    // Spark trail behind cursor
    this.trailParticles.push({
      x: x,
      y: y,
      vx: (Math.random() - 0.5) * 1.5,
      vy: -Math.random() * 1.5 - 0.5, // Always floats upward as well
      size: Math.random() * 2.5 + 1.5,
      color: Math.random() < 0.6 ? '#00f3ff' : '#bd00ff',
      alpha: 1.0,
      life: 0.02 + Math.random() * 0.02
    });
  },

  triggerAntiGravityWave(x, y) {
    // 1. Deflect all floaters rapidly away from click point
    this.particles.forEach(p => {
      const dx = p.x - x;
      const dy = p.y - y;
      const dist = Math.hypot(dx, dy);
      const blastRadius = 350;
      
      if (dist < blastRadius) {
        const force = (blastRadius - dist) / blastRadius;
        const pushPower = force * 12;
        const angle = Math.atan2(dy, dx);
        
        p.vx += Math.cos(angle) * pushPower;
        p.vy += Math.sin(angle) * pushPower;
      }
    });

    // 2. Play trigger clicking sound if available
    if (window.SoundManager && window.SoundManager.enabled) {
      window.SoundManager.playTacticalClick();
    }

    // 3. Trigger visual burst confetti elements at click site
    this.triggerConfetti(x, y);
  },

  triggerConfetti(x, y) {
    const posX = x || window.innerWidth / 2;
    const posY = y || window.innerHeight / 2;
    
    // Spawn float-up burst particles
    for (let i = 0; i < 45; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 3;
      this.burstParticles.push({
        x: posX,
        y: posY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5, // floats up
        size: Math.random() * 3 + 2,
        color: this.colors[Math.floor(Math.random() * this.colors.length)],
        alpha: 1.0,
        gravity: -0.05, // Negative gravity (floats upward!)
        decay: 0.015 + Math.random() * 0.02
      });
    }
  },

  animate() {
    requestAnimationFrame(() => this.animate());
    
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Redraw radial glowing backdrop
    const grad = this.ctx.createRadialGradient(
      this.canvas.width / 2, this.canvas.height / 2, 0,
      this.canvas.width / 2, this.canvas.height / 2, Math.max(this.canvas.width, this.canvas.height)
    );
    grad.addColorStop(0, '#090f1e');
    grad.addColorStop(0.5, '#040711');
    grad.addColorStop(1, '#010204');
    this.ctx.fillStyle = grad;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Slowly rotate orbital cursor widgets
    this.fieldRotation += 0.006;
    
    // 1. Draw and update Background floaters
    this.ctx.lineWidth = 0.45;
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      
      // Apply mouse repulsion (Anti-Gravity deflection)
      if (this.mouse.x !== null && this.mouse.y !== null) {
        const dx = p.x - this.mouse.x;
        const dy = p.y - this.mouse.y;
        const dist = Math.hypot(dx, dy);
        const repolRadius = 180;
        
        if (dist < repolRadius) {
          const force = (repolRadius - dist) / repolRadius;
          const forcePower = force * 2.2;
          const angle = Math.atan2(dy, dx);
          
          p.vx += Math.cos(angle) * forcePower * 0.35;
          p.vy += Math.sin(angle) * forcePower * 0.35;
        }
      }

      // Add velocities
      p.x += p.vx;
      p.y += p.vy;

      // Friction & baseline return (pull vy back to baseVy, damp vx to 0)
      p.vx *= 0.94;
      p.vy = p.vy * 0.94 + p.baseVy * 0.06;
      
      // Off-screen check: wrap around bottom or sides
      if (p.y < -30) {
        p.y = this.canvas.height + 30;
        p.x = Math.random() * this.canvas.width;
        p.vx = (Math.random() - 0.5) * 0.3;
        p.vy = p.baseVy;
      }
      if (p.x < -30) p.x = this.canvas.width + 30;
      if (p.x > this.canvas.width + 30) p.x = -30;
      if (p.y > this.canvas.height + 40) p.y = -30;
      
      // Draw graphic shape based on type
      this.ctx.beginPath();
      if (p.type === 'circle') {
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.fillStyle = p.color;
        this.ctx.shadowBlur = p.size * 1.5;
        this.ctx.shadowColor = p.color;
        this.ctx.fill();
      } else if (p.type === 'bubble') {
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.strokeStyle = p.color;
        this.ctx.lineWidth = 1.0;
        this.ctx.shadowBlur = p.size;
        this.ctx.shadowColor = p.color;
        this.ctx.stroke();
      } else if (p.type === 'triangle') {
        p.angle += p.spin;
        const x1 = p.x + Math.cos(p.angle) * p.size * 1.4;
        const y1 = p.y + Math.sin(p.angle) * p.size * 1.4;
        const x2 = p.x + Math.cos(p.angle + (Math.PI * 2) / 3) * p.size * 1.4;
        const y2 = p.y + Math.sin(p.angle + (Math.PI * 2) / 3) * p.size * 1.4;
        const x3 = p.x + Math.cos(p.angle + (Math.PI * 4) / 3) * p.size * 1.4;
        const y3 = p.y + Math.sin(p.angle + (Math.PI * 4) / 3) * p.size * 1.4;
        this.ctx.moveTo(x1, y1);
        this.ctx.lineTo(x2, y2);
        this.ctx.lineTo(x3, y3);
        this.ctx.closePath();
        this.ctx.strokeStyle = p.color;
        this.ctx.lineWidth = 0.8;
        this.ctx.shadowBlur = p.size;
        this.ctx.shadowColor = p.color;
        this.ctx.stroke();
      }
      this.ctx.shadowBlur = 0; // Reset shadow glow
      
      // Connect nearby nodes to form adaptive visual vectors
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        
        if (dist < 130) {
          const alpha = (1 - dist / 130) * 0.12;
          this.ctx.strokeStyle = `rgba(0, 243, 255, ${alpha})`;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.stroke();
        }
      }
    }
    
    // 2. Draw Interactive cursor-trail floaters
    for (let i = this.trailParticles.length - 1; i >= 0; i--) {
      const t = this.trailParticles[i];
      t.x += t.vx;
      t.y += t.vy;
      t.alpha -= t.life;
      t.size *= 0.95;
      
      if (t.alpha <= 0 || t.size < 0.4) {
        this.trailParticles.splice(i, 1);
        continue;
      }
      
      this.ctx.fillStyle = t.color;
      this.ctx.beginPath();
      this.ctx.arc(t.x, t.y, t.size, 0, Math.PI * 2);
      this.ctx.globalAlpha = t.alpha;
      this.ctx.shadowBlur = 5;
      this.ctx.shadowColor = t.color;
      this.ctx.fill();
      this.ctx.shadowBlur = 0;
    }
    this.ctx.globalAlpha = 1.0;
    
    // 3. Draw Confetti Anti-Gravity burst shards
    for (let i = this.burstParticles.length - 1; i >= 0; i--) {
      const b = this.burstParticles[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += b.gravity; // Floats upwards due to negative gravity force
      b.alpha -= b.decay;
      
      if (b.alpha <= 0) {
        this.burstParticles.splice(i, 1);
        continue;
      }
      
      this.ctx.fillStyle = b.color;
      this.ctx.beginPath();
      this.ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
      this.ctx.globalAlpha = b.alpha;
      this.ctx.shadowBlur = 7;
      this.ctx.shadowColor = b.color;
      this.ctx.fill();
      this.ctx.shadowBlur = 0;
    }
    this.ctx.globalAlpha = 1.0;

    // 4. Draw Rotating Gravity repulsor HUD rings around active cursor
    if (this.mouse.x !== null && this.mouse.y !== null) {
      // Outer subtle border boundary
      this.ctx.beginPath();
      this.ctx.arc(this.mouse.x, this.mouse.y, 65, 0, Math.PI * 2);
      this.ctx.strokeStyle = 'rgba(0, 243, 255, 0.05)';
      this.ctx.lineWidth = 1.0;
      this.ctx.stroke();

      // Outer active spinning sector 1 (Cyan)
      this.ctx.beginPath();
      this.ctx.arc(this.mouse.x, this.mouse.y, 80, this.fieldRotation, this.fieldRotation + Math.PI * 0.3);
      this.ctx.strokeStyle = 'rgba(0, 243, 255, 0.18)';
      this.ctx.lineWidth = 1.5;
      this.ctx.stroke();

      // Outer active spinning sector 2 (Purple)
      this.ctx.beginPath();
      this.ctx.arc(this.mouse.x, this.mouse.y, 80, this.fieldRotation + Math.PI, this.fieldRotation + Math.PI * 1.3);
      this.ctx.strokeStyle = 'rgba(189, 0, 255, 0.18)';
      this.ctx.lineWidth = 1.5;
      this.ctx.stroke();
    }
  }
};

window.ParticleEngine = ParticleEngine;
