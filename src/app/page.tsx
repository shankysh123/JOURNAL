"use client";

import React, { useState, useEffect } from "react";
import { useOSStore } from "@/store/useOSStore";
import { AICoachDrawer } from "@/components/AICoachDrawer";
import CommandCenter from "@/components/panels/CommandCenter";
import DailyPlanner from "@/components/panels/DailyPlanner";
import HealthDashboard from "@/components/panels/HealthDashboard";
import DopamineControl from "@/components/panels/DopamineControl";
import WealthTracker from "@/components/panels/WealthTracker";
import KnowledgeVault from "@/components/panels/KnowledgeVault";
import GoalsPanel from "@/components/panels/GoalsPanel";
import Settings from "@/components/panels/Settings";
import Lenis from "lenis";
import { motion, AnimatePresence } from "framer-motion";
import {
  navButtonVariants,
  floatingAnimation,
  toastVariants,
} from "@/lib/animations";
import {
  LayoutDashboard,
  Calendar,
  Activity,
  Wallet,
  Brain,
  BookOpen,
  Target,
  Settings as SettingsIcon,
  Bot,
  Flame,
  Shield,
  Bolt,
  X
} from "lucide-react";

export default function Page() {
  const store = useOSStore();
  const [isCoachOpen, setIsCoachOpen] = useState(false);
  const [timeStr, setTimeStr] = useState("");
  const [dateStr, setDateStr] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Initialize smooth scroll (Lenis)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Running system clock update
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }));
      setDateStr(now.toLocaleDateString([], { weekday: "short", year: "numeric", month: "short", day: "numeric" }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Render active panel
  const renderPanel = () => {
    switch (store.activePanel) {
      case "dashboard":
        return <CommandCenter key="dashboard" />;
      case "planner":
        return <DailyPlanner key="planner" />;
      case "health":
        return <HealthDashboard key="health" />;
      case "wealth":
        return <WealthTracker key="wealth" />;
      case "focus":
        return <DopamineControl key="focus" />;
      case "wisdom":
        return <KnowledgeVault key="wisdom" />;
      case "goals":
        return <GoalsPanel key="goals" />;
      case "system":
        return <Settings key="system" />;
      default:
        return <CommandCenter key="default" />;
    }
  };

  const navItems = [
    { id: "dashboard", icon: LayoutDashboard, label: "Command Center" },
    { id: "planner", icon: Calendar, label: "Planner & Routine" },
    { id: "health", icon: Activity, label: "Health & Workouts" },
    { id: "wealth", icon: Wallet, label: "Wealth & Finance" },
    { id: "focus", icon: Brain, label: "Dopamine Control" },
    { id: "wisdom", icon: BookOpen, label: "Wisdom Center" },
    { id: "goals", icon: Target, label: "Objectives" },
    { id: "system", icon: SettingsIcon, label: "System Sync" },
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row relative">
      {/* Animated Background Layers */}
      <div className="os-animated-bg" />
      <div className="os-grid-bg" />
      <div className="os-noise" />
      <div className="os-scanlines" />

      {/* Floating Particles */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="particle" />
        <div className="particle" />
        <div className="particle" />
        <div className="particle" />
        <div className="particle" />
        <div className="particle" />
      </div>

      {/* 1. Sidebar Navigation */}
      <motion.aside
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="w-full md:w-16 lg:w-20 bg-neutral-950/80 backdrop-blur-xl md:min-h-screen border-b md:border-b-0 md:border-r border-neutral-900/60 flex flex-row md:flex-col items-center py-4 md:py-8 justify-between z-40 relative"
      >
        {/* LOGO */}
        <motion.div
          className="hidden md:flex flex-col items-center"
          animate={floatingAnimation}
        >
          <span className="font-mono text-[9px] font-bold tracking-widest text-neutral-500 hover:text-white transition-colors cursor-pointer select-none shimmer-text">ASC</span>
          <div className="w-1.5 h-1.5 bg-white rounded-full mt-1.5 breathing-dot" />
        </motion.div>

        {/* NAV ICONS */}
        <nav className="flex flex-row md:flex-col justify-around w-full md:w-auto gap-1 md:gap-4 px-2 md:px-0">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = store.activePanel === item.id;
            return (
              <motion.button
                key={item.id}
                onClick={() => store.setActivePanel(item.id)}
                title={item.label}
                variants={navButtonVariants}
                initial="idle"
                whileHover="hover"
                whileTap="tap"
                animate={isActive ? { scale: 1, rotate: 0 } : "idle"}
                transition={{ delay: index * 0.05 }}
                className={`p-3 rounded-sm relative group flex items-center justify-center transition-colors duration-300 ${
                  isActive ? "text-black" : "text-neutral-500 hover:text-neutral-200"
                }`}
              >
                {/* Active background indicator with layoutId for smooth morphing */}
                {isActive && (
                  <motion.div
                    layoutId="activeNavBg"
                    className="absolute inset-0 bg-white rounded-sm nav-active-glow"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" />
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                  className="absolute left-full ml-4 px-2 py-1 bg-neutral-900/90 backdrop-blur-sm border border-neutral-800 text-neutral-400 text-[9px] font-mono rounded-sm hidden lg:inline whitespace-nowrap z-50"
                >
                  {item.label.toUpperCase()}
                </motion.span>
              </motion.button>
            );
          })}
        </nav>

        {/* BOTTOM WIDGET */}
        <div className="hidden md:flex flex-col items-center">
          <motion.button
            onClick={() => setIsCoachOpen(!isCoachOpen)}
            variants={navButtonVariants}
            initial="idle"
            whileHover="hover"
            whileTap="tap"
            animate={isCoachOpen ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
            className={`p-3 rounded-sm border transition-colors ${
              isCoachOpen
                ? "bg-white text-black border-white nav-active-glow"
                : "border-neutral-900 text-neutral-500 hover:text-neutral-200 hover:border-neutral-800"
            }`}
          >
            <Bot className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.aside>

      {/* 2. Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* TOP STATUS HUD BAR */}
        <motion.header
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="h-16 lg:h-20 border-b border-neutral-900/60 px-6 lg:px-12 flex items-center justify-between z-30 select-none backdrop-blur-sm bg-black/40"
        >
          {/* Active Panel Breadcrumb */}
          <div className="flex items-center gap-3">
            <span className="os-label text-neutral-500">SYSTEM //</span>
            <motion.span
              key={store.activePanel}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
              className="os-subheading text-[11px] font-semibold text-neutral-200 uppercase tracking-widest"
            >
              {navItems.find((n) => n.id === store.activePanel)?.label || "COMMAND"}
            </motion.span>
          </div>

          {/* Running Status HUD */}
          <div className="flex items-center gap-6 lg:gap-8 text-neutral-400 text-[10px] font-mono">
            {/* Clock Widget */}
            <motion.div
              className="hidden md:flex flex-col text-right"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="text-[11px] text-neutral-200 font-light os-value-mono tracking-widest stat-value">{timeStr}</span>
              <span className="text-[7.5px] os-label text-neutral-500 scale-95 origin-right mt-0.5">{dateStr}</span>
            </motion.div>

            {/* Streak */}
            <motion.div
              className="hidden sm:flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <Flame className="w-3.5 h-3.5 text-neutral-500" />
              </motion.div>
              <span>STREAK:</span>
              <span className="text-white os-value-mono stat-value">{store.user.streak}</span>
            </motion.div>

            {/* Level & XP */}
            <motion.div
              className="flex items-center gap-3"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
            >
              <Shield className="w-3.5 h-3.5 text-neutral-500" />
              <span>LVL <span className="text-white font-mono font-medium stat-value">{store.user.level}</span></span>
              
              <div className="w-16 md:w-20 bg-neutral-950 h-1 border border-neutral-900 rounded-sm overflow-hidden flex items-center">
                <motion.div
                  className="bg-white h-full progress-shine"
                  initial={{ width: 0 }}
                  animate={{ width: `${(store.user.xp / store.user.xpNext) * 100}%` }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
              <span className="text-neutral-500 text-[8px] os-value-mono">
                {store.user.xp}/{store.user.xpNext}
              </span>
            </motion.div>

            {/* Daily mastery score widget */}
            <motion.div
              className="flex items-center gap-2 border border-neutral-900/60 bg-neutral-950/80 backdrop-blur-sm px-3 py-1.5 rounded-sm"
              whileHover={{ borderColor: "rgba(255,255,255,0.15)", scale: 1.03 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Bolt className="w-3.5 h-3.5 text-neutral-500" />
              </motion.div>
              <span className="hidden lg:inline text-[9px] os-label text-neutral-500">MASTERY:</span>
              <span className="text-white os-value-mono font-semibold stat-value">{store.scores.daily}%</span>
            </motion.div>
          </div>
        </motion.header>

        {/* MAIN PANEL VIEW */}
        <main className="flex-1 p-6 lg:p-12 overflow-y-auto max-w-7xl w-full mx-auto select-none relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={store.activePanel}
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderPanel()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* 3. Right Coach Drawer Sidebar */}
      <AICoachDrawer isOpen={isCoachOpen} onClose={() => setIsCoachOpen(false)} />

      {/* 4. XP Toast Alerts with AnimatePresence */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none select-none max-w-xs">
        <AnimatePresence>
          {store.xpAlerts.map((alert) => {
            const isLvlUp = String(alert.amount).includes("LEVEL UP");
            return (
              <motion.div
                key={alert.id}
                variants={toastVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className={`p-4 bg-black/90 backdrop-blur-md border rounded-sm flex items-center justify-between shadow-xl ${
                  isLvlUp ? "border-white nav-active-glow" : "border-neutral-800"
                }`}
              >
                <div className="flex flex-col gap-1 pr-6">
                  <span className="text-[9px] os-label text-neutral-500">
                    {isLvlUp ? "SYSTEM STATUS" : "DISCIPLINE XP UPDATE"}
                  </span>
                  <span className="text-xs font-light text-neutral-300">
                    {alert.reason}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.2 }}
                    className="text-[10px] os-value-mono text-white font-medium"
                  >
                    {isLvlUp ? alert.amount : `+${alert.amount} XP`}
                  </motion.span>
                  <button
                    onClick={() => store.clearXpAlert(alert.id)}
                    className="pointer-events-auto text-neutral-600 hover:text-white transition-colors p-1"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
