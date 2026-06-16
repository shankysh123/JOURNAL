"use client";

import React, { useState } from "react";
import { useOSStore } from "@/store/useOSStore";
import { Download, Upload, ShieldAlert, Check, AlertTriangle, RotateCcw, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { staggerContainer, staggerItem, buttonVariants, dangerButtonVariants } from "@/lib/animations";

export default function Settings() {
  const store = useOSStore();
  const [dbJson, setDbJson] = useState("");
  const [sbUrl, setSbUrl] = useState(store.supabaseUrl || "");
  const [sbKey, setSbKey] = useState(store.supabaseAnonKey || "");
  const [isCopied, setIsCopied] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetConfirmText, setResetConfirmText] = useState("");
  const [isResetting, setIsResetting] = useState(false);

  const handleExport = () => {
    const data = {
      user: store.user,
      scores: store.scores,
      habits: store.habits,
      planner: store.planner,
      work: store.work,
      health: store.health,
      workouts: store.workouts,
      nutrition: store.nutrition,
      dopamine: store.dopamine,
      wealth: store.wealth,
      goals: store.goals,
      knowledge: store.knowledge,
      sops: store.sops,
      ideas: store.ideas,
      journals: store.journals,
      spirituality: store.spirituality,
      badges: store.badges,
    };
    const exportedStr = JSON.stringify(data, null, 2);
    setDbJson(exportedStr);
    navigator.clipboard.writeText(exportedStr);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleImport = () => {
    if (!dbJson.trim()) {
      alert("Please paste the exported database JSON string in the console field first.");
      return;
    }
    const success = store.importDB(dbJson);
    if (success) {
      alert("Database import completed successfully. Refined metrics are now loaded.");
      setDbJson("");
    } else {
      alert("Database corruption detected. Import failed. Ensure JSON format fits structural specifications.");
    }
  };

  const handleReset = () => {
    setIsResetting(true);
    setTimeout(() => {
      store.reset();
      setIsResetting(false);
      setShowResetModal(false);
      setResetConfirmText("");
    }, 1500);
  };

  const handleSaveSupabase = (e: React.FormEvent) => {
    e.preventDefault();
    store.setSupabaseConfig(sbUrl, sbKey);
    alert("Supabase credentials saved locally. Cloud synchronization active.");
  };

  return (
    <>
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 select-none"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* DB Backup Management */}
        <motion.div variants={staggerItem} className="os-card p-8 space-y-6">
          <span className="os-label block">SYSTEM BACKUP CONSOLE</span>
          
          <p className="text-xs font-light text-neutral-400 leading-relaxed">
            ASCENSION OS uses local-first state persistence. To back up your data or transfer it to another device, copy the exported JSON ledger below.
          </p>

          <textarea
            className="os-input w-full h-48 p-3 rounded-sm os-value-mono text-[10px] resize-none select-text"
            placeholder="Paste backup JSON string here to import, or click Export to generate..."
            value={dbJson}
            onChange={(e) => setDbJson(e.target.value)}
          />

          <div className="flex gap-4">
            <motion.button
              onClick={handleExport}
              variants={buttonVariants}
              initial="idle"
              whileHover="hover"
              whileTap="tap"
              className="os-btn-secondary flex-1 py-3 text-xs rounded-sm flex items-center justify-center gap-2 uppercase tracking-widest font-mono"
            >
              <AnimatePresence mode="wait">
                {isCopied ? (
                  <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-white" />
                    <span>Copied</span>
                  </motion.div>
                ) : (
                  <motion.div key="export" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-2">
                    <Download className="w-3.5 h-3.5" />
                    <span>Export</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
            
            <motion.button
              onClick={handleImport}
              variants={buttonVariants}
              initial="idle"
              whileHover="hover"
              whileTap="tap"
              className="os-btn-primary flex-1 py-3 text-xs rounded-sm flex items-center justify-center gap-2 uppercase tracking-widest font-mono"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import</span>
            </motion.button>
          </div>

          {/* Danger zone reset */}
          <div className="border-t border-neutral-900 pt-6 mt-4 space-y-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-3.5 h-3.5 text-red-500/60" />
              <span className="os-label text-red-500/60">DANGER ZONE</span>
            </div>

            <motion.button
              onClick={() => setShowResetModal(true)}
              variants={dangerButtonVariants}
              initial="idle"
              whileHover="hover"
              whileTap="tap"
              className="w-full border border-neutral-900 text-neutral-500 hover:text-red-400 py-4 text-xs rounded-sm flex items-center justify-center gap-3 uppercase tracking-widest font-mono transition-colors danger-glow"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <ShieldAlert className="w-4 h-4" />
              </motion.div>
              <span>Reset All System Data</span>
            </motion.button>

            <motion.button
              onClick={() => {
                if (confirm("Clear all XP alerts?")) {
                  store.xpAlerts.forEach(a => store.clearXpAlert(a.id));
                }
              }}
              variants={buttonVariants}
              initial="idle"
              whileHover="hover"
              whileTap="tap"
              className="w-full os-btn-secondary py-3 text-xs rounded-sm flex items-center justify-center gap-2 uppercase tracking-widest font-mono"
            >
              <Trash2 className="w-3.5 h-3.5 text-neutral-500" />
              <span>Clear Alert Queue</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Supabase Link */}
        <motion.div variants={staggerItem} className="os-card p-8 space-y-6 self-start">
          <span className="os-label block">SUPABASE CLOUD SYNC</span>
          
          <p className="text-xs font-light text-neutral-400 leading-relaxed">
            Link your private Supabase database instance to synchronize metrics across systems automatically in the background.
          </p>

          <form onSubmit={handleSaveSupabase} className="space-y-4 text-xs font-light">
            <div className="space-y-2">
              <label className="text-neutral-500 text-[10px] os-label">Supabase URL</label>
              <input
                type="text"
                className="os-input w-full p-2.5 rounded-sm os-value-mono"
                placeholder="https://xyzcompany.supabase.co"
                value={sbUrl}
                onChange={(e) => setSbUrl(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-neutral-500 text-[10px] os-label">Supabase Anon Key</label>
              <input
                type="password"
                className="os-input w-full p-2.5 rounded-sm os-value-mono"
                placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                value={sbKey}
                onChange={(e) => setSbKey(e.target.value)}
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
              Secure Bind Credentials
            </motion.button>
          </form>
        </motion.div>
      </motion.div>

      {/* ===== RESET CONFIRMATION MODAL ===== */}
      <AnimatePresence>
        {showResetModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center reset-overlay bg-black/70"
            onClick={() => !isResetting && setShowResetModal(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-neutral-950 border border-neutral-800 rounded-sm p-8 max-w-md w-full mx-4 space-y-6 shadow-2xl"
            >
              {isResetting ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center space-y-6 py-8"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <RotateCcw className="w-8 h-8 text-red-500/60" />
                  </motion.div>
                  <div className="space-y-2 text-center">
                    <p className="text-sm font-light text-neutral-200">SYSTEM PURGE IN PROGRESS</p>
                    <p className="text-[10px] os-label text-neutral-500">Resetting all metrics to factory defaults...</p>
                  </div>
                  <motion.div
                    className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden"
                  >
                    <motion.div
                      className="h-full bg-red-500/60"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 1.3, ease: "easeInOut" }}
                    />
                  </motion.div>
                </motion.div>
              ) : (
                <>
                  {/* Warning Icon */}
                  <div className="flex flex-col items-center space-y-4">
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, -5, 5, -5, 0],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-16 h-16 rounded-full border-2 border-red-500/30 bg-red-500/5 flex items-center justify-center"
                    >
                      <AlertTriangle className="w-7 h-7 text-red-500/70" />
                    </motion.div>
                    <div className="text-center space-y-2">
                      <h3 className="text-sm font-light text-neutral-200">COMPLETE SYSTEM WIPE</h3>
                      <p className="text-xs text-neutral-500 leading-relaxed max-w-xs">
                        This action will permanently erase all tracked data including habits, workouts, goals, journal entries, XP progress, and reset to factory defaults.
                      </p>
                    </div>
                  </div>

                  {/* Confirmation Input */}
                  <div className="space-y-2">
                    <label className="os-label text-neutral-600 text-[9px]">
                      TYPE &quot;RESET&quot; TO CONFIRM
                    </label>
                    <input
                      type="text"
                      className="os-input w-full p-3 rounded-sm text-center text-sm os-value-mono tracking-widest"
                      placeholder="RESET"
                      value={resetConfirmText}
                      onChange={(e) => setResetConfirmText(e.target.value.toUpperCase())}
                      autoFocus
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <motion.button
                      onClick={() => {
                        setShowResetModal(false);
                        setResetConfirmText("");
                      }}
                      variants={buttonVariants}
                      initial="idle"
                      whileHover="hover"
                      whileTap="tap"
                      className="os-btn-secondary flex-1 py-3 text-xs rounded-sm uppercase tracking-widest font-mono"
                    >
                      Abort
                    </motion.button>
                    <motion.button
                      onClick={handleReset}
                      disabled={resetConfirmText !== "RESET"}
                      variants={resetConfirmText === "RESET" ? dangerButtonVariants : undefined}
                      initial="idle"
                      whileHover={resetConfirmText === "RESET" ? "hover" : undefined}
                      whileTap={resetConfirmText === "RESET" ? "tap" : undefined}
                      className={`flex-1 py-3 text-xs rounded-sm uppercase tracking-widest font-mono border flex items-center justify-center gap-2 transition-all ${
                        resetConfirmText === "RESET"
                          ? "border-red-500/50 bg-red-500/10 text-red-400 hover:bg-red-500/20 danger-glow cursor-pointer"
                          : "border-neutral-800 bg-neutral-950 text-neutral-600 cursor-not-allowed"
                      }`}
                    >
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>Purge Data</span>
                    </motion.button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
