import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import confetti from "canvas-confetti";

// --- TYPES ---
export interface User {
  name: string;
  title: string;
  level: number;
  xp: number;
  xpNext: number;
  streak: number;
  avatar: string;
  currentFocus: string;
  todayMission: string;
}

export interface Scores {
  daily: number;
  weekly: number;
  monthly: number;
  life: number;
  health: number;
  wealth: number;
  productivity: number;
  knowledge: number;
  discipline: number;
  spirituality: number;
}

export interface Habit {
  id: number;
  name: string;
  category: string;
  freq: string;
  streak: number;
  history: string[];
  completedToday: boolean;
}

export interface ScheduleItem {
  hour: string;
  text: string;
  assigned: boolean;
}

export interface ChecklistItem {
  text: string;
  done: boolean;
}

export interface Planner {
  schedule: ScheduleItem[];
  morningChecklist: ChecklistItem[];
  eveningChecklist: ChecklistItem[];
}

export interface DeepWorkSession {
  date: string;
  hours: number;
}

export interface TaskItem {
  id: number;
  text: string;
  done: boolean;
  priority: string;
  category: string;
}

export interface Work {
  deepWorkSessions: DeepWorkSession[];
  tasks: TaskItem[];
  deepWorkTotal: number;
}

export interface Supplement {
  name: string;
  taken: boolean;
}

export interface MetricHistoryItem {
  date: string;
  weight: number;
  fat: number;
  water: number;
}

export interface Health {
  waterIntake: number;
  waterTarget: number;
  sleepHours: number;
  stepsCount: number;
  stepsTarget: number;
  supplements: Supplement[];
  metricsHistory: MetricHistoryItem[];
}

export interface WorkoutHistoryItem {
  date: string;
  type: string;
  pr?: string;
}

export interface PersonalRecord {
  lift: string;
  weight: string;
  date: string;
}

export interface Workouts {
  history: WorkoutHistoryItem[];
  prs: PersonalRecord[];
}

export interface Meal {
  time: string;
  name: string;
  cal: number;
  prot: number;
  carbs: number;
  fats: number;
}

export interface NutritionTargets {
  cal: number;
  prot: number;
  carbs: number;
  fats: number;
}

export interface Nutrition {
  mealsToday: Meal[];
  targets: NutritionTargets;
}

export interface DopamineCaps {
  phone: number;
  social: number;
  youtube: number;
  netflix: number;
}

export interface DopamineToday {
  phone: number;
  social: number;
  youtube: number;
  netflix: number;
  [key: string]: number; // for index access
}

export interface Dopamine {
  caps: DopamineCaps;
  today: DopamineToday;
}

export interface Transaction {
  date: string;
  desc: string;
  type: "Income" | "Expense" | "Investment";
  category: string;
  amount: number;
}

export interface Wealth {
  transactions: Transaction[];
  monthlyIncome: number;
  monthlySavingsTarget: number;
}

export interface Goal {
  id: number;
  text: string;
  target: "Daily" | "Weekly" | "Monthly" | "Annual" | "Life";
  progress: number;
  category: string;
}

export interface KnowledgeNote {
  title: string;
  author: string;
  tags: string[];
  note: string;
  quote?: string;
}

export interface SOP {
  name: string;
  category: string;
  checklist: string[];
}

export interface Idea {
  text: string;
  category: string;
  rating: number;
  status: string;
}

export interface JournalEntry {
  date: string;
  mood: string;
  Win: string;
  reflection: string;
}

export interface Spirituality {
  meditationTotal: number;
  prayerCount: number;
  mindfulnessIndex: number;
}

export interface Badge {
  id: string;
  name: string;
  desc: string;
  icon: string;
  unlocked: boolean;
}

export interface OSState {
  // --- STATE DATA ---
  user: User;
  scores: Scores;
  habits: Habit[];
  planner: Planner;
  work: Work;
  health: Health;
  workouts: Workouts;
  nutrition: Nutrition;
  dopamine: Dopamine;
  wealth: Wealth;
  goals: Goal[];
  knowledge: KnowledgeNote[];
  sops: SOP[];
  ideas: Idea[];
  journals: JournalEntry[];
  spirituality: Spirituality;
  badges: Badge[];
  supabaseUrl: string;
  supabaseAnonKey: string;
  activePanel: string;
  xpAlerts: { id: number; amount: string | number; reason: string }[];

  // --- ACTIONS ---
  setActivePanel: (panel: string) => void;
  updateFocus: (text: string) => void;
  updateMission: (text: string) => void;
  logWater: (ml: number) => void;
  logSteps: (count: number) => void;
  completeHabit: (id: number, isCompleted: boolean) => void;
  addHabit: (name: string, category: string, freq: string) => void;
  toggleMorningChecklist: (index: number) => void;
  toggleEveningChecklist: (index: number) => void;
  toggleSupplement: (index: number) => void;
  toggleTask: (id: number) => void;
  addTask: (text: string, priority: string, category: string) => void;
  logDeepWork: (hours: number) => void;
  logDopamine: (item: keyof DopamineCaps, mins: number) => void;
  addExpense: (desc: string, type: "Income" | "Expense" | "Investment", category: string, amount: number) => void;
  addGoal: (text: string, target: Goal["target"], category: string) => void;
  updateGoalProgress: (id: number, progress: number) => void;
  addKnowledgeNote: (title: string, author: string, tags: string, note: string, quote?: string) => void;
  addWorkoutLog: (type: string, pr?: string) => void;
  addMealLog: (name: string, cal: number, prot: number, carbs: number, fats: number) => void;
  logJournal: (mood: string, wins: string, reflection: string) => void;
  logSpirituality: (meditationMins: number, prayers: number, mindfulnessIdx: number) => void;
  addXP: (amount: number, reason: string) => void;
  clearXpAlert: (id: number) => void;
  setSupabaseConfig: (url: string, key: string) => void;
  recalculateAllScores: () => void;
  reset: () => void;
  importDB: (jsonString: string) => boolean;
}

// --- SEED DEFAULT DATA ---
const defaultData = {
  user: {
    name: "Commander Phoenix",
    title: "Dominus of Discipline",
    level: 4,
    xp: 2650,
    xpNext: 5000,
    streak: 8,
    avatar: "neutral",
    currentFocus: "Architecting Ascension OS client layer",
    todayMission: "Integrate premium Zustand metrics store with zero clutter",
  },
  scores: {
    daily: 82,
    weekly: 79,
    monthly: 85,
    life: 81,
    health: 78,
    wealth: 80,
    productivity: 82,
    knowledge: 65,
    discipline: 88,
    spirituality: 81,
  },
  habits: [
    { id: 1, name: "Wake up at 5:00 AM", category: "Discipline", freq: "Daily", streak: 8, history: ["2026-06-15", "2026-06-14"], completedToday: false },
    { id: 2, name: "30-min Deep Meditation", category: "Spirituality", freq: "Daily", streak: 5, history: ["2026-06-15", "2026-06-14"], completedToday: false },
    { id: 3, name: "Track Nutrition & Macros", category: "Health", freq: "Daily", streak: 12, history: ["2026-06-15", "2026-06-14"], completedToday: false },
    { id: 4, name: "Log Daily Expenses", category: "Wealth", freq: "Daily", streak: 4, history: ["2026-06-15"], completedToday: false },
    { id: 5, name: "Read 15 Pages (Knowledge)", category: "Knowledge", freq: "Daily", streak: 6, history: ["2026-06-15"], completedToday: false }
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
    waterIntake: 1250,
    waterTarget: 4000,
    sleepHours: 7.8,
    stepsCount: 6400,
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
    ],
    targets: { cal: 2500, prot: 175, carbs: 200, fats: 75 }
  },
  dopamine: {
    caps: { phone: 120, social: 45, youtube: 60, netflix: 60 },
    today: { phone: 55, social: 22, youtube: 30, netflix: 0 }
  },
  wealth: {
    transactions: [
      { date: "2026-06-10", desc: "Contractor Payout", type: "Income" as const, category: "Business", amount: 4800 },
      { date: "2026-06-11", desc: "AWS Server Hosting", type: "Expense" as const, category: "Business", amount: -150 },
      { date: "2026-06-12", desc: "ETF Investment Block", type: "Investment" as const, category: "Investments", amount: -1500 },
      { date: "2026-06-14", desc: "Luxury Gym Membership", type: "Expense" as const, category: "Personal", amount: -180 },
      { date: "2026-06-15", desc: "Digital Assets Income", type: "Income" as const, category: "Business", amount: 950 }
    ],
    monthlyIncome: 12500,
    monthlySavingsTarget: 4500
  },
  goals: [
    { id: 1, text: "Execute Ascension OS Launch", target: "Daily" as const, progress: 95, category: "Productivity" },
    { id: 2, text: "Maintain Weight at 76kg / 12% Body Fat", target: "Weekly" as const, progress: 85, category: "Health" },
    { id: 3, text: "Launch New Client Business System", target: "Monthly" as const, progress: 60, category: "Wealth" },
    { id: 4, text: "Read 24 books on philosophy & strategy", target: "Annual" as const, progress: 38, category: "Knowledge" },
    { id: 5, text: "Perform 100 hours of continuous focus sessions", target: "Life" as const, progress: 82, category: "Discipline" }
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
    { text: "Stoic Productivity Journal Series", category: "Content", rating: 4, status: "Planned" }
  ],
  journals: [
    { date: "2026-06-15", mood: "Focused", Win: "Launched core design systems of the OS.", reflection: "Spiritual connection felt strong today during silent meditation. Grateful for body health and clean focus. Work productivity was exceptional." }
  ],
  spirituality: {
    meditationTotal: 420,
    prayerCount: 15,
    mindfulnessIndex: 82
  },
  badges: [
    { id: "streak_7", name: "7-Day Streak", desc: "Maintained a 7-day habit streak", icon: "🔥", unlocked: true },
    { id: "discipline_30", name: "30-Day Discipline", desc: "Kept core routines for a month", icon: "🛡️", unlocked: false },
    { id: "fitness_warrior", name: "Fitness Warrior", desc: "Completed 20 logged workouts", icon: "💪", unlocked: true },
    { id: "deep_work_master", name: "Deep Work Master", desc: "Completed 50 hours of deep work", icon: "🧠", unlocked: true },
    { id: "wealth_builder", name: "Wealth Builder", desc: "Logged $5,000 in savings/investments", icon: "💎", unlocked: false },
    { id: "zen_master", name: "Zen Master", desc: "Logged 10 hours of meditation", icon: "🧘", unlocked: false }
  ]
};

export const useOSStore = create<OSState>()(
  persist(
    (set, get) => ({
      // --- INITIAL STATE ---
      ...defaultData,
      supabaseUrl: "",
      supabaseAnonKey: "",
      activePanel: "dashboard",
      xpAlerts: [],

      // --- BASIC MUTATION ACTIONS ---
      setActivePanel: (panel) => set({ activePanel: panel }),
      
      updateFocus: (text) => {
        set((state) => ({ user: { ...state.user, currentFocus: text } }));
        get().addXP(10, "Updated Focus Directive");
      },

      updateMission: (text) => {
        set((state) => ({ user: { ...state.user, todayMission: text } }));
        get().addXP(15, "Set Today's Core Mission");
      },

      logWater: (ml) => {
        set((state) => ({
          health: { ...state.health, waterIntake: state.health.waterIntake + ml }
        }));
        get().addXP(Math.round(ml * 0.05), `Logged Water Intake (+${ml}ml)`);
        get().recalculateAllScores();
      },

      logSteps: (count) => {
        set((state) => ({
          health: { ...state.health, stepsCount: state.health.stepsCount + count }
        }));
        get().addXP(Math.round(count * 0.02), `Logged Steps (+${count})`);
        get().recalculateAllScores();
      },

      completeHabit: (id, isCompleted) => {
        const todayStr = new Date().toISOString().split("T")[0];
        set((state) => {
          const updatedHabits = state.habits.map((h) => {
            if (h.id !== id) return h;
            const history = isCompleted
              ? h.history.includes(todayStr) ? h.history : [...h.history, todayStr]
              : h.history.filter((d) => d !== todayStr);
            const streak = isCompleted ? h.streak + 1 : Math.max(0, h.streak - 1);
            return { ...h, completedToday: isCompleted, history, streak };
          });
          return { habits: updatedHabits };
        });

        if (isCompleted) {
          get().addXP(50, "Habit Completed");
          try {
            confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 }, colors: ["#ffffff", "#737373"] });
          } catch (e) { console.error(e); }
        }
        get().recalculateAllScores();
      },

      addHabit: (name, category, freq) => {
        const newHabit: Habit = {
          id: Date.now(),
          name,
          category,
          freq,
          streak: 0,
          history: [],
          completedToday: false,
        };
        set((state) => ({ habits: [...state.habits, newHabit] }));
        get().addXP(30, `New Habit Enrolled: ${name}`);
        get().recalculateAllScores();
      },

      toggleMorningChecklist: (index) => {
        set((state) => {
          const checklist = state.planner.morningChecklist.map((item, idx) =>
            idx === index ? { ...item, done: !item.done } : item
          );
          return { planner: { ...state.planner, morningChecklist: checklist } };
        });
        const isDone = get().planner.morningChecklist[index].done;
        get().addXP(isDone ? 10 : 0, `${isDone ? "Completed" : "Restored"} Morning Ritual Item`);
        get().recalculateAllScores();
      },

      toggleEveningChecklist: (index) => {
        set((state) => {
          const checklist = state.planner.eveningChecklist.map((item, idx) =>
            idx === index ? { ...item, done: !item.done } : item
          );
          return { planner: { ...state.planner, eveningChecklist: checklist } };
        });
        const isDone = get().planner.eveningChecklist[index].done;
        get().addXP(isDone ? 10 : 0, `${isDone ? "Completed" : "Restored"} Evening Ritual Item`);
        get().recalculateAllScores();
      },

      toggleSupplement: (index) => {
        set((state) => {
          const supplements = state.health.supplements.map((s, idx) =>
            idx === index ? { ...s, taken: !s.taken } : s
          );
          return { health: { ...state.health, supplements } };
        });
        const isTaken = get().health.supplements[index].taken;
        get().addXP(isTaken ? 5 : 0, `${isTaken ? "Taken" : "Deselected"} Supplement`);
        get().recalculateAllScores();
      },

      toggleTask: (id) => {
        set((state) => {
          const tasks = state.work.tasks.map((t) =>
            t.id === id ? { ...t, done: !t.done } : t
          );
          return { work: { ...state.work, tasks } };
        });
        const isDone = get().work.tasks.find((t) => t.id === id)?.done;
        get().addXP(isDone ? 40 : 0, `Task Completed`);
        get().recalculateAllScores();
      },

      addTask: (text, priority, category) => {
        const newTask: TaskItem = {
          id: Date.now(),
          text,
          done: false,
          priority,
          category,
        };
        set((state) => ({
          work: { ...state.work, tasks: [...state.work.tasks, newTask] },
        }));
        get().addXP(15, `Task Enqueued: ${text}`);
        get().recalculateAllScores();
      },

      logDeepWork: (hours) => {
        const todayStr = new Date().toISOString().split("T")[0];
        set((state) => {
          const sessions = [...state.work.deepWorkSessions];
          const existIdx = sessions.findIndex((s) => s.date === todayStr);
          if (existIdx >= 0) {
            sessions[existIdx] = { ...sessions[existIdx], hours: sessions[existIdx].hours + hours };
          } else {
            sessions.push({ date: todayStr, hours });
          }
          return {
            work: {
              ...state.work,
              deepWorkSessions: sessions,
              deepWorkTotal: state.work.deepWorkTotal + hours,
            },
          };
        });
        get().addXP(Math.round(hours * 100), `Deep Focus Logged: ${hours}h`);
        get().recalculateAllScores();
      },

      logDopamine: (item, mins) => {
        set((state) => {
          const updatedToday = { ...state.dopamine.today };
          updatedToday[item] = (updatedToday[item] || 0) + mins;
          return { dopamine: { ...state.dopamine, today: updatedToday } };
        });
        get().addXP(10, `Dopamine Session Recorded: ${String(item)}`);
        get().recalculateAllScores();
      },

      addExpense: (desc, type, category, amount) => {
        const val = Math.abs(amount);
        const actualVal = type === "Income" ? val : -val;
        const newTx: Transaction = {
          date: new Date().toISOString().split("T")[0],
          desc,
          type,
          category,
          amount: actualVal,
        };
        set((state) => ({
          wealth: { ...state.wealth, transactions: [newTx, ...state.wealth.transactions] },
        }));
        get().addXP(20, `${type} Ledgered: $${val}`);
        get().recalculateAllScores();
      },

      addGoal: (text, target, category) => {
        const newGoal: Goal = {
          id: Date.now(),
          text,
          target,
          progress: 0,
          category,
        };
        set((state) => ({ goals: [...state.goals, newGoal] }));
        get().addXP(40, `Goal Enlisted: ${text}`);
      },

      updateGoalProgress: (id, progress) => {
        let isCompleted = false;
        set((state) => {
          const updatedGoals = state.goals.map((g) => {
            if (g.id !== id) return g;
            const prevProgress = g.progress;
            const nextProgress = Math.min(100, Math.max(0, progress));
            if (nextProgress === 100 && prevProgress < 100) {
              isCompleted = true;
            }
            return { ...g, progress: nextProgress };
          });
          return { goals: updatedGoals };
        });
        
        if (isCompleted) {
          get().addXP(250, "Objective Accomplished!");
          try {
            confetti({ particleCount: 80, spread: 80, origin: { y: 0.8 }, colors: ["#ffffff", "#404040"] });
          } catch {}
        } else {
          get().addXP(10, "Goal Progress Synchronized");
        }
        get().recalculateAllScores();
      },

      addKnowledgeNote: (title, author, tags, note, quote) => {
        const tagList = tags.split(",").map((t) => t.trim()).filter(Boolean);
        const newNote: KnowledgeNote = {
          title,
          author,
          tags: tagList,
          note,
          quote,
        };
        set((state) => ({ knowledge: [...state.knowledge, newNote] }));
        get().addXP(75, `Knowledge Secured: ${title}`);
        get().recalculateAllScores();
      },

      addWorkoutLog: (type, pr) => {
        const date = new Date().toISOString().split("T")[0];
        const newLog: WorkoutHistoryItem = { date, type, pr };
        
        set((state) => {
          const updatedHistory = [newLog, ...state.workouts.history];
          const updatedPrs = [...state.workouts.prs];
          if (pr) {
            const parts = pr.split(":");
            if (parts.length > 1) {
              updatedPrs.unshift({
                lift: parts[0].trim(),
                weight: parts[1].trim(),
                date,
              });
            }
          }
          return {
            workouts: {
              history: updatedHistory,
              prs: updatedPrs,
            },
          };
        });

        get().addXP(120, `Physical Training Metric Logged: ${type}`);
        get().recalculateAllScores();
      },

      addMealLog: (name, cal, prot, carbs, fats) => {
        const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
        const newMeal: Meal = { time, name, cal, prot, carbs, fats };
        set((state) => ({
          nutrition: {
            ...state.nutrition,
            mealsToday: [...state.nutrition.mealsToday, newMeal],
          },
        }));
        get().addXP(40, `Nutritional Fuel Indexed: ${name}`);
        get().recalculateAllScores();
      },

      logJournal: (mood, wins, reflection) => {
        const date = new Date().toISOString().split("T")[0];
        const newJournal: JournalEntry = { date, mood, Win: wins, reflection };
        set((state) => ({
          journals: [newJournal, ...state.journals],
        }));
        get().addXP(100, "Daily Reflection Recorded");
        get().recalculateAllScores();
      },

      logSpirituality: (meditationMins, prayers, mindfulnessIdx) => {
        set((state) => ({
          spirituality: {
            meditationTotal: state.spirituality.meditationTotal + meditationMins,
            prayerCount: state.spirituality.prayerCount + prayers,
            mindfulnessIndex: mindfulnessIdx,
          },
        }));
        get().addXP(Math.round(meditationMins * 3 + prayers * 20), "Spiritual Realignment Complete");
        get().recalculateAllScores();
      },

      // --- XP ENGINE ---
      addXP: (amount, reason) => {
        if (amount <= 0) return;
        set((state) => {
          let xp = state.user.xp + amount;
          let level = state.user.level;
          let xpNext = state.user.xpNext;
          const alerts = [...state.xpAlerts];
          const newAlertId = Date.now() + Math.random();

          alerts.push({ id: newAlertId, amount, reason });

          if (xp >= xpNext) {
            level += 1;
            xp -= xpNext;
            xpNext = Math.round(xpNext * 1.35); // 35% scaling multiplier
            alerts.push({ id: newAlertId + 1, amount: `LEVEL UP: ${level}`, reason: "Discipline Tier Upgraded" });
            
            try {
              confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 }, colors: ["#ffffff", "#737373", "#171717"] });
            } catch {}
          }

          return {
            user: { ...state.user, xp, level, xpNext },
            xpAlerts: alerts,
          };
        });
      },

      clearXpAlert: (id) => {
        set((state) => ({
          xpAlerts: state.xpAlerts.filter((a) => a.id !== id),
        }));
      },

      setSupabaseConfig: (url, key) => {
        set({ supabaseUrl: url, supabaseAnonKey: key });
      },

      // --- SCORING CALCULATIONS ---
      recalculateAllScores: () => {
        const state = get();

        // 1. Health Score
        const health = state.health;
        const waterPct = Math.min(100, (health.waterIntake / health.waterTarget) * 100);
        const stepsPct = Math.min(100, (health.stepsCount / health.stepsTarget) * 100);
        const sleepPct = Math.min(100, (health.sleepHours / 8) * 100);
        const healthScore = Math.round((waterPct + stepsPct + sleepPct) / 3);

        // 2. Wealth Score
        const txs = state.wealth.transactions;
        const savings = txs
          .filter((t) => t.type === "Investment" || t.type === "Expense" && t.category === "Savings")
          .reduce((sum, t) => sum + Math.abs(t.amount), 0);
        const dailySavingsTarget = state.wealth.monthlySavingsTarget / 30;
        const savingsScore = dailySavingsTarget > 0
          ? Math.min(100, (savings / dailySavingsTarget) * 100)
          : 80;
        const wealthScore = Math.round(savingsScore);

        // 3. Productivity Score
        const work = state.work;
        const recentSessions = work.deepWorkSessions.slice(-3);
        const avgDeep = recentSessions.reduce((sum, s) => sum + s.hours, 0) / (recentSessions.length || 1);
        const deepWorkScore = Math.min(100, (avgDeep / 4) * 100); // 4h target
        
        const tasksDone = work.tasks.filter((t) => t.done).length;
        const taskRatio = work.tasks.length > 0 ? (tasksDone / work.tasks.length) * 100 : 100;
        const productivityScore = Math.round((deepWorkScore + taskRatio) / 2);

        // 4. Knowledge Score
        const notesCount = state.knowledge.length;
        const booksGoal = state.goals.find((g) => g.category === "Knowledge")?.progress || 38;
        const knowledgeScore = Math.min(100, Math.round(booksGoal * 0.7 + notesCount * 15));

        // 5. Discipline Score
        const dopamine = state.dopamine;
        let dopaminePoints = 100;
        Object.keys(dopamine.caps).forEach((k) => {
          const key = k as keyof DopamineCaps;
          if (dopamine.today[key] > dopamine.caps[key]) {
            const excess = dopamine.today[key] - dopamine.caps[key];
            dopaminePoints -= (excess / dopamine.caps[key]) * 40; // penalty
          }
        });
        dopaminePoints = Math.max(0, dopaminePoints);

        const doneHabits = state.habits.filter((h) => h.completedToday).length;
        const habitScore = state.habits.length > 0 ? (doneHabits / state.habits.length) * 100 : 100;
        const disciplineScore = Math.round((dopaminePoints + habitScore) / 2);

        // 6. Spirituality Score
        const spirit = state.spirituality;
        const medScore = Math.min(100, (spirit.meditationTotal / 600) * 100); // 10h target
        const spiritScore = Math.round((medScore + spirit.mindfulnessIndex) / 2);

        // Daily Mastery calculation
        const dailyScore = Math.round(
          (healthScore + wealthScore + productivityScore + knowledgeScore + disciplineScore + spiritScore) / 6
        );

        // Life Score calculation
        const lifeScore = Math.round(
          dailyScore * 0.5 + state.scores.weekly * 0.3 + state.scores.monthly * 0.2
        );

        set({
          scores: {
            daily: dailyScore,
            weekly: state.scores.weekly,
            monthly: state.scores.monthly,
            life: lifeScore,
            health: healthScore,
            wealth: wealthScore,
            productivity: productivityScore,
            knowledge: knowledgeScore,
            discipline: disciplineScore,
            spirituality: spiritScore,
          },
        });
      },

      reset: () => {
        set({
          ...defaultData,
          supabaseUrl: "",
          supabaseAnonKey: "",
          activePanel: "dashboard",
          xpAlerts: [],
        });
      },

      importDB: (jsonString) => {
        try {
          const parsed = JSON.parse(jsonString);
          if (parsed.user && parsed.scores && parsed.habits) {
            set(parsed);
            get().recalculateAllScores();
            return true;
          }
          return false;
        } catch (e) {
          console.error("Database Import Failure", e);
          return false;
        }
      },
    }),
    {
      name: "ascension-os-store",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
