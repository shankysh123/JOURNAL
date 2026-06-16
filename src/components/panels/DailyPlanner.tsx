"use client";

import React, { useState } from "react";
import { useOSStore } from "@/store/useOSStore";
import { Square, CheckSquare } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, buttonVariants } from "@/lib/animations";

export default function DailyPlanner() {
  const store = useOSStore();
  const [taskText, setTaskText] = useState("");
  const [taskPriority, setTaskPriority] = useState("Medium");
  const [taskCategory, setTaskCategory] = useState("Business");

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    store.addTask(taskText, taskPriority, taskCategory);
    setTaskText("");
  };

  const getPriorityColor = (p: string) => {
    switch (p) {
      case "High": return "text-white border-neutral-400";
      case "Medium": return "text-neutral-400 border-neutral-700";
      case "Low": default: return "text-neutral-600 border-neutral-800";
    }
  };

  return (
    <motion.div
      className="grid grid-cols-1 xl:grid-cols-3 gap-8 md:gap-12 select-none"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {/* Column 1 & 2: Tasks and Daily Routines */}
      <div className="xl:col-span-2 space-y-12">
        {/* Task Manager */}
        <motion.div variants={staggerItem} className="space-y-6">
          <span className="os-label block">SYSTEM TASK LEDGER</span>
          
          <form onSubmit={handleAddTask} className="flex flex-wrap gap-4 items-center bg-[#050505] p-4 border border-neutral-900 rounded-sm">
            <input
              type="text"
              className="os-input flex-1 p-2 rounded-sm text-xs"
              placeholder="Deploy code / draft SOP..."
              value={taskText}
              onChange={(e) => setTaskText(e.target.value)}
            />
            <div className="flex gap-2">
              <select
                className="os-input p-2 rounded-sm text-[10px] os-value-mono"
                value={taskPriority}
                onChange={(e) => setTaskPriority(e.target.value)}
              >
                <option value="High">HIGH PRIORITY</option>
                <option value="Medium">MEDIUM</option>
                <option value="Low">LOW</option>
              </select>
              <select
                className="os-input p-2 rounded-sm text-[10px] os-value-mono"
                value={taskCategory}
                onChange={(e) => setTaskCategory(e.target.value)}
              >
                <option value="Business">BUSINESS</option>
                <option value="Client">CLIENT</option>
                <option value="Learning">LEARNING</option>
                <option value="Health">HEALTH</option>
              </select>
            </div>
            <motion.button
              type="submit"
              variants={buttonVariants}
              initial="idle"
              whileHover="hover"
              whileTap="tap"
              className="os-btn-primary px-4 py-2 text-xs rounded-sm"
            >
              ENQUEUE
            </motion.button>
          </form>

          {/* List of Tasks */}
          <div className="space-y-3">
            {store.work.tasks.length === 0 ? (
              <div className="text-neutral-600 text-xs os-value-mono py-4 text-center">NO ENQUEUED TASKS</div>
            ) : (
              store.work.tasks.map((task, index) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  onClick={() => store.toggleTask(task.id)}
                  whileHover={{ x: 4, borderColor: "rgba(255,255,255,0.15)" }}
                  whileTap={{ scale: 0.99 }}
                  className="flex items-center justify-between p-4 bg-black border border-neutral-900 rounded-sm cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={task.done ? { scale: [1, 1.3, 1] } : {}}
                      transition={{ duration: 0.3 }}
                    >
                      {task.done ? (
                        <CheckSquare className="w-4 h-4 text-white" />
                      ) : (
                        <Square className="w-4 h-4 text-neutral-600" />
                      )}
                    </motion.div>
                    <span className={`text-xs font-light ${task.done ? "line-through text-neutral-600" : "text-neutral-200"}`}>
                      {task.text}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[8px] os-label px-2 py-0.5 border border-neutral-800 text-neutral-500 rounded-sm">
                      {task.category}
                    </span>
                    <span className={`text-[8px] os-value-mono px-2 py-0.5 border rounded-sm ${getPriorityColor(task.priority)}`}>
                      {task.priority.toUpperCase()}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>

        {/* Rituals Grid */}
        <motion.div variants={staggerItem} className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-neutral-900 pt-8">
          {/* Morning Checklist */}
          <div className="space-y-6">
            <span className="os-label block">MORNING BIOMETRIC RITUALS</span>
            <div className="space-y-3">
              {store.planner.morningChecklist.map((item, index) => (
                <motion.div
                  key={index}
                  onClick={() => store.toggleMorningChecklist(index)}
                  whileHover={{ x: 4, borderColor: "rgba(255,255,255,0.1)" }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-center gap-3 p-3 bg-[#050505] border border-neutral-900 rounded-sm cursor-pointer transition-colors"
                >
                  <motion.div animate={item.done ? { rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] } : {}} transition={{ duration: 0.4 }}>
                    {item.done ? (
                      <CheckSquare className="w-3.5 h-3.5 text-white" />
                    ) : (
                      <Square className="w-3.5 h-3.5 text-neutral-700" />
                    )}
                  </motion.div>
                  <span className={`text-xs font-light ${item.done ? "line-through text-neutral-500" : "text-neutral-300"}`}>
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Evening Checklist */}
          <div className="space-y-6">
            <span className="os-label block">EVENING RETINA DISCONNECT</span>
            <div className="space-y-3">
              {store.planner.eveningChecklist.map((item, index) => (
                <motion.div
                  key={index}
                  onClick={() => store.toggleEveningChecklist(index)}
                  whileHover={{ x: 4, borderColor: "rgba(255,255,255,0.1)" }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 + 0.2 }}
                  className="flex items-center gap-3 p-3 bg-[#050505] border border-neutral-900 rounded-sm cursor-pointer transition-colors"
                >
                  <motion.div animate={item.done ? { rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] } : {}} transition={{ duration: 0.4 }}>
                    {item.done ? (
                      <CheckSquare className="w-3.5 h-3.5 text-white" />
                    ) : (
                      <Square className="w-3.5 h-3.5 text-neutral-700" />
                    )}
                  </motion.div>
                  <span className={`text-xs font-light ${item.done ? "line-through text-neutral-500" : "text-neutral-300"}`}>
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Column 3: Chronological Time Blocks */}
      <motion.div variants={staggerItem} className="space-y-6 border-l border-neutral-900 pl-8">
        <span className="os-label block">CHRONO-TIMELINE</span>
        <div className="space-y-6 overflow-y-auto max-h-[600px] pr-2">
          {store.planner.schedule.map((block, index) => (
            <motion.div
              key={index}
              className="flex gap-4 items-start group"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04, duration: 0.4 }}
              whileHover={{ x: 4 }}
            >
              <div className="os-value-mono text-[10px] text-neutral-500 font-light mt-0.5 min-w-[36px]">
                {block.hour}
              </div>
              <div className="flex-1 pb-4 border-b border-neutral-900 group-last:border-none">
                <p className="text-xs font-light text-neutral-300 group-hover:text-white transition-colors">
                  {block.text}
                </p>
                <div className="mt-1 text-[8px] os-label text-neutral-600">
                  {block.assigned ? "SYSTEM PRESET" : "ALLOCATED TIME BLOCK"}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
