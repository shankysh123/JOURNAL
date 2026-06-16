"use client";

import React, { useState } from "react";
import { useOSStore, DopamineCaps } from "@/store/useOSStore";
import { MinimalBarChart } from "../ui/MinimalChart";
import { Plus, Smartphone, Eye, Play, Film } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, buttonVariants } from "@/lib/animations";

export default function DopamineControl() {
  const store = useOSStore();
  const [logMins, setLogMins] = useState(15);

  const handleLogDopamine = (key: keyof DopamineCaps) => {
    store.logDopamine(key, logMins);
  };

  // Convert dopamine.today and dopamine.caps into MinimalBarChart structure
  const barChartData = Object.keys(store.dopamine.caps).map((k) => {
    const key = k as keyof DopamineCaps;
    return {
      label: key.toUpperCase(),
      value: store.dopamine.today[key] || 0,
      limit: store.dopamine.caps[key] || 0,
    };
  });

  const dopamineButtons = [
    { key: "phone" as keyof DopamineCaps, icon: Smartphone, label: "Phone Screen Time" },
    { key: "social" as keyof DopamineCaps, icon: Eye, label: "Social Media Apps" },
    { key: "youtube" as keyof DopamineCaps, icon: Play, label: "YouTube Media" },
    { key: "netflix" as keyof DopamineCaps, icon: Film, label: "Netflix / Movies" },
  ];

  return (
    <motion.div
      className="space-y-12 select-none"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header metrics */}
      <motion.div variants={staggerItem} className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-neutral-900 pb-12">
        <motion.div
          className="space-y-3"
          whileHover={{ x: 4 }}
          transition={{ duration: 0.2 }}
        >
          <span className="os-label block">Focus Quality Index</span>
          <div className="flex items-baseline gap-2">
            <motion.h1
              className="os-heading text-5xl font-extralight os-value-mono stat-value"
              key={store.scores.productivity}
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              {store.scores.productivity}%
            </motion.h1>
            <span className="text-neutral-500 text-xs font-light">rating</span>
          </div>
          <p className="text-neutral-400 text-xs font-light leading-relaxed">
            Measures your deep work sprint consistency over the past 3 days and task completion velocities.
          </p>
        </motion.div>

        <motion.div
          className="space-y-3"
          whileHover={{ x: 4 }}
          transition={{ duration: 0.2 }}
        >
          <span className="os-label block">Discipline Index</span>
          <div className="flex items-baseline gap-2">
            <motion.h1
              className="os-heading text-5xl font-extralight os-value-mono stat-value"
              key={store.scores.discipline}
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              {store.scores.discipline}%
            </motion.h1>
            <span className="text-neutral-500 text-xs font-light">rating</span>
          </div>
          <p className="text-neutral-400 text-xs font-light leading-relaxed">
            Aggregates daily habit completion rates and calculates negative penalties for exceeding preset dopamine caps.
          </p>
        </motion.div>
      </motion.div>

      {/* 2. Chart visualization */}
      <motion.div variants={staggerItem} className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        <motion.div
          className="lg:col-span-2 os-card p-8 space-y-6"
          whileHover={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          <span className="os-label block">Consumption vs daily threshold (Minutes)</span>
          <MinimalBarChart data={barChartData} height={150} barColor="#ffffff" />
          <div className="text-[10px] os-label text-neutral-500 text-center mt-4 italic">
            Dashed lines indicate strict structural consumption caps
          </div>
        </motion.div>

        {/* Input panel */}
        <motion.div
          className="os-card p-8 space-y-6 self-start"
          whileHover={{ borderColor: "rgba(255,255,255,0.1)" }}
        >
          <span className="os-label block">LOG DISTRACTION MINUTES</span>
          <div className="space-y-4">
            {/* Range input */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-light os-value-mono">
                <span className="text-neutral-500">Duration</span>
                <motion.span
                  key={logMins}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.15 }}
                >
                  {logMins} mins
                </motion.span>
              </div>
              <input
                type="range"
                className="w-full h-1 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-white"
                min={5}
                max={120}
                step={5}
                value={logMins}
                onChange={(e) => setLogMins(parseInt(e.target.value) || 15)}
              />
            </div>

            {/* Quick Actions buttons */}
            <div className="grid grid-cols-1 gap-3 pt-2">
              {dopamineButtons.map((btn, index) => {
                const Icon = btn.icon;
                return (
                  <motion.button
                    key={btn.key}
                    onClick={() => handleLogDopamine(btn.key)}
                    variants={buttonVariants}
                    initial="idle"
                    whileHover="hover"
                    whileTap="tap"
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="os-btn-secondary p-3.5 rounded-sm flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2 text-neutral-300">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{btn.label}</span>
                    </div>
                    <motion.div
                      whileHover={{ rotate: 90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </motion.div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
