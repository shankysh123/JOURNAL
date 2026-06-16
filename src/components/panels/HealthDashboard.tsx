"use client";

import React, { useState } from "react";
import { useOSStore } from "@/store/useOSStore";
import { MinimalLineChart } from "../ui/MinimalChart";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, buttonVariants, cardHover } from "@/lib/animations";

export default function HealthDashboard() {
  const store = useOSStore();
  const [activeSubTab, setActiveSubTab] = useState<"biometrics" | "nutrition" | "workouts">("biometrics");

  // Nutrition inputs
  const [mealName, setMealName] = useState("");
  const [mealCal, setMealCal] = useState(600);
  const [mealProt, setMealProt] = useState(45);
  const [mealCarb, setMealCarb] = useState(50);
  const [mealFat, setMealFat] = useState(15);

  // Workout inputs
  const [workoutType, setWorkoutType] = useState("Push Day");
  const [workoutPr, setWorkoutPr] = useState("");

  const handleAddMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealName.trim()) return;
    store.addMealLog(mealName, mealCal, mealProt, mealCarb, mealFat);
    setMealName("");
  };

  const handleAddWorkout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workoutType.trim()) return;
    store.addWorkoutLog(workoutType, workoutPr);
    setWorkoutType("Push Day");
    setWorkoutPr("");
  };

  // Prepare line chart data
  const weightData = store.health.metricsHistory.map((h) => ({
    label: h.date.substring(5), // MM-DD
    value: h.weight,
  }));

  // Calculate today's macros
  const loggedMacros = store.nutrition.mealsToday.reduce(
    (acc, m) => {
      acc.cal += m.cal;
      acc.prot += m.prot;
      acc.carbs += m.carbs;
      acc.fats += m.fats;
      return acc;
    },
    { cal: 0, prot: 0, carbs: 0, fats: 0 }
  );

  const tabs = [
    { id: "biometrics" as const, label: "Biometrics" },
    { id: "nutrition" as const, label: "Nutrition" },
    { id: "workouts" as const, label: "Workouts" },
  ];

  return (
    <motion.div
      className="space-y-10 select-none"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {/* Tab Navigation header */}
      <motion.div variants={staggerItem} className="flex gap-8 border-b border-neutral-900 pb-4 text-xs font-mono">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`pb-2 uppercase tracking-widest transition-all relative ${
              activeSubTab === tab.id ? "text-white" : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            {tab.label}
            {activeSubTab === tab.id && (
              <motion.div
                layoutId="healthTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-[1px] bg-white"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* 1. BIOMETRICS SUBTAB */}
      {activeSubTab === "biometrics" && (
        <motion.div
          key="biometrics"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12"
        >
          {/* Main metric trackers */}
          <div className="lg:col-span-2 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: "SLEEP CYCLES", value: store.health.sleepHours, unit: "hours", sub: "Last night logged" },
                { label: "WATER TARGET", value: Math.round((store.health.waterIntake / store.health.waterTarget) * 100), unit: "%", sub: `${store.health.waterIntake} / ${store.health.waterTarget} ml` },
                { label: "DAILY CARDIO", value: Math.round((store.health.stepsCount / store.health.stepsTarget) * 100), unit: "%", sub: `${store.health.stepsCount} / ${store.health.stepsTarget} steps` },
              ].map((metric, i) => (
                <motion.div
                  key={metric.label}
                  className="os-card p-6 flex flex-col justify-between"
                  whileHover={cardHover}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <span className="os-label block mb-4">{metric.label}</span>
                  <div className="flex items-baseline gap-2">
                    <motion.span
                      className="text-3xl font-light os-value-mono stat-value"
                      key={metric.value}
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {metric.value}
                    </motion.span>
                    <span className="text-neutral-500 text-xs font-light">{metric.unit}</span>
                  </div>
                  <span className="text-[9px] os-label text-neutral-600 mt-4">{metric.sub}</span>
                </motion.div>
              ))}
            </div>

            {/* Weight Line Chart */}
            <motion.div
              className="os-card p-8 space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ borderColor: "rgba(255,255,255,0.1)" }}
            >
              <span className="os-label block">Somatic Weight Trend</span>
              <MinimalLineChart data={weightData} strokeColor="#ffffff" height={150} />
            </motion.div>
          </div>

          {/* Supplements side panel */}
          <motion.div
            className="os-card p-8 space-y-6 self-start"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="os-label block">MICRO-SUPPLEMENTS</span>
            <div className="space-y-4">
              {store.health.supplements.map((supp, index) => (
                <motion.div
                  key={index}
                  onClick={() => store.toggleSupplement(index)}
                  whileHover={{ x: 4, borderColor: "rgba(255,255,255,0.1)" }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-center justify-between p-3 bg-black border border-neutral-900 rounded-sm cursor-pointer transition-colors"
                >
                  <span className="text-xs font-light text-neutral-300">{supp.name}</span>
                  <motion.div
                    className="w-4 h-4 border border-neutral-800 flex items-center justify-center rounded-sm"
                    animate={supp.taken ? { borderColor: "#fff", backgroundColor: "rgba(255,255,255,0.1)" } : {}}
                  >
                    {supp.taken && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Check className="w-3 h-3 text-white" />
                      </motion.div>
                    )}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* 2. NUTRITION SUBTAB */}
      {activeSubTab === "nutrition" && (
        <motion.div
          key="nutrition"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12"
        >
          {/* Daily macros status */}
          <div className="lg:col-span-2 space-y-10">
            <motion.div
              className="os-card p-8 space-y-8"
              whileHover={{ borderColor: "rgba(255,255,255,0.1)" }}
            >
              <span className="os-label block">MACRONUTRIENT INDEX</span>
              
              <div className="space-y-6">
                {[
                  { label: "Calories Fuel", current: loggedMacros.cal, target: store.nutrition.targets.cal, unit: "kcal", opacity: 1 },
                  { label: "Protein blocks", current: loggedMacros.prot, target: store.nutrition.targets.prot, unit: "g", opacity: 1 },
                  { label: "Carbohydrates", current: loggedMacros.carbs, target: store.nutrition.targets.carbs, unit: "g", opacity: 0.4 },
                  { label: "Lipids / Fats", current: loggedMacros.fats, target: store.nutrition.targets.fats, unit: "g", opacity: 0.4 },
                ].map((macro, i) => (
                  <motion.div
                    key={macro.label}
                    className="space-y-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex justify-between text-xs font-light">
                      <span className="text-neutral-300">{macro.label}</span>
                      <span className="os-value-mono">{macro.current} / {macro.target} {macro.unit}</span>
                    </div>
                    <div className="w-full bg-neutral-950 h-1.5 rounded-full overflow-hidden border border-neutral-900">
                      <motion.div
                        className="bg-white h-full progress-shine"
                        style={{ opacity: macro.opacity }}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, (macro.current / macro.target) * 100)}%` }}
                        transition={{ duration: 1, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Meals Log list */}
            <div className="space-y-4">
              <span className="os-label block">LOGGED MEALS TODAY</span>
              {store.nutrition.mealsToday.length === 0 ? (
                <div className="text-neutral-600 text-xs os-value-mono py-4 text-center">NO MEALS INDEXED TODAY</div>
              ) : (
                <div className="space-y-3">
                  {store.nutrition.mealsToday.map((meal, index) => (
                    <motion.div
                      key={index}
                      className="flex justify-between p-4 bg-black border border-neutral-900 rounded-sm"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 }}
                      whileHover={{ x: 4, borderColor: "rgba(255,255,255,0.1)" }}
                    >
                      <div>
                        <p className="text-xs font-light text-neutral-200">{meal.name}</p>
                        <span className="text-[8px] os-label text-neutral-600">{meal.time}</span>
                      </div>
                      <div className="text-right flex flex-col justify-between">
                        <span className="text-xs font-light os-value-mono">{meal.cal} cal</span>
                        <span className="text-[9px] os-label text-neutral-500">P: {meal.prot}g | C: {meal.carbs}g | F: {meal.fats}g</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Add meal panel */}
          <motion.div
            className="os-card p-8 space-y-6 self-start"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="os-label block">INDEX MEAL INTAKE</span>
            <form onSubmit={handleAddMeal} className="space-y-4 text-xs font-light">
              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Meal Description</label>
                <input
                  type="text"
                  className="os-input w-full p-2.5 rounded-sm"
                  placeholder="e.g. Ribeye steak with broccoli"
                  value={mealName}
                  onChange={(e) => setMealName(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-neutral-500 text-[10px] os-label">Calories (kcal)</label>
                  <input
                    type="number"
                    className="os-input w-full p-2.5 rounded-sm os-value-mono"
                    value={mealCal}
                    onChange={(e) => setMealCal(parseInt(e.target.value) || 0)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-neutral-500 text-[10px] os-label">Protein (g)</label>
                  <input
                    type="number"
                    className="os-input w-full p-2.5 rounded-sm os-value-mono"
                    value={mealProt}
                    onChange={(e) => setMealProt(parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-neutral-500 text-[10px] os-label">Carbs (g)</label>
                  <input
                    type="number"
                    className="os-input w-full p-2.5 rounded-sm os-value-mono"
                    value={mealCarb}
                    onChange={(e) => setMealCarb(parseInt(e.target.value) || 0)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-neutral-500 text-[10px] os-label">Fats (g)</label>
                  <input
                    type="number"
                    className="os-input w-full p-2.5 rounded-sm os-value-mono"
                    value={mealFat}
                    onChange={(e) => setMealFat(parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                variants={buttonVariants}
                initial="idle"
                whileHover="hover"
                whileTap="tap"
                className="os-btn-primary w-full py-3 text-xs rounded-sm mt-4 uppercase tracking-widest font-mono"
              >
                Log Fuel Entry
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}

      {/* 3. WORKOUTS SUBTAB */}
      {activeSubTab === "workouts" && (
        <motion.div
          key="workouts"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12"
        >
          {/* History */}
          <div className="lg:col-span-2 space-y-8">
            <span className="os-label block">TRAINING HISTORY</span>
            {store.workouts.history.length === 0 ? (
              <div className="text-neutral-600 text-xs os-value-mono py-4 text-center">NO WORKOUTS RECORDED</div>
            ) : (
              <div className="space-y-4">
                {store.workouts.history.map((w, index) => (
                  <motion.div
                    key={index}
                    className="flex justify-between p-4 bg-black border border-neutral-900 rounded-sm"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.06 }}
                    whileHover={{ x: 4, borderColor: "rgba(255,255,255,0.1)" }}
                  >
                    <div>
                      <p className="text-xs font-light text-neutral-200">{w.type}</p>
                      <span className="text-[8px] os-label text-neutral-600">{w.date}</span>
                    </div>
                    {w.pr && (
                      <div className="text-right flex items-center">
                        <span className="text-xs font-light text-neutral-400 border border-neutral-900 px-3 py-1 rounded-sm os-value-mono">
                          {w.pr}
                        </span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* PRs and add workout side panel */}
          <div className="space-y-8 self-start">
            {/* PRs Card */}
            <motion.div
              className="os-card p-8 space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
            >
              <span className="os-label block">SYSTEM LIFT RECORDS</span>
              <div className="space-y-4">
                {store.workouts.prs.map((pr, index) => (
                  <motion.div
                    key={index}
                    className="flex justify-between items-center text-xs font-light pb-2 border-b border-neutral-900 last:border-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 4 }}
                  >
                    <span className="text-neutral-400">{pr.lift}</span>
                    <span className="os-value-mono font-medium">{pr.weight}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick workout logger */}
            <motion.div
              className="os-card p-8 space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 }}
            >
              <span className="os-label block">INDEX ATHLETIC SPRINT</span>
              <form onSubmit={handleAddWorkout} className="space-y-4 text-xs font-light">
                <div className="space-y-2">
                  <label className="text-neutral-500 text-[10px] os-label">Workout Type</label>
                  <select
                    className="os-input w-full p-2.5 rounded-sm os-value-mono"
                    value={workoutType}
                    onChange={(e) => setWorkoutType(e.target.value)}
                  >
                    <option value="Push Day">PUSH DAY (STRENGTH)</option>
                    <option value="Pull Day">PULL DAY (STRENGTH)</option>
                    <option value="Legs Day">LEGS DAY (STRENGTH)</option>
                    <option value="Running">RUNNING (CARDIO)</option>
                    <option value="Mobility & Yoga">MOBILITY & RECOVERY</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-neutral-500 text-[10px] os-label">PR lift / Achievements</label>
                  <input
                    type="text"
                    className="os-input w-full p-2.5 rounded-sm"
                    placeholder="e.g. Squat: 145kg x 6"
                    value={workoutPr}
                    onChange={(e) => setWorkoutPr(e.target.value)}
                  />
                </div>

                <motion.button
                  type="submit"
                  variants={buttonVariants}
                  initial="idle"
                  whileHover="hover"
                  whileTap="tap"
                  className="os-btn-primary w-full py-3 text-xs rounded-sm mt-4 uppercase tracking-widest font-mono"
                >
                  Register training
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
