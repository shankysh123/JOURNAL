"use client";

import React, { useState } from "react";
import { useOSStore, Goal } from "@/store/useOSStore";
import { Award } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, buttonVariants, cardHover, cardTap } from "@/lib/animations";

export default function GoalsPanel() {
  const store = useOSStore();
  const [goalText, setGoalText] = useState("");
  const [goalTarget, setGoalTarget] = useState<Goal["target"]>("Daily");
  const [goalCategory, setGoalCategory] = useState("Productivity");

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalText.trim()) return;
    store.addGoal(goalText, goalTarget, goalCategory);
    setGoalText("");
  };

  const handleProgressChange = (id: number, val: number) => {
    store.updateGoalProgress(id, val);
  };

  return (
    <motion.div
      className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 select-none"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {/* Goals List */}
      <div className="lg:col-span-2 space-y-8">
        <motion.span variants={staggerItem} className="os-label block">SYSTEM OBJECTIVES TRACKING</motion.span>
        
        <div className="space-y-6">
          {store.goals.length === 0 ? (
            <div className="text-neutral-600 text-xs os-value-mono py-4 text-center">NO OBJECTIVES FOUND</div>
          ) : (
            store.goals.map((goal, index) => {
              const isFinished = goal.progress === 100;
              return (
                <motion.div
                  key={goal.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={cardHover}
                  whileTap={cardTap}
                  className="os-card p-6 space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-[8px] os-label px-1.5 border border-neutral-900 text-neutral-500 rounded-sm">
                        {goal.target.toUpperCase()} TARGET / {goal.category.toUpperCase()}
                      </span>
                      <p className={`text-sm font-light mt-2 ${isFinished ? "line-through text-neutral-500" : "text-neutral-200"}`}>
                        {goal.text}
                      </p>
                    </div>
                    {isFinished && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      >
                        <Award className="w-4 h-4 text-white" />
                      </motion.div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] os-value-mono text-neutral-500">
                      <span>Completion State</span>
                      <motion.span
                        key={goal.progress}
                        initial={{ scale: 1.3 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {goal.progress}%
                      </motion.span>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      {/* Visual progress bar */}
                      <div className="flex-1 bg-neutral-950 h-1 rounded-full overflow-hidden border border-neutral-900">
                        <motion.div
                          className="bg-white h-full progress-shine"
                          initial={{ width: 0 }}
                          animate={{ width: `${goal.progress}%` }}
                          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                      
                      {/* Sliding input to update */}
                      <input
                        type="range"
                        className="w-24 h-1 bg-neutral-905 rounded-lg appearance-none cursor-pointer accent-white"
                        min={0}
                        max={100}
                        value={goal.progress}
                        onChange={(e) => handleProgressChange(goal.id, parseInt(e.target.value) || 0)}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      {/* Add Goal Form */}
      <motion.div variants={staggerItem} className="os-card p-8 space-y-6 self-start">
        <span className="os-label block">ENROLL NEW GOAL</span>
        <form onSubmit={handleAddGoal} className="space-y-4 text-xs font-light">
          <div className="space-y-2">
            <label className="text-neutral-500 text-[10px] os-label">Goal Target</label>
            <input
              type="text"
              className="os-input w-full p-2.5 rounded-sm"
              placeholder="e.g. Read 2 books this month"
              value={goalText}
              onChange={(e) => setGoalText(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-neutral-500 text-[10px] os-label">Timeframe Scope</label>
            <select
              className="os-input w-full p-2.5 rounded-sm os-value-mono"
              value={goalTarget}
              onChange={(e) => setGoalTarget(e.target.value as Goal["target"])}
            >
              <option value="Daily">DAILY OBJECTIVE</option>
              <option value="Weekly">WEEKLY FOCUS</option>
              <option value="Monthly">MONTHLY TARGET</option>
              <option value="Annual">ANNUAL VISION</option>
              <option value="Life">LIFE MISSION</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-neutral-500 text-[10px] os-label">Category</label>
            <select
              className="os-input w-full p-2.5 rounded-sm os-value-mono"
              value={goalCategory}
              onChange={(e) => setGoalCategory(e.target.value)}
            >
              <option value="Productivity">PRODUCTIVITY</option>
              <option value="Health">HEALTH & ATHLETICS</option>
              <option value="Wealth">FINANCE & BUSINESS</option>
              <option value="Knowledge">KNOWLEDGE & SKILLS</option>
              <option value="Discipline">DISCIPLINE</option>
            </select>
          </div>

          <motion.button
            type="submit"
            variants={buttonVariants}
            initial="idle"
            whileHover="hover"
            whileTap="tap"
            className="os-btn-primary w-full py-3 text-xs rounded-sm mt-4 uppercase tracking-widest font-mono"
          >
            Register Goal
          </motion.button>
        </form>
      </motion.div>
    </motion.div>
  );
}
