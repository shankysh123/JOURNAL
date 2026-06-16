"use client";

import React, { useState, useEffect } from "react";
import { useOSStore } from "@/store/useOSStore";
import { CircleGauge } from "../ui/MinimalChart";
import { Play, Pause, RotateCcw, Plus, Check } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, cardHover, cardTap, buttonVariants } from "@/lib/animations";

export default function CommandCenter() {
  const store = useOSStore();
  const [focusInput, setFocusInput] = useState(store.user.currentFocus);
  const [missionInput, setMissionInput] = useState(store.user.todayMission);
  const [isEditingFocus, setIsEditingFocus] = useState(false);
  const [isEditingMission, setIsEditingMission] = useState(false);

  // Focus Timer states
  const [timerPreset, setTimerPreset] = useState(25); // 25, 50, 90 mins
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Rapid logs inputs
  const [rapidWater, setRapidWater] = useState(250);
  const [rapidSteps, setRapidSteps] = useState(1000);
  const [rapidWork, setRapidWork] = useState(1.5);

  useEffect(() => {
    setTimeLeft(timerPreset * 60);
    setTimerRunning(false);
  }, [timerPreset]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerRunning) {
      // Completed timer!
      setTimerRunning(false);
      const hours = timerPreset / 60;
      store.logDeepWork(hours);
      store.addXP(Math.round(timerPreset * 2.5), `Completed Focus Sprint (${timerPreset} mins)`);
      alert(`Sprint completed! ${timerPreset} minutes added to Deep Work session.`);
      setTimeLeft(timerPreset * 60);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerRunning, timeLeft, timerPreset, store]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const handleFocusSubmit = () => {
    store.updateFocus(focusInput);
    setIsEditingFocus(false);
  };

  const handleMissionSubmit = () => {
    store.updateMission(missionInput);
    setIsEditingMission(false);
  };

  return (
    <motion.div
      className="space-y-12 select-none"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header Focus Directive */}
      <motion.div variants={staggerItem} className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-neutral-900 pb-12">
        <div className="space-y-3">
          <span className="os-label">CURRENT SYSTEM DIRECTIVE</span>
          {isEditingFocus ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-4"
            >
              <input
                type="text"
                className="os-input flex-1 p-2 rounded-sm text-sm"
                value={focusInput}
                onChange={(e) => setFocusInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleFocusSubmit()}
                autoFocus
              />
              <motion.button
                onClick={handleFocusSubmit}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 text-neutral-400 hover:text-white transition-colors"
              >
                <Check className="w-4 h-4" />
              </motion.button>
            </motion.div>
          ) : (
            <motion.h1
              onClick={() => setIsEditingFocus(true)}
              className="os-heading text-2xl font-light text-neutral-100 hover:text-white cursor-pointer transition-colors max-w-xl"
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              {store.user.currentFocus || "Define your singular focus directive..."}
            </motion.h1>
          )}
        </div>

        <div className="space-y-3">
          <span className="os-label">TODAY&apos;S STRUCTURAL MISSION</span>
          {isEditingMission ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-4"
            >
              <input
                type="text"
                className="os-input flex-1 p-2 rounded-sm text-sm"
                value={missionInput}
                onChange={(e) => setMissionInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleMissionSubmit()}
                autoFocus
              />
              <motion.button
                onClick={handleMissionSubmit}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 text-neutral-400 hover:text-white transition-colors"
              >
                <Check className="w-4 h-4" />
              </motion.button>
            </motion.div>
          ) : (
            <motion.p
              onClick={() => setIsEditingMission(true)}
              className="text-neutral-400 text-sm font-light hover:text-neutral-200 cursor-pointer transition-colors max-w-xl leading-relaxed"
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              {store.user.todayMission || "Set your primary target for today's system execution..."}
            </motion.p>
          )}
        </div>
      </motion.div>

      {/* 2. System Scores Overview */}
      <motion.div variants={staggerItem} className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { value: store.scores.daily, label: "DAILY MASTERY" },
          { value: store.scores.discipline, label: "DISCIPLINE INDEX" },
          { value: store.scores.productivity, label: "DEEP PRODUCTIVITY" },
          { value: store.scores.life, label: "LIFE SCORE" },
        ].map((gauge, i) => (
          <motion.div
            key={gauge.label}
            className="os-card p-6 flex flex-col items-center justify-center"
            whileHover={cardHover}
            whileTap={cardTap}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <CircleGauge value={gauge.value} max={100} label={gauge.label} />
          </motion.div>
        ))}
      </motion.div>

      {/* 3. Focus Timer & Quick Actions Grid */}
      <motion.div variants={staggerItem} className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
        {/* Focus Sprint module */}
        <motion.div
          className="os-card p-8 flex flex-col justify-between space-y-8"
          whileHover={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          <div className="flex justify-between items-center">
            <span className="os-label">FOCUS BLOCK TIMER</span>
            <div className="flex gap-2">
              {[25, 50, 90].map((t) => (
                <motion.button
                  key={t}
                  onClick={() => setTimerPreset(t)}
                  variants={buttonVariants}
                  initial="idle"
                  whileHover="hover"
                  whileTap="tap"
                  className={`px-3 py-1 rounded-sm text-[10px] os-value-mono border transition-all ${
                    timerPreset === t
                      ? "bg-white text-black border-white"
                      : "bg-transparent text-neutral-400 border-neutral-800 hover:border-neutral-600"
                  }`}
                >
                  {t}M
                </motion.button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center space-y-4">
            <motion.div
              className="os-heading text-6xl font-extralight tracking-widest os-value-mono select-none stat-value"
              key={timeLeft}
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.15 }}
            >
              {formatTime(timeLeft)}
            </motion.div>
            <span className="text-[10px] os-label text-neutral-500">
              Sprint Preset: {timerPreset} Minutes Deep Focus
            </span>
          </div>

          <div className="flex justify-center gap-4">
            <motion.button
              onClick={() => setTimerRunning(!timerRunning)}
              variants={buttonVariants}
              initial="idle"
              whileHover="hover"
              whileTap="tap"
              className="os-btn-secondary p-3 rounded-full flex items-center justify-center"
            >
              {timerRunning ? <Pause className="w-4 h-4 text-white" /> : <Play className="w-4 h-4 text-white" />}
            </motion.button>
            <motion.button
              onClick={() => {
                setTimerRunning(false);
                setTimeLeft(timerPreset * 60);
              }}
              variants={buttonVariants}
              initial="idle"
              whileHover="hover"
              whileTap="tap"
              className="os-btn-secondary p-3 rounded-full flex items-center justify-center"
            >
              <RotateCcw className="w-4 h-4 text-neutral-400" />
            </motion.button>
          </div>
        </motion.div>

        {/* Quick Loggers */}
        <motion.div
          className="os-card p-8 space-y-8"
          whileHover={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          <span className="os-label block">RAPID METRIC LOG</span>

          <div className="space-y-6">
            {/* Water logger */}
            <motion.div
              className="flex items-center justify-between gap-4"
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex flex-col">
                <span className="text-xs font-light text-neutral-300">Hydration Intake</span>
                <span className="text-[9px] os-label text-neutral-500">Currently: {store.health.waterIntake}ml</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  className="os-input p-1.5 w-16 text-center text-xs os-value-mono rounded-sm"
                  value={rapidWater}
                  onChange={(e) => setRapidWater(parseInt(e.target.value) || 0)}
                  min={50}
                  step={50}
                />
                <motion.button
                  onClick={() => store.logWater(rapidWater)}
                  variants={buttonVariants}
                  initial="idle"
                  whileHover="hover"
                  whileTap="tap"
                  className="os-btn-primary p-2 rounded-sm flex items-center justify-center"
                >
                  <Plus className="w-3.5 h-3.5 text-black" />
                </motion.button>
              </div>
            </motion.div>

            {/* Steps logger */}
            <motion.div
              className="flex items-center justify-between gap-4"
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex flex-col">
                <span className="text-xs font-light text-neutral-300">Daily Steps</span>
                <span className="text-[9px] os-label text-neutral-500">Currently: {store.health.stepsCount} steps</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  className="os-input p-1.5 w-16 text-center text-xs os-value-mono rounded-sm"
                  value={rapidSteps}
                  onChange={(e) => setRapidSteps(parseInt(e.target.value) || 0)}
                  min={100}
                  step={500}
                />
                <motion.button
                  onClick={() => store.logSteps(rapidSteps)}
                  variants={buttonVariants}
                  initial="idle"
                  whileHover="hover"
                  whileTap="tap"
                  className="os-btn-primary p-2 rounded-sm flex items-center justify-center"
                >
                  <Plus className="w-3.5 h-3.5 text-black" />
                </motion.button>
              </div>
            </motion.div>

            {/* Focus logger */}
            <motion.div
              className="flex items-center justify-between gap-4"
              whileHover={{ x: 4 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex flex-col">
                <span className="text-xs font-light text-neutral-300">Manual Focus Hours</span>
                <span className="text-[9px] os-label text-neutral-500">Currently: {store.work.deepWorkTotal}h total</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  className="os-input p-1.5 w-16 text-center text-xs os-value-mono rounded-sm"
                  value={rapidWork}
                  onChange={(e) => setRapidWork(parseFloat(e.target.value) || 0)}
                  min={0.5}
                  step={0.5}
                />
                <motion.button
                  onClick={() => store.logDeepWork(rapidWork)}
                  variants={buttonVariants}
                  initial="idle"
                  whileHover="hover"
                  whileTap="tap"
                  className="os-btn-primary p-2 rounded-sm flex items-center justify-center"
                >
                  <Plus className="w-3.5 h-3.5 text-black" />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
