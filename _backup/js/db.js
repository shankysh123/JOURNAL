// LocalStorage Database Manager for Life OS Supreme
const Database = {
  key: "life_os_supreme_db",
  data: null,

  // Default initial seed data to make the UI look spectacular on first load
  defaultData: {
    user: {
      name: "Commander Phoenix",
      title: "Dominus of Discipline",
      level: 4,
      xp: 2650,
      xpNext: 5000,
      streak: 8,
      avatar: "cyan-pulse"
    },
    scores: {
      daily: 82,
      weekly: 79,
      monthly: 85,
      life: 81
    },
    habits: [
      { id: 1, name: "Wake up at 5:00 AM", category: "Discipline", freq: "Daily", streak: 8, history: ["2026-06-15", "2026-06-14", "2026-06-13", "2026-06-12", "2026-06-11", "2026-06-10", "2026-06-09", "2026-06-08"], completedToday: false },
      { id: 2, name: "30-min Deep Meditation", category: "Spirituality", freq: "Daily", streak: 5, history: ["2026-06-15", "2026-06-14", "2026-06-13", "2026-06-12", "2026-06-11"], completedToday: false },
      { id: 3, name: "Track Nutrition & Macros", category: "Health", freq: "Daily", streak: 12, history: ["2026-06-15", "2026-06-14", "2026-06-13", "2026-06-12", "2026-06-11", "2026-06-10", "2026-06-09", "2026-06-08", "2026-06-07", "2026-06-06", "2026-06-05", "2026-06-04"], completedToday: false },
      { id: 4, name: "Log Daily Expenses", category: "Wealth", freq: "Daily", streak: 4, history: ["2026-06-15", "2026-06-14", "2026-06-13", "2026-06-12"], completedToday: false },
      { id: 5, name: "Read 15 Pages (Knowledge)", category: "Knowledge", freq: "Daily", streak: 6, history: ["2026-06-15", "2026-06-14", "2026-06-13", "2026-06-12", "2026-06-11", "2026-06-10"], completedToday: false }
    ],
    planner: {
      schedule: [
        { hour: "05:00", text: "Biometric Boot & Hydration", assigned: true },
        { hour: "05:30", text: "Meditation & Scripture Reading", assigned: true },
        { hour: "06:30", text: "Cardio & Mobility Routine", assigned: true },
        { hour: "08:00", text: "Deep Work Session 1 - Core Business Build", assigned: true },
        { hour: "11:00", text: "Strategic Learning & Technical Reading", assigned: true },
        { hour: "12:00", text: "Healthy Fuel & Executive Check-in", assigned: true },
        { hour: "13:00", text: "Administrative Tasks & Correspondence", assigned: true },
        { hour: "14:00", text: "Deep Work Session 2 - Skill Mastery", assigned: true },
        { hour: "16:30", text: "Strength Training (Push Day)", assigned: true },
        { hour: "18:30", text: "Family Time & Relationship Alignment", assigned: true },
        { hour: "20:30", text: "Evening Journal & Gratitude", assigned: true },
        { hour: "21:30", text: "Retina Disconnect & Fast Sleep", assigned: true }
      ],
      morningChecklist: [
        { text: "Drink 500ml mineral water", done: true },
        { text: "Perform 15m sun exposure & grounding", done: true },
        { text: "Review Top 3 priorities of the day", done: true }
      ],
      eveningChecklist: [
        { text: "Zero screens from 21:00", done: false },
        { text: "Prep workout gear for next morning", done: false },
        { text: "Gratitude & Win logging", done: false }
      ]
    },
    work: {
      deepWorkSessions: [
        { date: "2026-06-12", hours: 4.5 },
        { date: "2026-06-13", hours: 5.2 },
        { date: "2026-06-14", hours: 3.8 },
        { date: "2026-06-15", hours: 4.8 },
        { date: "2026-06-16", hours: 2.5 }
      ],
      tasks: [
        { id: 1, text: "Build main app landing dashboard with charts", done: true, priority: "High", category: "Business" },
        { id: 2, text: "Integrate Web Audio API synth tones for alerts", done: true, priority: "Medium", category: "Business" },
        { id: 3, text: "Connect Canvas grid nodes with cursor glow effects", done: false, priority: "High", category: "Client" },
        { id: 4, text: "Write comprehensive local db schema parser", done: true, priority: "Low", category: "Learning" }
      ],
      deepWorkTotal: 172.5
    },
    health: {
      waterIntake: 2750, // ml logged today
      waterTarget: 4000, // ml
      sleepHours: 7.8, // last night
      stepsCount: 8400, // steps today
      stepsTarget: 10000,
      supplements: [
        { name: "Omega-3 Fish Oil", taken: true },
        { name: "Vitamin D3 + K2", taken: true },
        { name: "Magnesium L-Threonate", taken: false },
        { name: "Creatine Monohydrate", taken: true }
      ],
      metricsHistory: [
        { date: "2026-06-10", weight: 77.8, fat: 12.8, water: 3800 },
        { date: "2026-06-11", weight: 77.6, fat: 12.7, water: 4200 },
        { date: "2026-06-12", weight: 77.5, fat: 12.6, water: 3900 },
        { date: "2026-06-13", weight: 77.3, fat: 12.6, water: 4100 },
        { date: "2026-06-14", weight: 77.4, fat: 12.5, water: 3500 },
        { date: "2026-06-15", weight: 77.1, fat: 12.4, water: 4300 }
      ]
    },
    workouts: {
      history: [
        { date: "2026-06-10", type: "Push Day", pr: "Bench Press: 100kg x 5" },
        { date: "2026-06-11", type: "Legs Day", pr: "Barbell Squat: 140kg x 6" },
        { date: "2026-06-13", type: "Pull Day", pr: "Weighted Pull-ups: +25kg x 8" },
        { date: "2026-06-14", type: "Running", pr: "5K Trail Run: 21m 40s" },
        { date: "2026-06-15", type: "Mobility & Yoga", pr: "30-min stretch cycle" }
      ],
      prs: [
        { lift: "Bench Press", weight: "105kg", date: "2026-06-05" },
        { lift: "Squat", weight: "145kg", date: "2026-06-11" },
        { lift: "Deadlift", weight: "185kg", date: "2026-05-28" }
      ]
    },
    nutrition: {
      mealsToday: [
        { time: "08:30", name: "Commander Scramble: 4 eggs, avocado, spinach", cal: 650, prot: 32, carbs: 12, fats: 42 },
        { time: "13:30", name: "Premium Power Plate: Grilled chicken breast, sweet potato, broccoli", cal: 750, prot: 65, carbs: 60, fats: 14 },
        { time: "18:00", name: "Steak Boost: Ribeye steak, asparagus, wild rice", cal: 850, prot: 55, carbs: 45, fats: 38 }
      ],
      targets: { cal: 2500, prot: 175, carbs: 200, fats: 75 }
    },
    dopamine: {
      caps: { phone: 120, social: 45, youtube: 60, netflix: 60 },
      today: { phone: 85, social: 38, youtube: 50, netflix: 0 }
    },
    wealth: {
      transactions: [
        { date: "2026-06-10", desc: "Contractor Payout", type: "Income", category: "Business", amount: 4800 },
        { date: "2026-06-11", desc: "AWS Server Hosting", type: "Expense", category: "Business", amount: -150 },
        { date: "2026-06-12", desc: "ETF Investment Block", type: "Investment", category: "Investments", amount: -1500 },
        { date: "2026-06-14", desc: "Luxury Gym Membership", type: "Expense", category: "Personal", amount: -180 },
        { date: "2026-06-15", desc: "Digital Assets Income", type: "Income", category: "Business", amount: 950 }
      ],
      monthlyIncome: 12500,
      monthlySavingsTarget: 4500
    },
    goals: [
      { id: 1, text: "Execute Life OS Supreme App Launch", target: "Daily", progress: 95, category: "Productivity" },
      { id: 2, text: "Maintain Weight at 76kg / 12% Body Fat", target: "Weekly", progress: 85, category: "Health" },
      { id: 3, text: "Launch New Client Business System", target: "Monthly", progress: 60, category: "Wealth" },
      { id: 4, text: "Read 24 books on philosophy & strategy", target: "Annual", progress: 38, category: "Knowledge" },
      { id: 5, text: "Perform 100 hours of continuous focus sessions", target: "Life", progress: 82, category: "Discipline" }
    ],
    knowledge: [
      { title: "Meditations by Marcus Aurelius", author: "Marcus Aurelius", tags: ["Stoicism", "Discipline"], note: "Focus only on your own actions. Understand that external events cannot harm you unless you allow them to. Master self-control.", quote: "The happiness of your life depends upon the quality of your thoughts." },
      { title: "Atomic Habits", author: "James Clear", tags: ["Habits", "Productivity"], note: "Systems over goals. An identity-based habit system shifts your focus towards who you want to become rather than what you want to achieve.", quote: "You do not rise to the level of your goals. You fall to the level of your systems." }
    ],
    sops: [
      { name: "Morning Ritual Flow", category: "Personal", checklist: ["Sun exposure (10 mins)", "Hydrate (750ml electrolyte water)", "Spiritual reflection & meditation", "No notifications for the first 90 mins"] },
      { name: "Deep Work Checklist", category: "Business", checklist: ["Toggle focus mode dashboard", "Put phone in next room", "Activate ambient binaural hum", "Select single priority task", "Set timer for 90 minutes"] }
    ],
    ideas: [
      { text: "AI-Powered Bio-feedback Alarm System", category: "Startup", rating: 5, status: "Draft" },
      { text: " Stoic Productivity Journal Series", category: "Content", rating: 4, status: "Planned" }
    ],
    journals: [
      { date: "2026-06-15", mood: "Focused", Win: "Launched core design systems of the OS.", reflection: "Spiritual connection felt strong today during silent meditation. Grateful for body health and clean focus. Work productivity was exceptional." }
    ],
    spirituality: {
      meditationTotal: 420, // minutes
      prayerCount: 15,
      mindfulnessIndex: 82 // out of 100
    },
    badges: [
      { id: "streak_7", name: "7-Day Streak", desc: "Maintained a 7-day habit streak", icon: "🔥", unlocked: true },
      { id: "discipline_30", name: "30-Day Discipline", desc: "Kept core routines for a month", icon: "🛡️", unlocked: false },
      { id: "fitness_warrior", name: "Fitness Warrior", desc: "Completed 20 logged workouts", icon: "💪", unlocked: true },
      { id: "deep_work_master", name: "Deep Work Master", desc: "Completed 50 hours of deep work", icon: "🧠", unlocked: true },
      { id: "wealth_builder", name: "Wealth Builder", desc: "Logged $5,000 in savings/investments", icon: "💎", unlocked: false },
      { id: "zen_master", name: "Zen Master", desc: "Logged 10 hours of meditation", icon: "🧘", unlocked: false }
    ]
  },

  init() {
    const raw = localStorage.getItem(this.key);
    if (raw) {
      try {
        this.data = JSON.parse(raw);
      } catch (e) {
        console.error("Corruption in local database. Resetting to secure defaults.", e);
        this.data = JSON.parse(JSON.stringify(this.defaultData));
        this.save();
      }
    } else {
      this.data = JSON.parse(JSON.stringify(this.defaultData));
      this.save();
    }
    this.recalculateAllScores();
  },

  save() {
    localStorage.setItem(this.key, JSON.stringify(this.data));
  },

  reset() {
    this.data = JSON.parse(JSON.stringify(this.defaultData));
    this.save();
    this.recalculateAllScores();
  },

  exportDB() {
    return JSON.stringify(this.data, null, 2);
  },

  importDB(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.user && parsed.scores && parsed.habits) {
        this.data = parsed;
        this.save();
        this.recalculateAllScores();
        return true;
      }
      return false;
    } catch (e) {
      console.error("Import failure", e);
      return false;
    }
  },

  // Scoring Engine
  recalculateAllScores() {
    // 1. Health Score
    // Calculate macro tracking + workouts + water intake %
    const health = this.data.health;
    const waterScore = Math.min(100, (health.waterIntake / health.waterTarget) * 100);
    const stepsScore = Math.min(100, (health.stepsCount / health.stepsTarget) * 100);
    const sleepScore = Math.min(100, (health.sleepHours / 8) * 100);
    const healthScore = Math.round((waterScore + stepsScore + sleepScore) / 3);

    // 2. Wealth Score
    // Income vs Expenses vs Savings target
    const tx = this.data.wealth.transactions;
    const income = tx.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
    const savings = tx.filter(t => t.type === 'Investment' || t.type === 'Savings').reduce((sum, t) => sum + Math.abs(t.amount), 0);
    const savingsScore = this.data.wealth.monthlySavingsTarget > 0 
      ? Math.min(100, (savings / (this.data.wealth.monthlySavingsTarget / 30)) * 100) 
      : 80;
    const wealthScore = Math.round(savingsScore);

    // 3. Productivity Score
    // Deep work hours completed and business tasks finished
    const work = this.data.work;
    const recentWork = work.deepWorkSessions.slice(-3);
    const avgDeepHours = recentWork.reduce((sum, s) => sum + s.hours, 0) / (recentWork.length || 1);
    const deepWorkScore = Math.min(100, (avgDeepHours / 4) * 100); // 4 hours target daily
    
    const tasksDone = work.tasks.filter(t => t.done).length;
    const taskRatio = work.tasks.length > 0 ? (tasksDone / work.tasks.length) * 100 : 100;
    const productivityScore = Math.round((deepWorkScore + taskRatio) / 2);

    // 4. Knowledge Score
    // Books logged + Notes updated
    const booksCount = this.data.goals.find(g => g.category === 'Knowledge')?.progress || 50;
    const notesCount = this.data.knowledge.length;
    const knowledgeScore = Math.min(100, Math.round(booksCount * 0.7 + notesCount * 15));

    // 5. Discipline Score
    // Completed daily routines and dopamine caps kept
    const dopamine = this.data.dopamine;
    let dopaminePoints = 100;
    // Penalize if caps are exceeded
    Object.keys(dopamine.caps).forEach(key => {
      if (dopamine.today[key] > dopamine.caps[key]) {
        const excess = dopamine.today[key] - dopamine.caps[key];
        dopaminePoints -= (excess / dopamine.caps[key]) * 40; // 40 points penalty for double limit
      }
    });
    dopaminePoints = Math.max(0, dopaminePoints);
    
    const doneHabits = this.data.habits.filter(h => h.completedToday).length;
    const habitScore = this.data.habits.length > 0 ? (doneHabits / this.data.habits.length) * 100 : 100;
    const disciplineScore = Math.round((dopaminePoints + habitScore) / 2);

    // 6. Spirituality Score
    // Meditation minutes + prayer counts
    const spirit = this.data.spirituality;
    const medScore = Math.min(100, (spirit.meditationTotal / 600) * 100); // 10h milestone target
    const spiritScore = Math.round((medScore + spirit.mindfulnessIndex) / 2);

    // Update individual life analytics
    this.data.scores.health = healthScore;
    this.data.scores.wealth = wealthScore;
    this.data.scores.productivity = productivityScore;
    this.data.scores.knowledge = knowledgeScore;
    this.data.scores.discipline = disciplineScore;
    this.data.scores.spirituality = spiritScore;

    // Daily Mastery Score
    const dailyScore = Math.round(
      (healthScore + wealthScore + productivityScore + knowledgeScore + disciplineScore + spiritScore) / 6
    );
    this.data.scores.daily = dailyScore;

    // Calculate Weekly, Monthly and overall Life Score
    this.data.scores.life = Math.round(
      (this.data.scores.daily * 0.5) + (this.data.scores.weekly * 0.3) + (this.data.scores.monthly * 0.2)
    );
  },

  // Reward and Leveling engine
  addXP(amount, reason) {
    this.data.user.xp += amount;
    this.spawnXpPopup(amount, reason);
    
    if (this.data.user.xp >= this.data.user.xpNext) {
      // Level Up!
      this.data.user.level += 1;
      this.data.user.xp -= this.data.user.xpNext;
      this.data.user.xpNext = Math.round(this.data.user.xpNext * 1.35); // 35% scale
      
      // Trigger level-up sequence
      setTimeout(() => {
        if (window.SoundManager) {
          window.SoundManager.playLevelUp();
        }
        if (window.ParticleEngine) {
          window.ParticleEngine.triggerConfetti();
        }
        this.spawnXpPopup(`LEVEL UP! REACHED LEVEL ${this.data.user.level}`, "COMMANDER UPGRADED");
      }, 500);
    }
    
    this.recalculateAllScores();
    this.save();
    
    // Refresh header interface
    this.refreshHUD();
  },

  spawnXpPopup(amount, reason) {
    const container = document.getElementById("xp-alert-container");
    if (!container) return;
    
    const div = document.createElement("div");
    div.className = "xp-alert";
    div.innerHTML = `<i class="fas fa-bolt"></i> <span>+${amount} XP</span> - <small>${reason}</small>`;
    
    // If it's level up
    if (typeof amount === 'string' && amount.includes("LEVEL UP")) {
      div.style.borderColor = "var(--neon-purple)";
      div.style.color = "var(--neon-purple)";
      div.style.boxShadow = "var(--glow-purple)";
      div.innerHTML = `<i class="fas fa-crown"></i> <span>${amount}</span> - <small>${reason}</small>`;
    }
    
    container.appendChild(div);
    setTimeout(() => div.remove(), 3000);
  },

  refreshHUD() {
    // Dynamically updates values on the top screen status header without full page re-render
    const lvlVal = document.getElementById("hud-level-val");
    const streakVal = document.getElementById("hud-streak-val");
    const xpVal = document.getElementById("hud-xp-val");
    const lifeScoreVal = document.getElementById("hud-life-val");
    
    if (lvlVal) lvlVal.innerText = this.data.user.level;
    if (streakVal) streakVal.innerText = this.data.user.streak;
    if (xpVal) xpVal.innerText = `${this.data.user.xp}/${this.data.user.xpNext}`;
    if (lifeScoreVal) lifeScoreVal.innerText = this.data.scores.daily;
  },

  // Interactive logs and updates
  logWater(ml) {
    this.data.health.waterIntake += ml;
    this.addXP(Math.round(ml * 0.05), `HYDRATION +${ml}ml`);
    this.recalculateAllScores();
    this.save();
  },

  logSteps(count) {
    this.data.health.stepsCount += count;
    this.addXP(Math.round(count * 0.02), `CARDIO ACTIVITY +${count} steps`);
    this.recalculateAllScores();
    this.save();
  },

  completeHabit(id, isCompleted) {
    const habit = this.data.habits.find(h => h.id === id);
    if (!habit) return;
    
    habit.completedToday = isCompleted;
    const todayStr = new Date().toISOString().split('T')[0];
    
    if (isCompleted) {
      if (!habit.history.includes(todayStr)) {
        habit.history.push(todayStr);
      }
      habit.streak += 1;
      this.addXP(50, `HABIT: ${habit.name}`);
      
      // Trigger particles
      if (window.ParticleEngine) {
        window.ParticleEngine.triggerConfetti();
      }
    } else {
      habit.history = habit.history.filter(d => d !== todayStr);
      habit.streak = Math.max(0, habit.streak - 1);
    }
    this.recalculateAllScores();
    this.save();
  },

  addHabit(name, category, freq) {
    const id = Date.now();
    this.data.habits.push({
      id: id,
      name: name,
      category: category,
      freq: freq,
      streak: 0,
      history: [],
      completedToday: false
    });
    this.addXP(30, `REGISTERED HABIT: ${name}`);
    this.save();
  },

  addExpense(desc, type, category, amount) {
    const num = Math.abs(parseFloat(amount));
    const actualAmount = type === 'Income' ? num : -num;
    this.data.wealth.transactions.unshift({
      date: new Date().toISOString().split('T')[0],
      desc: desc,
      type: type,
      category: category,
      amount: actualAmount
    });
    
    this.addXP(20, `${type} LOGGED: $${num}`);
    this.recalculateAllScores();
    this.save();
  },

  addGoal(text, target, category) {
    this.data.goals.push({
      id: Date.now(),
      text: text,
      target: target,
      progress: 0,
      category: category
    });
    this.addXP(40, `GOAL ENROLLED: ${text}`);
    this.save();
  },

  updateGoalProgress(id, progress) {
    const goal = this.data.goals.find(g => g.id === id);
    if (!goal) return;
    
    const prev = goal.progress;
    goal.progress = Math.min(100, Math.max(0, parseInt(progress)));
    
    if (goal.progress === 100 && prev < 100) {
      this.addXP(250, `GOAL COMPLETED: ${goal.text}`);
      if (window.ParticleEngine) {
        window.ParticleEngine.triggerConfetti();
      }
    } else {
      this.addXP(10, `GOAL TRACKING UPDATED`);
    }
    this.save();
  },

  logDeepWork(hours) {
    const hrs = parseFloat(hours);
    const todayStr = new Date().toISOString().split('T')[0];
    const work = this.data.work;
    
    const todaySession = work.deepWorkSessions.find(s => s.date === todayStr);
    if (todaySession) {
      todaySession.hours += hrs;
    } else {
      work.deepWorkSessions.push({ date: todayStr, hours: hrs });
    }
    work.deepWorkTotal += hrs;
    
    this.addXP(Math.round(hrs * 100), `DEEP WORK FOCUS: ${hrs}h`);
    this.recalculateAllScores();
    this.save();
  },

  logDopamine(item, mins) {
    const m = parseInt(mins);
    this.data.dopamine.today[item] += m;
    
    // Check if cap is exceeded
    const exceeded = this.data.dopamine.today[item] > this.data.dopamine.caps[item];
    if (exceeded && window.SoundManager) {
      window.SoundManager.playAlert();
    }
    
    this.addXP(10, `DOPAMINE CAP LOG: ${item} (${m}m)`);
    this.recalculateAllScores();
    this.save();
  },

  addKnowledgeNote(title, author, tags, note, quote) {
    this.data.knowledge.push({
      title: title,
      author: author,
      tags: tags.split(',').map(t => t.trim()),
      note: note,
      quote: quote
    });
    this.addXP(75, `KNOWLEDGE DIGESTED: ${title}`);
    this.recalculateAllScores();
    this.save();
  },

  addWorkoutLog(type, pr) {
    this.data.workouts.history.unshift({
      date: new Date().toISOString().split('T')[0],
      type: type,
      pr: pr
    });
    
    // Check for PR updates
    if (pr) {
      const parts = pr.split(':');
      if (parts.length > 1) {
        this.data.workouts.prs.unshift({
          lift: parts[0].trim(),
          weight: parts[1].trim(),
          date: new Date().toISOString().split('T')[0]
        });
      }
    }
    
    this.addXP(120, `WORKOUT METRICS LOGGED: ${type}`);
    this.recalculateAllScores();
    this.save();
  },

  addMealLog(name, cal, prot, carbs, fats) {
    this.data.nutrition.mealsToday.push({
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      name: name,
      cal: parseInt(cal),
      prot: parseInt(prot),
      carbs: parseInt(carbs),
      fats: parseInt(fats)
    });
    
    this.addXP(40, `NUTRITIONAL FUEL: ${name}`);
    this.recalculateAllScores();
    this.save();
  },

  logJournal(mood, wins, reflection) {
    this.data.journals.unshift({
      date: new Date().toISOString().split('T')[0],
      mood: mood,
      Win: wins,
      reflection: reflection
    });
    
    this.addXP(100, `DAILY JOURNAL REFLECTION SECURED`);
    this.recalculateAllScores();
    this.save();
  },

  logSpirituality(meditationMins, prayers, mindfulnessIdx) {
    const medVal = parseInt(meditationMins) || 0;
    const prayerVal = parseInt(prayers) || 0;
    const idxVal = parseInt(mindfulnessIdx) || 80;
    
    this.data.spirituality.meditationTotal += medVal;
    this.data.spirituality.prayerCount += prayerVal;
    this.data.spirituality.mindfulnessIndex = idxVal;
    
    this.addXP(Math.round(medVal * 3 + prayerVal * 20), `SPIRITUAL REALIGNMENT`);
    this.recalculateAllScores();
    this.save();
  }
};

window.Database = Database;
