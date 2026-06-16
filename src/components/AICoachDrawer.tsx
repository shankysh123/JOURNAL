"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { useOSStore } from "@/store/useOSStore";
import { X, Send, Bot, User as UserIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { drawerVariants } from "@/lib/animations";

interface AICoachDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: number;
  sender: "coach" | "user";
  text: string;
}

export const AICoachDrawer: React.FC<AICoachDrawerProps> = ({ isOpen, onClose }) => {
  const store = useOSStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Helper to generate coaching advice based on state metrics
  const generateCoachAdvice = useCallback(() => {
    const health = store.health;
    const work = store.work;
    const dopamine = store.dopamine;
    const scores = store.scores;

    const advicePoints: string[] = [];

    // Analyze water
    if (health.waterIntake < health.waterTarget * 0.5) {
      advicePoints.push(`- Hydration deficiency identified: You are at ${health.waterIntake}ml out of a ${health.waterTarget}ml target. Drink 500ml immediately to recover focus levels.`);
    }

    // Analyze steps
    if (health.stepsCount < health.stepsTarget * 0.7) {
      advicePoints.push(`- Low somatic activity: Currently at ${health.stepsCount}/${health.stepsTarget} steps. A brief 15-minute zone 2 walk will stimulate mental processing.`);
    }

    // Analyze deep work
    const todayStr = new Date().toISOString().split("T")[0];
    const todayWork = work.deepWorkSessions.find((s) => s.date === todayStr)?.hours || 0;
    if (todayWork < 3) {
      advicePoints.push(`- Deep work deficiency: You have logged ${todayWork}h today. Propose a single 90-minute distraction-free sprint on your focus target: "${store.user.currentFocus}".`);
    }

    // Analyze dopamine caps
    let dopamineExceeded = false;
    Object.keys(dopamine.caps).forEach((k) => {
      const key = k as keyof typeof dopamine.caps;
      if (dopamine.today[key] > dopamine.caps[key]) {
        dopamineExceeded = true;
      }
    });
    if (dopamineExceeded) {
      advicePoints.push(`- Dopamine threshold breached: Screen or media limits exceeded. Initiate complete screen disconnect (grayscale lock, physical distance).`);
    }

    // Default clean output
    if (advicePoints.length === 0) {
      advicePoints.push(`- System optimized. Daily mastery score is exceptional at ${scores.daily}%. Maintain structural discipline and focus on your evening disconnect routine.`);
    }

    return advicePoints.join("\n\n");
  }, [store.health, store.work, store.dopamine, store.scores, store.user.currentFocus]);

  // Initialize with a welcome advice from the coach
  useEffect(() => {
    if (messages.length === 0) {
      const initialAdvice = generateCoachAdvice();
      setMessages([
        {
          id: 1,
          sender: "coach",
          text: `Welcome back, ${store.user.name}. Here is your systemic diagnostic checklist:\n\n${initialAdvice}`,
        },
      ]);
    }
  }, [messages.length, store.user.name, generateCoachAdvice]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      sender: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate coach response
    setTimeout(() => {
      let coachReply = "";
      const textLower = input.toLowerCase();

      if (textLower.includes("review") || textLower.includes("status") || textLower.includes("diagnostic")) {
        coachReply = `Diagnostic review calculated:\n\n${generateCoachAdvice()}`;
      } else if (textLower.includes("focus") || textLower.includes("work")) {
        coachReply = `Your focus target is: "${store.user.currentFocus}". Under Stoic focus protocols, multitasking is structural waste. Silence all notifications, isolate your terminal, and log 60 minutes of uninterrupted work.`;
      } else if (textLower.includes("health") || textLower.includes("water") || textLower.includes("sleep")) {
        coachReply = `Current somatic status: Sleep is at ${store.health.sleepHours} hours. Water intake: ${store.health.waterIntake}/${store.health.waterTarget}ml. Steps: ${store.health.stepsCount}/${store.health.stepsTarget}. Core recommendation: priorize deep delta sleep cycles tonight by disconnecting screens from 21:00.`;
      } else if (textLower.includes("discipline") || textLower.includes("dopamine")) {
        coachReply = `Discipline Score: ${store.scores.discipline}%. Clean dopamine is the key to deep concentration. Keep phone screentime below ${store.dopamine.caps.phone} minutes. Current: ${store.dopamine.today.phone} minutes. Avoid default dopamine loops.`;
      } else {
        coachReply = `Understood, Commander. System logs show a daily discipline score of ${store.scores.daily}%. Your current focus target remains: "${store.user.currentFocus}". What system parameter would you like to recalibrate?`;
      }

      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "coach",
          text: coachReply,
        },
      ]);
      store.addXP(20, "Interacted with Coach Core");
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-y-0 right-0 w-80 md:w-96 bg-neutral-950/95 backdrop-blur-xl border-l border-neutral-800/60 z-50 flex flex-col justify-between shadow-2xl"
          >
            {/* Drawer Header */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6 border-b border-neutral-800/60 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Bot className="w-4 h-4 text-neutral-400" />
                </motion.div>
                <span className="os-subheading text-xs text-neutral-200">AI SYSTEM COACH</span>
              </div>
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.2, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
                className="text-neutral-500 hover:text-neutral-200 transition-colors p-1"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </motion.div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 select-text">
              <AnimatePresence>
                {messages.map((m, index) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 20,
                      delay: index === messages.length - 1 ? 0.1 : 0,
                    }}
                    className={`flex flex-col space-y-2 max-w-[85%] ${
                      m.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {m.sender === "coach" ? (
                        <>
                          <Bot className="w-3.5 h-3.5 text-neutral-500" />
                          <span className="text-[9px] os-label">COACH AI</span>
                        </>
                      ) : (
                        <>
                          <span className="text-[9px] os-label">COMMANDER</span>
                          <UserIcon className="w-3.5 h-3.5 text-neutral-500" />
                        </>
                      )}
                    </div>
                    <div
                      className={`p-4 rounded-sm text-xs leading-relaxed ${
                        m.sender === "user"
                          ? "bg-neutral-900 border border-neutral-800 text-neutral-200"
                          : "bg-black border border-neutral-800 text-neutral-300"
                      } whitespace-pre-wrap`}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing Indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-neutral-500"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-1.5 h-1.5 bg-neutral-500 rounded-full"
                          animate={{ y: [0, -4, 0] }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            delay: i * 0.15,
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={chatEndRef} />
            </div>

            {/* Input Field */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="p-6 border-t border-neutral-800/60 bg-neutral-950/80 backdrop-blur-sm"
            >
              <div className="relative flex items-center">
                <input
                  type="text"
                  className="w-full os-input p-3 pr-10 rounded-sm text-xs font-light tracking-wide placeholder-neutral-600"
                  placeholder="Interrogate coach database (e.g. 'status')..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <motion.button
                  onClick={handleSend}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute right-2 text-neutral-500 hover:text-neutral-200 transition-colors p-1"
                >
                  <Send className="w-3.5 h-3.5" />
                </motion.button>
              </div>
              <div className="mt-3 text-[8px] os-label text-neutral-600 text-center">
                Calm, premium advice powered by local metrics logs
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
