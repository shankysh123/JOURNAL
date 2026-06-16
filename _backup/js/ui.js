// Presentation Render Logic for Life OS Supreme
const UI = {
  charts: {},

  // Entry point to render an active panel
  renderPanel(panelId) {
    const data = Database.data;
    const container = document.getElementById(`panel-${panelId}`);
    if (!container) return;

    // Destroy existing charts of this panel before re-rendering
    this.destroyChartsOfPanel(panelId);

    // Call individual rendering templates
    switch(panelId) {
      case 'dashboard':
        container.innerHTML = this.templateDashboard(data);
        this.initDashboardCharts(data);
        break;
      case 'planner':
        container.innerHTML = this.templatePlanner(data);
        this.bindPlannerEvents();
        break;
      case 'health':
        container.innerHTML = this.templateHealth(data);
        this.initHealthCharts(data);
        this.bindHealthEvents();
        break;
      case 'wealth':
        container.innerHTML = this.templateWealth(data);
        this.initWealthCharts(data);
        this.bindWealthEvents();
        break;
      case 'focus':
        container.innerHTML = this.templateFocus(data);
        this.initFocusCharts(data);
        this.bindFocusEvents();
        break;
      case 'wisdom':
        container.innerHTML = this.templateWisdom(data);
        this.bindWisdomEvents();
        break;
      case 'goals':
        container.innerHTML = this.templateGoals(data);
        this.bindGoalsEvents();
        break;
      case 'gamification':
        container.innerHTML = this.templateGamification(data);
        this.initGamificationCharts(data);
        this.bindGamificationEvents();
        break;
      case 'system':
        container.innerHTML = this.templateSystem(data);
        this.bindSystemEvents();
        break;
    }

    // Refresh general card spotlights
    this.initCardSpotlights();
  },

  destroyChartsOfPanel(panelId) {
    // Clean up Chart.js objects to avoid memory leaks
    if (panelId === 'dashboard' && this.charts.dashRadar) {
      this.charts.dashRadar.destroy();
      delete this.charts.dashRadar;
    }
    if (panelId === 'health' && this.charts.macroPie) {
      this.charts.macroPie.destroy();
      delete this.charts.macroPie;
    }
    if (panelId === 'wealth' && this.charts.savingsBar) {
      this.charts.savingsBar.destroy();
      delete this.charts.savingsBar;
    }
    if (panelId === 'focus' && this.charts.dopamineBar) {
      this.charts.dopamineBar.destroy();
      delete this.charts.dopamineBar;
    }
    if (panelId === 'gamification' && this.charts.analyticsRadar) {
      this.charts.analyticsRadar.destroy();
      delete this.charts.analyticsRadar;
    }
  },

  // Mouse hover spot lighting effect on premium glass cards
  initCardSpotlights() {
    const cards = document.querySelectorAll(".glass-card");
    cards.forEach(card => {
      card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--x", `${x}px`);
        card.style.setProperty("--y", `${y}px`);
      });
    });
  },

  // ==========================================
  // TEMPLATES
  // ==========================================

  templateDashboard(data) {
    const dailyScore = data.scores.daily;
    const focusTime = data.work.deepWorkSessions.slice(-1)[0]?.hours || 0;
    const totalWater = data.health.waterIntake;
    const totalSteps = data.health.stepsCount;
    
    return `
      <div class="dashboard-grid">
        <!-- Main Core Hub Banner -->
        <div class="glass-card span-8" style="background: radial-gradient(circle at top right, rgba(0, 243, 255, 0.1), transparent 60%);">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-terminal text-cyan"></i> CENTRAL HUB STATUS</div>
            <span style="font-family: var(--font-hud); font-size: 0.75rem; color: var(--neon-cyan)">ANTI-GRAVITY GRID // ACTIVE</span>
          </div>
          <div class="flex items-center gap-20" style="flex-wrap: wrap;">
            <div style="flex: 1; min-width: 250px;">
              <h2 style="font-size: 1.8rem; margin-bottom: 5px;">COMMANDER: <span class="text-cyan">${data.user.name}</span></h2>
              <p style="font-family: var(--font-hud); font-size: 0.9rem; color: var(--neon-purple); letter-spacing: 0.15em;">RANK: ${data.user.title}</p>
              <div class="progress-container" style="margin-top: 25px;">
                <div class="progress-label-row">
                  <span>LEVEL ${data.user.level} PROGRESS</span>
                  <span>${data.user.xp} / ${data.user.xpNext} XP</span>
                </div>
                <div class="progress-bar-glow">
                  <div class="progress-fill-glow purple" style="width: ${(data.user.xp / data.user.xpNext) * 100}%;"></div>
                </div>
              </div>
            </div>
            
            <div class="text-center" style="padding: 15px; border-left: 1px solid rgba(255, 255, 255, 0.05);">
              <div class="stat-mega cyan">${data.scores.life}%</div>
              <div class="stat-desc">Life Mastery Score</div>
            </div>
          </div>
        </div>

        <!-- Mini Score Ring / Radar -->
        <div class="glass-card span-4 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-chart-radar text-purple"></i> SECTOR BALANCES</div>
          </div>
          <div style="height: 160px; display: flex; align-items: center; justify-content: center;">
            <canvas id="dash-radar-chart"></canvas>
          </div>
        </div>

        <!-- Life Matrix Stats -->
        <div class="glass-card span-4">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-heartbeat text-cyan"></i> HEALTH LOGS</div>
            <div class="card-action" onclick="UI.switchTab('health')">VIEW</div>
          </div>
          <div class="quick-stats-row">
            <div class="quick-stat-box" onclick="Database.logWater(250)">
              <div class="quick-stat-icon"><i class="fas fa-glass-water"></i></div>
              <div class="quick-stat-title">WATER</div>
              <div class="quick-stat-number">${totalWater} ml</div>
            </div>
            <div class="quick-stat-box" onclick="UI.openQuickLog('steps')">
              <div class="quick-stat-icon"><i class="fas fa-walking"></i></div>
              <div class="quick-stat-title">STEPS</div>
              <div class="quick-stat-number">${totalSteps}</div>
            </div>
          </div>
        </div>

        <div class="glass-card span-4 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-brain text-purple"></i> DEEP FOCUS</div>
            <div class="card-action" onclick="UI.switchTab('focus')">VIEW</div>
          </div>
          <div class="quick-stats-row">
            <div class="quick-stat-box">
              <div class="quick-stat-icon"><i class="fas fa-stopwatch"></i></div>
              <div class="quick-stat-title">TODAY'S WORK</div>
              <div class="quick-stat-number">${focusTime} hrs</div>
            </div>
            <div class="quick-stat-box">
              <div class="quick-stat-icon"><i class="fas fa-ban"></i></div>
              <div class="quick-stat-title">SCREEN TIME</div>
              <div class="quick-stat-number">${data.dopamine.today.phone}m</div>
            </div>
          </div>
        </div>

        <div class="glass-card span-4">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-coins text-cyan"></i> WEALTH STATUS</div>
            <div class="card-action" onclick="UI.switchTab('wealth')">VIEW</div>
          </div>
          <div class="quick-stats-row">
            <div class="quick-stat-box">
              <div class="quick-stat-icon"><i class="fas fa-chart-line"></i></div>
              <div class="quick-stat-title">INCOME</div>
              <div class="quick-stat-number">$${data.wealth.monthlyIncome}</div>
            </div>
            <div class="quick-stat-box" onclick="UI.openQuickLog('expense')">
              <div class="quick-stat-icon"><i class="fas fa-piggy-bank"></i></div>
              <div class="quick-stat-title">SAVINGS LOG</div>
              <div class="quick-stat-number">$${data.wealth.transactions.filter(t => t.type === 'Investment' || t.type === 'Savings').reduce((sum, t) => sum + Math.abs(t.amount), 0)}</div>
            </div>
          </div>
        </div>

        <!-- Priority tasks and Quick Daily Checklist -->
        <div class="glass-card span-6">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-list-check text-cyan"></i> TOP PRIORITY CHALLENGES</div>
            <div class="card-action" onclick="UI.switchTab('focus')">MANAGE</div>
          </div>
          <div class="hud-list" style="margin-top: 0;">
            ${data.work.tasks.slice(0, 4).map(task => `
              <div class="hud-list-item" style="border-left: 2px solid ${task.priority === 'High' ? 'var(--neon-red)' : task.priority === 'Medium' ? 'var(--neon-orange)' : 'var(--neon-cyan)'}">
                <div style="display: flex; gap: 10px; align-items: center;">
                  <i class="far ${task.done ? 'fa-check-circle text-green' : 'fa-circle text-cyan'}" style="cursor: pointer;" onclick="UI.toggleDashTask(${task.id})"></i>
                  <span style="text-decoration: ${task.done ? 'line-through' : 'none'}; opacity: ${task.done ? 0.5 : 1};">${task.text}</span>
                </div>
                <span class="badge-name" style="font-size:0.65rem; padding: 2px 6px; border:1px solid rgba(255,255,255,0.1); border-radius:3px;">${task.category}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Goals Status widget -->
        <div class="glass-card span-6 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-bullseye text-purple"></i> CORE GOAL TRACKER</div>
            <div class="card-action" onclick="UI.switchTab('goals')">MANAGE</div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 15px;">
            ${data.goals.slice(0, 3).map(goal => `
              <div class="progress-container" style="margin-top: 0;">
                <div class="progress-label-row">
                  <span>${goal.text}</span>
                  <span class="text-purple">${goal.progress}%</span>
                </div>
                <div class="progress-bar-glow">
                  <div class="progress-fill-glow purple" style="width: ${goal.progress}%;"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  templatePlanner(data) {
    return `
      <div class="dashboard-grid">
        <!-- Timeline Timeblocking -->
        <div class="glass-card span-7">
          <div class="card-header">
            <div class="card-title"><i class="far fa-clock text-cyan"></i> COMMAND TIMELINE (DAILY BLOCKING)</div>
          </div>
          <div class="timeblock-container">
            ${data.planner.schedule.map(slot => `
              <div class="timeblock-slot">
                <div class="timeblock-hour">${slot.hour}</div>
                <div class="timeblock-task ${slot.assigned ? 'assigned' : ''}">${slot.text}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Routines morning/evening checklists -->
        <div class="glass-card span-5 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-sun text-purple"></i> ROUTINE CHECKLISTS</div>
          </div>
          
          <h4 style="margin-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 4px; font-size: 0.95rem;" class="text-cyan">MORNING CHECKLIST</h4>
          <div class="hud-list" style="margin-top: 0; margin-bottom: 25px;">
            ${data.planner.morningChecklist.map((item, idx) => `
              <div class="hud-list-item" style="padding: 8px 12px; font-size: 0.95rem;">
                <span>${item.text}</span>
                <input type="checkbox" class="hud-checkbox" ${item.done ? 'checked' : ''} onchange="UI.toggleRoutine('morning', ${idx})">
              </div>
            `).join('')}
          </div>

          <h4 style="margin-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 4px; font-size: 0.95rem;" class="text-purple">EVENING CHECKLIST</h4>
          <div class="hud-list" style="margin-top: 0;">
            ${data.planner.eveningChecklist.map((item, idx) => `
              <div class="hud-list-item" style="padding: 8px 12px; font-size: 0.95rem;">
                <span>${item.text}</span>
                <input type="checkbox" class="hud-checkbox" ${item.done ? 'checked' : ''} onchange="UI.toggleRoutine('evening', ${idx})">
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Weekly & Monthly Strategy Planner -->
        <div class="glass-card span-12">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-compass text-cyan"></i> STRATEGIC PLANNER LOGS</div>
          </div>
          <div class="hud-btn-group" style="margin-bottom: 20px;">
            <button class="hud-btn" id="planner-btn-weekly">WEEKLY MISSION</button>
            <button class="hud-btn purple" id="planner-btn-monthly">MONTHLY DIRECTIVE</button>
            <button class="hud-btn green" id="planner-btn-yearly">YEARLY VISION</button>
          </div>
          <div id="planner-strategy-display" style="background: rgba(0,0,0,0.3); border: 1px solid rgba(0,243,255,0.1); border-radius: 8px; padding: 20px;">
            <h4 class="text-cyan" style="margin-bottom: 10px;">WEEKLY STRATEGY ROADMAP</h4>
            <p>1. Finish LIFE OS Supreme code bases and verify system loops. (XP Target: 500)</p>
            <p>2. Execute bench press progression cycle in workouts system. (Strength Target: 105kg)</p>
            <p>3. Restrict Dopamine phone usage to under 110m daily. (Cap Target: Strict)</p>
          </div>
        </div>
      </div>
    `;
  },

  templateHealth(data) {
    const latestWeight = data.health.metricsHistory[data.health.metricsHistory.length - 1]?.weight || 77.0;
    const latestFat = data.health.metricsHistory[data.health.metricsHistory.length - 1]?.fat || 12.0;
    
    // Macro totals today
    const totalCal = data.nutrition.mealsToday.reduce((sum, m) => sum + m.cal, 0);
    const totalProt = data.nutrition.mealsToday.reduce((sum, m) => sum + m.prot, 0);
    const totalCarb = data.nutrition.mealsToday.reduce((sum, m) => sum + m.carbs, 0);
    const totalFat = data.nutrition.mealsToday.reduce((sum, m) => sum + m.fats, 0);

    return `
      <div class="dashboard-grid">
        <!-- Health Command Dashboard -->
        <div class="glass-card span-4">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-heartbeat text-cyan"></i> HEALTH METRICS</div>
          </div>
          <div class="flex flex-col gap-10">
            <div class="mini-score-card">
              <span class="mini-score-label">CURRENT WEIGHT</span>
              <span class="mini-score-val cyan">${latestWeight} kg</span>
            </div>
            <div class="mini-score-card">
              <span class="mini-score-label">BODY FAT %</span>
              <span class="mini-score-val purple">${latestFat} %</span>
            </div>
            <div class="mini-score-card">
              <span class="mini-score-label">WATER INTAKE</span>
              <span class="mini-score-val cyan">${data.health.waterIntake} / ${data.health.waterTarget} ml</span>
            </div>
            <div class="mini-score-card">
              <span class="mini-score-label">STEPS COMPLETED</span>
              <span class="mini-score-val green">${data.health.stepsCount} / ${data.health.stepsTarget}</span>
            </div>
          </div>
        </div>

        <!-- Workout System -->
        <div class="glass-card span-8 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-dumbbell text-purple"></i> WORKOUT SYSTEM & PR TRACKER</div>
          </div>
          <div class="flex gap-20" style="flex-wrap: wrap;">
            <div style="flex: 1; min-width: 250px;">
              <h4 class="text-purple" style="margin-bottom: 10px;">LOG WORKOUT SESSION</h4>
              <form id="health-workout-form" style="display: flex; flex-direction: column; gap: 10px;">
                <input type="text" id="workout-type" class="hud-input" placeholder="Workout Routine (e.g. Push Day)" required>
                <input type="text" id="workout-pr" class="hud-input" placeholder="PR updates (e.g. Bench Press: 105kg x 5)">
                <button type="submit" class="hud-btn purple">LOG WORKOUT</button>
              </form>
            </div>
            
            <div style="flex: 1; min-width: 250px;">
              <h4 class="text-cyan" style="margin-bottom: 10px;">PERSONAL RECORDS (PRs)</h4>
              <div class="hud-list" style="margin-top: 0; max-height: 180px; overflow-y: auto;">
                ${data.workouts.prs.map(pr => `
                  <div class="hud-list-item" style="padding: 6px 12px; font-size: 0.9rem;">
                    <span>${pr.lift}</span>
                    <strong class="text-cyan">${pr.weight}</strong>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Nutrition Tracker -->
        <div class="glass-card span-6">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-apple-alt text-cyan"></i> NUTRITION SYSTEM</div>
          </div>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div>
              <h4 class="text-cyan" style="margin-bottom: 10px;">LOG MEAL</h4>
              <form id="health-meal-form" style="display: flex; flex-direction: column; gap: 8px;">
                <input type="text" id="meal-name" class="hud-input" placeholder="Meal Name" required>
                <input type="number" id="meal-cal" class="hud-input" placeholder="Calories (kcal)" required>
                <input type="number" id="meal-prot" class="hud-input" placeholder="Protein (g)" required>
                <input type="number" id="meal-carbs" class="hud-input" placeholder="Carbs (g)" required>
                <input type="number" id="meal-fats" class="hud-input" placeholder="Fats (g)" required>
                <button type="submit" class="hud-btn">LOG MEAL FUEL</button>
              </form>
            </div>
            
            <div>
              <h4 class="text-purple" style="margin-bottom: 10px;">MACRO TOTALS TODAY</h4>
              <div class="flex flex-col gap-10" style="margin-bottom: 15px;">
                <div class="progress-container" style="margin-top: 0;">
                  <div class="progress-label-row"><span>CALORIES (${totalCal} / ${data.nutrition.targets.cal} kcal)</span></div>
                  <div class="progress-bar-glow"><div class="progress-fill-glow" style="width: ${(totalCal / data.nutrition.targets.cal) * 100}%;"></div></div>
                </div>
                <div class="progress-container" style="margin-top: 0;">
                  <div class="progress-label-row"><span>PROTEIN (${totalProt} / ${data.nutrition.targets.prot} g)</span></div>
                  <div class="progress-bar-glow"><div class="progress-fill-glow purple" style="width: ${(totalProt / data.nutrition.targets.prot) * 100}%;"></div></div>
                </div>
                <div class="progress-container" style="margin-top: 0;">
                  <div class="progress-label-row"><span>CARBS (${totalCarb} / ${data.nutrition.targets.carbs} g)</span></div>
                  <div class="progress-bar-glow"><div class="progress-fill-glow green" style="width: ${(totalCarb / data.nutrition.targets.carbs) * 100}%;"></div></div>
                </div>
                <div class="progress-container" style="margin-top: 0;">
                  <div class="progress-label-row"><span>FATS (${totalFat} / ${data.nutrition.targets.fats} g)</span></div>
                  <div class="progress-bar-glow"><div class="progress-fill-glow orange" style="width: ${(totalFat / data.nutrition.targets.fats) * 100}%;"></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Meals list & Macros Pie Chart -->
        <div class="glass-card span-6 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-chart-pie text-purple"></i> DIET SHARDS & LOGS</div>
          </div>
          <div style="display: flex; gap: 20px; align-items: center; justify-content: space-between; flex-wrap: wrap;">
            <div style="width: 140px; height: 140px; display: flex; align-items: center; justify-content: center;">
              <canvas id="macro-pie-chart"></canvas>
            </div>
            <div style="flex: 1; min-width: 180px; max-height: 180px; overflow-y: auto;">
              <h4 style="font-size: 0.9rem; margin-bottom: 8px; color: var(--neon-purple);">MEALS CONSUMED TODAY</h4>
              <div class="hud-list" style="margin-top:0;">
                ${data.nutrition.mealsToday.map(meal => `
                  <div class="hud-list-item" style="padding: 6px 10px; font-size: 0.85rem;">
                    <span>${meal.name}</span>
                    <span class="text-cyan">${meal.cal} kcal</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  templateWealth(data) {
    return `
      <div class="dashboard-grid">
        <!-- Ledger Log & Add Expense Form -->
        <div class="glass-card span-5">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-receipt text-cyan"></i> FINANCIAL LEDGER ENTRY</div>
          </div>
          <form id="wealth-transaction-form" style="display: flex; flex-direction: column; gap: 12px;">
            <div class="hud-form-group">
              <label for="tx-desc">Context Description</label>
              <input type="text" id="tx-desc" class="hud-input" placeholder="e.g. AWS Cloud Invoice" required>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="hud-form-group">
                <label for="tx-type">Tx Type</label>
                <select id="tx-type" class="hud-select">
                  <option value="Expense">Expense</option>
                  <option value="Income">Income</option>
                  <option value="Investment">Investment</option>
                  <option value="Savings">Savings</option>
                </select>
              </div>
              <div class="hud-form-group">
                <label for="tx-category">Category</label>
                <select id="tx-category" class="hud-select">
                  <option value="Business">Business</option>
                  <option value="Personal">Personal</option>
                  <option value="Investments">Investments</option>
                  <option value="Lifestyle">Lifestyle</option>
                </select>
              </div>
            </div>

            <div class="hud-form-group">
              <label for="tx-amount">Dollar Amount ($)</label>
              <input type="number" id="tx-amount" class="hud-input" placeholder="0.00" step="0.01" required>
            </div>

            <button type="submit" class="hud-btn full-width">SECURELY COMMIT LEDGER</button>
          </form>
        </div>

        <!-- Ledger History -->
        <div class="glass-card span-7 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-history text-purple"></i> TRANSACTION ARCHIVES</div>
          </div>
          <div class="hud-table-wrapper" style="max-height: 250px; overflow-y: auto;">
            <table class="hud-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                ${data.wealth.transactions.map(t => `
                  <tr>
                    <td>${t.date}</td>
                    <td>${t.desc}</td>
                    <td>${t.category}</td>
                    <td class="${t.amount >= 0 ? 'text-green' : 'text-red'}">
                      $${Math.abs(t.amount).toFixed(2)}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Wealth projection & Idea capturing -->
        <div class="glass-card span-6">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-lightbulb text-cyan"></i> IDEA VAULT (STARTUP IDEAS)</div>
          </div>
          <form id="wealth-idea-form" style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 15px;">
            <input type="text" id="idea-text" class="hud-input" placeholder="New business or content concept..." required>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <select id="idea-category" class="hud-select">
                <option value="Startup">Startup Idea</option>
                <option value="Business">Business Boost</option>
                <option value="Content">Content Strategy</option>
                <option value="Product">Product Innovation</option>
              </select>
              <div class="flex items-center gap-10" style="background: rgba(0,0,0,0.3); border:1px solid rgba(0,243,255,0.1); border-radius:6px; padding:0 10px;">
                <span style="font-size:0.8rem; color:#64748b;">RATING:</span>
                <div class="star-rating" id="idea-star-input">
                  <i class="fas fa-star star-icon active" data-rating="1"></i>
                  <i class="fas fa-star star-icon active" data-rating="2"></i>
                  <i class="fas fa-star star-icon active" data-rating="3"></i>
                  <i class="fas fa-star star-icon active" data-rating="4"></i>
                  <i class="fas fa-star star-icon" data-rating="5"></i>
                </div>
              </div>
            </div>
            <button type="submit" class="hud-btn">CAPTURE CONCEPT</button>
          </form>

          <div class="hud-list" style="margin-top:0; max-height: 150px; overflow-y: auto;">
            ${data.ideas.map(idea => `
              <div class="hud-list-item" style="padding: 8px 12px; font-size: 0.9rem;">
                <div style="display:flex; flex-direction:column;">
                  <span>${idea.text}</span>
                  <small style="color:var(--neon-purple);">${idea.category}</small>
                </div>
                <div class="star-rating">
                  ${Array.from({ length: 5 }, (_, i) => `
                    <i class="fas fa-star" style="color: ${i < idea.rating ? 'var(--neon-orange)' : '#334155'}; font-size: 0.75rem;"></i>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Wealth analytics and chart -->
        <div class="glass-card span-6 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-chart-line text-purple"></i> WEALTH GROWTH & SAVINGS TREND</div>
          </div>
          <div style="height: 240px; display: flex; align-items: center; justify-content: center;">
            <canvas id="savings-bar-chart"></canvas>
          </div>
        </div>
      </div>
    `;
  },

  templateFocus(data) {
    const isTimerActive = window.FocusTimer && window.FocusTimer.active;
    const elapsedText = window.FocusTimer ? window.FocusTimer.getElapsedString() : "00:00:00";
    
    return `
      <div class="dashboard-grid">
        <!-- Deep Work Timer and stopwatch -->
        <div class="glass-card span-5" style="text-align: center; background: radial-gradient(circle, rgba(0, 243, 255, 0.05) 0%, transparent 70%);">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-stopwatch text-cyan"></i> DEEP WORK PULSE TIMELOCK</div>
          </div>
          
          <div class="stat-mega cyan" id="focus-clock-display" style="font-size: 3.5rem; letter-spacing: 0.05em; margin: 25px 0; font-family: monospace;">
            ${elapsedText}
          </div>
          
          <div class="hud-btn-group" style="justify-content: center; margin-bottom: 20px;">
            <button class="hud-btn ${isTimerActive ? 'red' : 'green'}" id="focus-timer-toggle-btn">
              <i class="fas ${isTimerActive ? 'fa-pause' : 'fa-play'}"></i>
              ${isTimerActive ? 'SUSPEND DEEP PULSE' : 'INITIATE FOCUS SESSION'}
            </button>
            
            <button class="hud-btn purple" id="focus-timer-reset-btn" style="${isTimerActive ? 'display:none;' : ''}">
              <i class="fas fa-rotate-left"></i> RESET
            </button>
          </div>

          <p style="font-size: 0.85rem; color: #64748b;">
            Locks out distractions. Synthesizes a subtle sub-harmonic frequency in sound mode.
          </p>
        </div>

        <!-- Business task dashboard manager -->
        <div class="glass-card span-7 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-list-check text-purple"></i> ACTIVE TASK DATABASE</div>
          </div>
          <form id="focus-task-form" style="display: flex; gap: 10px; margin-bottom: 15px;">
            <input type="text" id="task-text" class="hud-input" style="flex:1;" placeholder="Launch system diagnostics..." required>
            <select id="task-priority" class="hud-select" style="width: 110px;">
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <select id="task-category" class="hud-select" style="width: 120px;">
              <option value="Business">Business</option>
              <option value="Client">Client</option>
              <option value="Revenue">Revenue</option>
              <option value="Learning">Learning</option>
            </select>
            <button type="submit" class="hud-btn purple">ADD</button>
          </form>

          <div class="hud-list" style="margin-top:0; max-height: 240px; overflow-y: auto;">
            ${data.work.tasks.map(task => `
              <div class="hud-list-item" style="border-left: 2px solid ${task.priority === 'High' ? 'var(--neon-red)' : task.priority === 'Medium' ? 'var(--neon-orange)' : 'var(--neon-cyan)'}">
                <div style="display: flex; gap: 10px; align-items: center;">
                  <i class="far ${task.done ? 'fa-check-circle text-green' : 'fa-circle text-cyan'}" style="cursor: pointer;" onclick="UI.toggleFocusTask(${task.id})"></i>
                  <span style="text-decoration: ${task.done ? 'line-through' : 'none'}; opacity: ${task.done ? 0.5 : 1};">${task.text}</span>
                </div>
                <div style="display:flex; gap:8px; align-items:center;">
                  <span class="badge-name" style="font-size:0.65rem; border:1px solid rgba(255,255,255,0.1); border-radius:3px; padding:2px 6px;">${task.category}</span>
                  <i class="fas fa-trash text-red" style="font-size:0.8rem; cursor:pointer;" onclick="UI.deleteFocusTask(${task.id})"></i>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Dopamine Control Center -->
        <div class="glass-card span-6">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-ban text-cyan"></i> DOPAMINE LIMIT WARNING GAUGE</div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 18px;">
            ${Object.keys(data.dopamine.caps).map(key => {
              const capVal = data.dopamine.caps[key];
              const loggedVal = data.dopamine.today[key];
              const excess = loggedVal > capVal;
              const ratio = Math.min(100, (loggedVal / capVal) * 100);
              return `
                <div class="progress-container" style="margin-top: 0; padding: ${excess ? '6px' : '0'}; border: ${excess ? '1px solid var(--neon-red)' : 'none'}; border-radius: 6px; background: ${excess ? 'rgba(255,0,60,0.05)' : 'transparent'};">
                  <div class="progress-label-row">
                    <span class="${excess ? 'text-red' : ''}"><i class="fas fa-exclamation-triangle" style="display: ${excess ? 'inline' : 'none'}; margin-right: 5px;"></i>${key.toUpperCase()} USAGE</span>
                    <span class="${excess ? 'text-red' : ''}">${loggedVal} / ${capVal} mins</span>
                  </div>
                  <div class="progress-bar-glow">
                    <div class="progress-fill-glow ${excess ? 'red' : 'orange'}" style="width: ${ratio}%;"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Dopamine charts -->
        <div class="glass-card span-6 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-chart-bar text-purple"></i> DOPAMINE INDEX VISUAL</div>
          </div>
          <div style="height: 240px; display: flex; align-items: center; justify-content: center;">
            <canvas id="dopamine-bar-chart"></canvas>
          </div>
        </div>
      </div>
    `;
  },

  templateWisdom(data) {
    return `
      <div class="dashboard-grid">
        <!-- Journal reflection builder -->
        <div class="glass-card span-6">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-pen-fancy text-cyan"></i> JOURNAL REFLECTION GENERATOR</div>
          </div>
          <form id="wisdom-journal-form" style="display: flex; flex-direction: column; gap: 12px;">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="hud-form-group">
                <label for="journal-mood">Emotional State</label>
                <select id="journal-mood" class="hud-select">
                  <option value="Focused">Focused / Stoic</option>
                  <option value="Grateful">Grateful</option>
                  <option value="Fatigued">Fatigued / Recovering</option>
                  <option value="Restless">Restless / Driven</option>
                  <option value="Spiritual">Spiritual / Peaceful</option>
                </select>
              </div>
              <div class="hud-form-group">
                <label for="journal-wins">Daily Win Description</label>
                <input type="text" id="journal-wins" class="hud-input" placeholder="Key victory today" required>
              </div>
            </div>

            <div class="hud-form-group">
              <label for="journal-reflection">Spiritual & Life Reflections</label>
              <textarea id="journal-reflection" class="hud-textarea" placeholder="Identify mental frictions, lesson learned, or stoic reminders..." required></textarea>
            </div>

            <button type="submit" class="hud-btn full-width">SECURELY SEAL REFLECTION</button>
          </form>
        </div>

        <!-- Journal archives -->
        <div class="glass-card span-6 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-book text-purple"></i> REFLECTION VAULT HISTORY</div>
          </div>
          <div class="hud-list" style="margin-top: 0; max-height: 270px; overflow-y: auto;">
            ${data.journals.map(j => `
              <div class="hud-list-item" style="flex-direction: column; align-items: flex-start; gap: 8px;">
                <div class="flex justify-between full-width">
                  <strong class="text-cyan">${j.date}</strong>
                  <span class="badge-name text-purple" style="font-size:0.7rem;">${j.mood.toUpperCase()}</span>
                </div>
                <p style="font-size:0.9rem; margin-bottom: 4px;"><strong class="text-green">WIN:</strong> ${j.Win}</p>
                <p style="font-size:0.9rem; line-height: 1.35; color:#cbd5e1;">${j.reflection}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Knowledge Vault -->
        <div class="glass-card span-6">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-graduation-cap text-cyan"></i> KNOWLEDGE VAULT</div>
          </div>
          <form id="wisdom-knowledge-form" style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 15px;">
            <input type="text" id="knowledge-title" class="hud-input" placeholder="Book / Article Title" required>
            <input type="text" id="knowledge-author" class="hud-input" placeholder="Author / Source" required>
            <input type="text" id="knowledge-tags" class="hud-input" placeholder="Tags (comma separated)">
            <input type="text" id="knowledge-quote" class="hud-input" placeholder="Impactful quote...">
            <textarea id="knowledge-notes" class="hud-textarea" placeholder="Key mental models or takeaways..." required></textarea>
            <button type="submit" class="hud-btn">DIGEST INSIGHT</button>
          </form>

          <div class="hud-list" style="margin-top: 0; max-height: 150px; overflow-y: auto;">
            ${data.knowledge.map(k => `
              <div class="hud-list-item" style="flex-direction: column; align-items: flex-start; gap: 4px;">
                <div class="flex justify-between full-width">
                  <strong>${k.title}</strong>
                  <small style="color:var(--neon-cyan);">${k.author}</small>
                </div>
                <div style="display:flex; gap:5px;">
                  ${k.tags.map(tag => `<span style="font-size:0.6rem; background:rgba(255,255,255,0.05); padding:1px 4px; border-radius:3px;">${tag}</span>`).join('')}
                </div>
                <p style="font-size:0.85rem; font-style:italic; color:#94a3b8; margin-top:4px;">"${k.quote}"</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- SOP Library & Spirituality tracker -->
        <div class="glass-card span-6 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-pray text-purple"></i> SOP LIBRARY & SPIRIT STATS</div>
          </div>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div>
              <h4 class="text-purple" style="margin-bottom: 10px;">PERSONAL SOPs</h4>
              <div class="hud-list" style="margin-top:0; max-height: 180px; overflow-y: auto;">
                ${data.sops.map(sop => `
                  <div class="hud-list-item" style="padding: 6px 10px; font-size: 0.85rem;" onclick="UI.openSopModal('${sop.name}')">
                    <span>${sop.name}</span>
                    <i class="fas fa-external-link-alt text-purple" style="font-size:0.75rem;"></i>
                  </div>
                `).join('')}
              </div>
            </div>
            
            <div>
              <h4 class="text-cyan" style="margin-bottom: 10px;">LOG SPIRIT ACTIVITY</h4>
              <form id="wisdom-spirit-form" style="display: flex; flex-direction: column; gap: 10px;">
                <input type="number" id="spirit-meditation" class="hud-input" placeholder="Meditation (mins)" required>
                <input type="number" id="spirit-prayers" class="hud-input" placeholder="Prayers Logged" required>
                <input type="number" id="spirit-index" class="hud-input" placeholder="Mindfulness (0-100)" min="0" max="100" required>
                <button type="submit" class="hud-btn">LOG SPIRIT ACTION</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  templateGoals(data) {
    return `
      <div class="dashboard-grid">
        <!-- New Goal form -->
        <div class="glass-card span-5">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-plus text-cyan"></i> ENROLL LIFE MISSION</div>
          </div>
          <form id="goals-create-form" style="display: flex; flex-direction: column; gap: 15px;">
            <div class="hud-form-group">
              <label for="goal-text">Mission Statement</label>
              <input type="text" id="goal-text" class="hud-input" placeholder="e.g. Save $50,000 liquid capital" required>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
              <div class="hud-form-group">
                <label for="goal-target">Timeline Horizon</label>
                <select id="goal-target" class="hud-select">
                  <option value="Daily">Daily Target</option>
                  <option value="Weekly">Weekly Target</option>
                  <option value="Monthly">Monthly Horizon</option>
                  <option value="Annual">Annual Horizon</option>
                  <option value="Life">Life Directive</option>
                </select>
              </div>
              
              <div class="hud-form-group">
                <label for="goal-category">Core Sector</label>
                <select id="goal-category" class="hud-select">
                  <option value="Health">Health Sector</option>
                  <option value="Wealth">Wealth Sector</option>
                  <option value="Productivity">Productivity</option>
                  <option value="Discipline">Discipline</option>
                  <option value="Knowledge">Knowledge</option>
                </select>
              </div>
            </div>

            <button type="submit" class="hud-btn full-width">COMMENCE LIFE MISSION</button>
          </form>
        </div>

        <!-- Goals Progress Lists -->
        <div class="glass-card span-7 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-bullseye text-purple"></i> CORE DIRECTIVES OVERVIEW</div>
          </div>
          <div style="display: flex; flex-direction: column; gap: 15px; max-height: 380px; overflow-y: auto; padding-right: 5px;">
            ${data.goals.map(goal => `
              <div style="background: rgba(255,255,255,0.01); border:1px solid rgba(255,255,255,0.03); padding:15px; border-radius:8px;">
                <div class="flex justify-between items-center" style="margin-bottom: 8px;">
                  <span style="font-weight: 600;">${goal.text}</span>
                  <div style="display:flex; gap:10px; align-items:center;">
                    <span class="badge-name" style="font-size:0.65rem; border:1px solid var(--border-glass-purple); border-radius:3px; padding:1px 6px; color:var(--neon-purple);">${goal.target}</span>
                    <strong class="text-cyan">${goal.progress}%</strong>
                  </div>
                </div>
                
                <div class="flex items-center gap-10">
                  <div class="progress-bar-glow" style="flex: 1;">
                    <div class="progress-fill-glow purple" style="width: ${goal.progress}%;"></div>
                  </div>
                  <input type="range" class="hud-slider" style="width: 80px; accent-color: var(--neon-purple);" min="0" max="100" value="${goal.progress}" onchange="UI.adjustGoal(${goal.id}, this.value)">
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  },

  templateGamification(data) {
    return `
      <div class="dashboard-grid">
        <!-- Rewards Dashboard level -->
        <div class="glass-card span-8">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-shield-halved text-cyan"></i> COMMAND DIAGNOSTICS & XP MODULE</div>
          </div>
          <div class="flex items-center gap-20" style="flex-wrap: wrap;">
            <div style="flex: 1; min-width: 250px;">
              <h2 style="font-size: 2.2rem; margin-bottom: 5px;">LEVEL <span class="text-cyan">${data.user.level}</span></h2>
              <h4 style="color:#64748b; font-weight: 500; font-family: var(--font-body); font-size:1.1rem;">RANK DIRECTIVE: ${data.user.title}</h4>
              <p style="font-size: 0.95rem; margin-top: 10px;">Commander progress to level ${data.user.level + 1}:</p>
              <div class="progress-container" style="margin-top: 10px;">
                <div class="progress-label-row">
                  <span>${data.user.xp} / ${data.user.xpNext} XP</span>
                  <span class="text-cyan">${Math.round((data.user.xp / data.user.xpNext) * 100)}%</span>
                </div>
                <div class="progress-bar-glow">
                  <div class="progress-fill-glow purple" style="width: ${(data.user.xp / data.user.xpNext) * 100}%;"></div>
                </div>
              </div>
            </div>
            
            <div class="badges-grid" style="flex: 1; min-width: 250px; padding: 10px; background: rgba(0,0,0,0.2); border: 1px solid rgba(0,243,255,0.05); border-radius: 8px;">
              ${data.badges.map(badge => `
                <div class="badge-item ${badge.unlocked ? 'unlocked' : ''}" data-tooltip="${badge.desc}">
                  <div class="badge-icon">${badge.icon}</div>
                  <div class="badge-name">${badge.name}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Weekly score summaries -->
        <div class="glass-card span-4 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-calculator text-purple"></i> SCORE INDEXES</div>
          </div>
          <div class="flex flex-col gap-10">
            <div class="mini-score-card">
              <span class="mini-score-label">DAILY HARMONY SCORE</span>
              <span class="mini-score-val cyan">${data.scores.daily}%</span>
            </div>
            <div class="mini-score-card">
              <span class="mini-score-label">WEEKLY TARGET AVERAGE</span>
              <span class="mini-score-val purple">${data.scores.weekly}%</span>
            </div>
            <div class="mini-score-card">
              <span class="mini-score-label">MONTHLY TARGET AVERAGE</span>
              <span class="mini-score-val cyan">${data.scores.monthly}%</span>
            </div>
            <div class="mini-score-card">
              <span class="mini-score-label">GLOBAL LIFE STABILITY</span>
              <span class="mini-score-val purple">${data.scores.life}%</span>
            </div>
          </div>
        </div>

        <!-- Analytical radar charts -->
        <div class="glass-card span-12">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-chart-radar text-cyan"></i> LIFE MASTERY ANALYTICAL INDICES</div>
          </div>
          <div style="height: 300px; display: flex; align-items: center; justify-content: center;">
            <canvas id="analytics-radar-chart" style="max-height: 280px; max-width: 500px;"></canvas>
          </div>
        </div>
      </div>
    `;
  },

  templateSystem(data) {
    return `
      <div class="dashboard-grid">
        <!-- Profile Customization -->
        <div class="glass-card span-6">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-user-cog text-cyan"></i> USER COMMANDER SETTINGS</div>
          </div>
          <form id="system-profile-form" style="display: flex; flex-direction: column; gap: 15px;">
            <div class="hud-form-group">
              <label for="profile-name">Commander Name</label>
              <input type="text" id="profile-name" class="hud-input" value="${data.user.name}" required>
            </div>
            
            <div class="hud-form-group">
              <label for="profile-title">Active Rank Title</label>
              <input type="text" id="profile-title" class="hud-input" value="${data.user.title}" required>
            </div>

            <button type="submit" class="hud-btn">APPLY COMMANDER PROFILE</button>
          </form>
        </div>

        <!-- DB Operations Sync / Backup -->
        <div class="glass-card span-6 purple-glow">
          <div class="card-header">
            <div class="card-title"><i class="fas fa-sync text-purple"></i> QUANTUM DB CONTROL & BACKUP</div>
          </div>
          <div class="flex flex-col gap-20">
            <div>
              <h4 style="margin-bottom:8px; font-size:0.95rem;" class="text-cyan">LOCAL FILE SYNC</h4>
              <p style="font-size:0.85rem; margin-bottom:12px;">Export database status as text shard, or upload a JSON backup file to overwrite local state.</p>
              
              <div class="hud-btn-group">
                <button class="hud-btn" id="db-btn-export">EXPORT SHARD</button>
                <button class="hud-btn purple" id="db-btn-import-trigger">RESTORE BACKUP</button>
                <input type="file" id="db-input-file" class="hidden" accept=".json">
              </div>
            </div>
            
            <div style="border-top:1px solid rgba(255,255,255,0.05); padding-top:15px;">
              <h4 style="margin-bottom:8px; font-size:0.95rem; color:var(--neon-red);">DESTRUCTIVE PROTOCOL</h4>
              <p style="font-size:0.85rem; margin-bottom:12px;">Completely wipe database records inside localStorage and boot with seed configs.</p>
              <button class="hud-btn red" id="db-btn-reset">WIPE ALL METRICS</button>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  // ==========================================
  // VIEW SWITCH ROUTER
  // ==========================================
  switchTab(panelId) {
    if (window.SoundManager) {
      window.SoundManager.playTacticalClick();
    }

    const items = document.querySelectorAll(".nav-item");
    const panels = document.querySelectorAll(".app-panel");

    items.forEach(item => item.classList.remove("active"));
    panels.forEach(panel => {
      panel.classList.remove("active");
      panel.style.display = "none";
    });

    const activeItem = document.querySelector(`.nav-item[data-panel="${panelId}"]`);
    const activePanel = document.getElementById(`panel-${panelId}`);

    if (activeItem) activeItem.classList.add("active");
    
    if (activePanel) {
      activePanel.style.display = "block";
      // Tiny delay to let browser reflow and play opacity transitions
      setTimeout(() => {
        activePanel.classList.add("active");
      }, 50);
    }

    // Render fresh page contents
    this.renderPanel(panelId);
  },

  // ==========================================
  // QUICK ADD DIALOGS
  // ==========================================
  openQuickLog(metricType) {
    if (window.SoundManager) {
      window.SoundManager.playClick();
    }
    const modal = document.getElementById("modal-quick-log");
    const select = document.getElementById("quick-log-select");
    if (!modal || !select) return;

    select.value = metricType;
    this.updateQuickLogLabels(metricType);

    modal.classList.add("active");
  },

  updateQuickLogLabels(type) {
    const descGroup = document.getElementById("quick-log-desc-label");
    const descInp = document.getElementById("quick-log-desc");
    const valLabel = document.getElementById("quick-log-val-label");
    const valInp = document.getElementById("quick-log-val");
    const dopamineSelectGroup = document.getElementById("quick-log-dopamine-type-group");

    dopamineSelectGroup.style.display = "none";

    switch(type) {
      case 'water':
        descInp.value = "Mineral Hydration";
        valLabel.innerText = "Water Intake Volume (ml)";
        valInp.value = "250";
        break;
      case 'steps':
        descInp.value = "Cardio Steps Log";
        valLabel.innerText = "Steps Counted";
        valInp.value = "1500";
        break;
      case 'deepwork':
        descInp.value = "Focus Deep Hour Session";
        valLabel.innerText = "Hours Logged";
        valInp.value = "1.5";
        break;
      case 'expense':
        descInp.value = "Personal Transaction";
        valLabel.innerText = "Dollars Expended ($)";
        valInp.value = "20";
        break;
      case 'income':
        descInp.value = "Income Payout";
        valLabel.innerText = "Dollars Received ($)";
        valInp.value = "500";
        break;
      case 'dopamine':
        dopamineSelectGroup.style.display = "block";
        descInp.value = "Distraction session";
        valLabel.innerText = "Minutes logged";
        valInp.value = "15";
        break;
    }
  },

  submitQuickLog() {
    const typeSelect = document.getElementById("quick-log-select").value;
    const desc = document.getElementById("quick-log-desc").value || "Quick Log";
    const value = parseFloat(document.getElementById("quick-log-val").value) || 0;
    
    if (value <= 0) return;

    if (window.SoundManager) {
      window.SoundManager.playAuthSuccess();
    }

    switch(typeSelect) {
      case 'water':
        Database.logWater(value);
        break;
      case 'steps':
        Database.logSteps(value);
        break;
      case 'deepwork':
        Database.logDeepWork(value);
        break;
      case 'expense':
        Database.addExpense(desc, 'Expense', 'Personal', value);
        break;
      case 'income':
        Database.addExpense(desc, 'Income', 'Business', value);
        break;
      case 'dopamine':
        const dopType = document.getElementById("quick-log-dopamine-type").value;
        Database.logDopamine(dopType, value);
        break;
    }

    // Close modal
    document.getElementById("modal-quick-log").classList.remove("active");

    // Re-render current view to reflect changes immediately
    const activePanel = document.querySelector(".nav-item.active")?.getAttribute("data-panel") || "dashboard";
    this.renderPanel(activePanel);
  },

  // ==========================================
  // EVENT BINDINGS FOR MODULES
  // ==========================================

  // Dashboard specific
  toggleDashTask(id) {
    const task = Database.data.work.tasks.find(t => t.id === id);
    if (!task) return;
    task.done = !task.done;
    if (task.done) {
      Database.addXP(40, `TASK SHARD CLEARED: ${task.text}`);
    } else {
      Database.addXP(-40, `REVERTED TASK STATE`);
    }
    Database.save();
    this.renderPanel('dashboard');
  },

  // Planner specific
  bindPlannerEvents() {
    // Setup strategic planning logging tab
    const wBtn = document.getElementById("planner-btn-weekly");
    const mBtn = document.getElementById("planner-btn-monthly");
    const yBtn = document.getElementById("planner-btn-yearly");
    const dis = document.getElementById("planner-strategy-display");

    if (wBtn && dis) {
      wBtn.addEventListener("click", () => {
        if (window.SoundManager) window.SoundManager.playClick();
        dis.innerHTML = `
          <h4 class="text-cyan" style="margin-bottom: 10px;">WEEKLY STRATEGY ROADMAP</h4>
          <p>1. Finish LIFE OS Supreme code bases and verify system loops. (XP Target: 500)</p>
          <p>2. Execute bench press progression cycle in workouts system. (Strength Target: 105kg)</p>
          <p>3. Restrict Dopamine phone usage to under 110m daily. (Cap Target: Strict)</p>
        `;
      });
    }
    if (mBtn && dis) {
      mBtn.addEventListener("click", () => {
        if (window.SoundManager) window.SoundManager.playClick();
        dis.innerHTML = `
          <h4 class="text-purple" style="margin-bottom: 10px;">MONTHLY OBJECTIVES SHEETS</h4>
          <p>1. Increase total liquid investment profile by $3,000 via high deep work. (Wealth Target)</p>
          <p>2. Maintain 85% sleep hydration consistency average index. (Health Target)</p>
          <p>3. Read 3 philosophical frameworks in Stoic Vault. (Knowledge Target)</p>
        `;
      });
    }
    if (yBtn && dis) {
      yBtn.addEventListener("click", () => {
        if (window.SoundManager) window.SoundManager.playClick();
        dis.innerHTML = `
          <h4 class="text-green" style="margin-bottom: 10px;">YEARLY MACRO MISSION DIRECTIVES</h4>
          <p>1. Complete 1500 Focus deep work modules logged. (Discipline Target)</p>
          <p>2. Launch business infrastructure and reach 60% operational automation. (SOP Target)</p>
          <p>3. Level up to Master Rank 12 on Commander XP Scale. (XP Gamification Target)</p>
        `;
      });
    }
  },

  toggleRoutine(type, idx) {
    const data = Database.data;
    const checklist = type === 'morning' ? data.planner.morningChecklist : data.planner.eveningChecklist;
    
    checklist[idx].done = !checklist[idx].done;
    
    if (checklist[idx].done) {
      Database.addXP(20, `ROUTINE SHARD ACCOMPLISHED`);
      if (window.SoundManager) window.SoundManager.playClick();
    } else {
      Database.addXP(-20, `ROUTINE RESET`);
    }
    
    Database.save();
    this.renderPanel('planner');
  },

  // Health specific
  bindHealthEvents() {
    const wForm = document.getElementById("health-workout-form");
    if (wForm) {
      wForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const type = document.getElementById("workout-type").value;
        const pr = document.getElementById("workout-pr").value;
        
        Database.addWorkoutLog(type, pr);
        
        document.getElementById("workout-type").value = "";
        document.getElementById("workout-pr").value = "";
        
        this.renderPanel('health');
      });
    }

    const mForm = document.getElementById("health-meal-form");
    if (mForm) {
      mForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("meal-name").value;
        const cal = document.getElementById("meal-cal").value;
        const prot = document.getElementById("meal-prot").value;
        const carbs = document.getElementById("meal-carbs").value;
        const fats = document.getElementById("meal-fats").value;

        Database.addMealLog(name, cal, prot, carbs, fats);

        wForm.reset();
        this.renderPanel('health');
      });
    }
  },

  initHealthCharts(data) {
    // Generate macros doughnut/pie chart using Chart.js
    const canvas = document.getElementById("macro-pie-chart");
    if (!canvas) return;

    const totalProt = data.nutrition.mealsToday.reduce((sum, m) => sum + m.prot, 0) * 4;
    const totalCarb = data.nutrition.mealsToday.reduce((sum, m) => sum + m.carbs, 0) * 4;
    const totalFat = data.nutrition.mealsToday.reduce((sum, m) => sum + m.fats, 0) * 9;

    const ctx = canvas.getContext("2d");
    this.charts.macroPie = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Protein', 'Carbs', 'Fats'],
        datasets: [{
          data: [totalProt || 1, totalCarb || 1, totalFat || 1],
          backgroundColor: ['#bd00ff', '#39ff14', '#ff6c00'],
          borderColor: 'rgba(5, 8, 15, 0.9)',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }
        },
        cutout: '65%'
      }
    });
  },

  // Wealth specific
  bindWealthEvents() {
    const tForm = document.getElementById("wealth-transaction-form");
    if (tForm) {
      tForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const desc = document.getElementById("tx-desc").value;
        const type = document.getElementById("tx-type").value;
        const cat = document.getElementById("tx-category").value;
        const amt = document.getElementById("tx-amount").value;

        Database.addExpense(desc, type, cat, amt);
        tForm.reset();
        this.renderPanel('wealth');
      });
    }

    const iForm = document.getElementById("wealth-idea-form");
    if (iForm) {
      iForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = document.getElementById("idea-text").value;
        const cat = document.getElementById("idea-category").value;
        const rating = parseInt(document.querySelector("#idea-star-input .star-icon.active:last-of-type")?.getAttribute("data-rating")) || 3;

        Database.data.ideas.unshift({
          text: text,
          category: cat,
          rating: rating,
          status: "Draft"
        });
        Database.addXP(50, `CAPTURED BUSINESS IDEA`);
        
        iForm.reset();
        this.renderPanel('wealth');
      });

      // Bind idea rating click selector inside capturing form
      const stars = document.querySelectorAll("#idea-star-input .star-icon");
      stars.forEach(star => {
        star.addEventListener("click", () => {
          if (window.SoundManager) window.SoundManager.playClick();
          const rating = parseInt(star.getAttribute("data-rating"));
          stars.forEach((s, idx) => {
            if (idx < rating) {
              s.classList.add("active");
            } else {
              s.classList.remove("active");
            }
          });
        });
      });
    }
  },

  initWealthCharts(data) {
    const canvas = document.getElementById("savings-bar-chart");
    if (!canvas) return;

    // Filter last 5 days transaction histories
    const tx = data.wealth.transactions.slice(0, 5).reverse();
    const labels = tx.map(t => t.date);
    const amounts = tx.map(t => t.amount);

    const ctx = canvas.getContext("2d");
    this.charts.savingsBar = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels.length > 0 ? labels : ['06/12', '06/13', '06/14', '06/15'],
        datasets: [{
          label: 'Transaction Amount ($)',
          data: amounts.length > 0 ? amounts : [1200, -80, -1200, 450],
          backgroundColor: amounts.map(val => val >= 0 ? 'rgba(57, 255, 20, 0.45)' : 'rgba(255, 0, 60, 0.45)'),
          borderColor: amounts.map(val => val >= 0 ? '#39ff14' : '#ff003c'),
          borderWidth: 1.5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { color: 'rgba(255, 255, 255, 0.03)' }, ticks: { color: '#94a3b8' } },
          y: { grid: { color: 'rgba(255, 255, 255, 0.03)' }, ticks: { color: '#94a3b8' } }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  },

  // Focus specific
  bindFocusEvents() {
    // Stopwatch focus timer trigger button
    const playBtn = document.getElementById("focus-timer-toggle-btn");
    const rstBtn = document.getElementById("focus-timer-reset-btn");

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (!window.FocusTimer) return;
        
        window.FocusTimer.toggle();
        this.renderPanel('focus');
      });
    }
    if (rstBtn) {
      rstBtn.addEventListener("click", () => {
        if (!window.FocusTimer) return;
        window.FocusTimer.reset();
        this.renderPanel('focus');
      });
    }

    // Active Focus tasks forms
    const fForm = document.getElementById("focus-task-form");
    if (fForm) {
      fForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = document.getElementById("task-text").value;
        const pri = document.getElementById("task-priority").value;
        const cat = document.getElementById("task-category").value;

        Database.data.work.tasks.unshift({
          id: Date.now(),
          text: text,
          priority: pri,
          category: cat,
          done: false
        });
        Database.addXP(40, `COMMITTED PROJECT TASK`);
        
        fForm.reset();
        this.renderPanel('focus');
      });
    }
  },

  toggleFocusTask(id) {
    const task = Database.data.work.tasks.find(t => t.id === id);
    if (!task) return;
    
    task.done = !task.done;
    if (task.done) {
      Database.addXP(40, `TASK SHARD CLEARED: ${task.text}`);
      if (window.SoundManager) window.SoundManager.playAuthSuccess();
    } else {
      Database.addXP(-40, `REVERTED TASK STATE`);
      if (window.SoundManager) window.SoundManager.playClick();
    }
    
    Database.save();
    this.renderPanel('focus');
  },

  deleteFocusTask(id) {
    if (window.SoundManager) window.SoundManager.playClick();
    Database.data.work.tasks = Database.data.work.tasks.filter(t => t.id !== id);
    Database.save();
    this.renderPanel('focus');
  },

  initFocusCharts(data) {
    const canvas = document.getElementById("dopamine-bar-chart");
    if (!canvas) return;

    const keys = Object.keys(data.dopamine.caps);
    const capped = keys.map(k => data.dopamine.caps[k]);
    const logged = keys.map(k => data.dopamine.today[k]);

    const ctx = canvas.getContext("2d");
    this.charts.dopamineBar = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: keys.map(k => k.toUpperCase()),
        datasets: [
          {
            label: 'Logged usage (min)',
            data: logged,
            backgroundColor: 'rgba(255, 108, 0, 0.55)',
            borderColor: '#ff6c00',
            borderWidth: 1.5
          },
          {
            label: 'Threshold Cap (min)',
            data: capped,
            backgroundColor: 'rgba(0, 243, 255, 0.15)',
            borderColor: '#00f3ff',
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: { grid: { color: 'rgba(255, 255, 255, 0.03)' }, ticks: { color: '#94a3b8' } },
          y: { grid: { color: 'rgba(255, 255, 255, 0.03)' }, ticks: { color: '#94a3b8' } }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  },

  // Wisdom/SOPs/Journal specific
  bindWisdomEvents() {
    const jForm = document.getElementById("wisdom-journal-form");
    if (jForm) {
      jForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const mood = document.getElementById("journal-mood").value;
        const wins = document.getElementById("journal-wins").value;
        const reflection = document.getElementById("journal-reflection").value;

        Database.logJournal(mood, wins, reflection);
        jForm.reset();
        this.renderPanel('wisdom');
      });
    }

    const kForm = document.getElementById("wisdom-knowledge-form");
    if (kForm) {
      kForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.getElementById("knowledge-title").value;
        const author = document.getElementById("knowledge-author").value;
        const tags = document.getElementById("knowledge-tags").value;
        const quote = document.getElementById("knowledge-quote").value;
        const notes = document.getElementById("knowledge-notes").value;

        Database.addKnowledgeNote(title, author, tags, notes, quote);
        kForm.reset();
        this.renderPanel('wisdom');
      });
    }

    const sForm = document.getElementById("wisdom-spirit-form");
    if (sForm) {
      sForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const med = document.getElementById("spirit-meditation").value;
        const prayer = document.getElementById("spirit-prayers").value;
        const index = document.getElementById("spirit-index").value;

        Database.logSpirituality(med, prayer, index);
        sForm.reset();
        this.renderPanel('wisdom');
      });
    }
  },

  openSopModal(name) {
    if (window.SoundManager) window.SoundManager.playClick();
    const sop = Database.data.sops.find(s => s.name === name);
    if (!sop) return;

    // We can show it as a beautiful alert message or alert dialog
    alert(`[SOP INSTRUCTIONS]: ${sop.name.toUpperCase()}\n\n` + sop.checklist.map((item, idx) => `[ ] Step ${idx+1}: ${item}`).join('\n'));
  },

  // Goals specific
  bindGoalsEvents() {
    const gForm = document.getElementById("goals-create-form");
    if (gForm) {
      gForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = document.getElementById("goal-text").value;
        const horizon = document.getElementById("goal-target").value;
        const category = document.getElementById("goal-category").value;

        Database.addGoal(text, horizon, category);
        gForm.reset();
        this.renderPanel('goals');
      });
    }
  },

  adjustGoal(id, value) {
    Database.updateGoalProgress(id, value);
    
    // Refresh to check if level up chimes should render
    this.renderPanel('goals');
  },

  // Gamification analytical indices radar charts
  initGamificationCharts(data) {
    const canvas = document.getElementById("analytics-radar-chart");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    this.charts.analyticsRadar = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['Health', 'Wealth', 'Productivity', 'Knowledge', 'Discipline', 'Spirituality'],
        datasets: [{
          label: 'Capability Index',
          data: [
            data.scores.health || 50,
            data.scores.wealth || 50,
            data.scores.productivity || 50,
            data.scores.knowledge || 50,
            data.scores.discipline || 50,
            data.scores.spirituality || 50
          ],
          backgroundColor: 'rgba(0, 243, 255, 0.1)',
          borderColor: '#00f3ff',
          pointBackgroundColor: '#bd00ff',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            angleLines: { color: 'rgba(255, 255, 255, 0.05)' },
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            pointLabels: { color: '#e2e8f0', font: { size: 12, family: 'Orbitron' } },
            ticks: { display: false }
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  },

  initDashboardCharts(data) {
    const canvas = document.getElementById("dash-radar-chart");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    this.charts.dashRadar = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: ['Hlt', 'Wth', 'Prd', 'Knw', 'Dis', 'Spr'],
        datasets: [{
          data: [
            data.scores.health || 50,
            data.scores.wealth || 50,
            data.scores.productivity || 50,
            data.scores.knowledge || 50,
            data.scores.discipline || 50,
            data.scores.spirituality || 50
          ],
          backgroundColor: 'rgba(189, 0, 255, 0.07)',
          borderColor: '#bd00ff',
          pointBackgroundColor: '#00f3ff',
          borderWidth: 1.5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            angleLines: { color: 'rgba(255, 255, 255, 0.04)' },
            grid: { color: 'rgba(255, 255, 255, 0.04)' },
            pointLabels: { color: '#94a3b8', font: { size: 10 } },
            ticks: { display: false }
          }
        },
        plugins: {
          legend: { display: false }
        }
      }
    });
  },

  bindGamificationEvents() {
    // Badges tooltip or custom pop triggers can be added
  },

  // System Sync events
  bindSystemEvents() {
    const pForm = document.getElementById("system-profile-form");
    if (pForm) {
      pForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("profile-name").value;
        const title = document.getElementById("profile-title").value;

        Database.data.user.name = name;
        Database.data.user.title = title;
        Database.save();
        Database.refreshHUD();
        
        if (window.SoundManager) window.SoundManager.playAuthSuccess();
        this.renderPanel('system');
      });
    }

    const expBtn = document.getElementById("db-btn-export");
    if (expBtn) {
      expBtn.addEventListener("click", () => {
        if (window.SoundManager) window.SoundManager.playClick();
        const json = Database.exportDB();
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `life_os_supreme_backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
      });
    }

    const impTrigger = document.getElementById("db-btn-import-trigger");
    const fileInp = document.getElementById("db-input-file");
    
    if (impTrigger && fileInp) {
      impTrigger.addEventListener("click", () => {
        if (window.SoundManager) window.SoundManager.playClick();
        fileInp.click();
      });
      
      fileInp.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (event) => {
          const content = event.target.result;
          const ok = Database.importDB(content);
          if (ok) {
            if (window.SoundManager) window.SoundManager.playAuthSuccess();
            alert("COMMANDER: Database successfully restored from shard file!");
            this.switchTab('dashboard');
          } else {
            if (window.SoundManager) window.SoundManager.playAlert();
            alert("ERROR: Shard file corrupted or invalid format!");
          }
        };
        reader.readAsText(file);
      });
    }

    const rstBtn = document.getElementById("db-btn-reset");
    if (rstBtn) {
      rstBtn.addEventListener("click", () => {
        if (window.SoundManager) window.SoundManager.playAlert();
        if (confirm("PROTOCOL RED ALERT: Are you absolutely certain you want to destroy all local database metrics? This cannot be undone.")) {
          Database.reset();
          if (window.SoundManager) window.SoundManager.playAuthSuccess();
          this.switchTab('dashboard');
        }
      });
    }
  }
};

window.UI = UI;
