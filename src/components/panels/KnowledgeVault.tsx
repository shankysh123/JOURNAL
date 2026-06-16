"use client";

import React, { useState } from "react";
import { useOSStore } from "@/store/useOSStore";
import { FileText, PenTool, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, buttonVariants, cardHover } from "@/lib/animations";

export default function KnowledgeVault() {
  const store = useOSStore();
  const [activeSubTab, setActiveSubTab] = useState<"notes" | "sops" | "journal" | "spirituality">("notes");

  // Notes inputs
  const [noteTitle, setNoteTitle] = useState("");
  const [noteAuthor, setNoteAuthor] = useState("");
  const [noteTags, setNoteTags] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [noteQuote, setNoteQuote] = useState("");

  // Journal inputs
  const [journalMood, setJournalMood] = useState("Focused");
  const [journalWins, setJournalWins] = useState("");
  const [journalReflect, setJournalReflect] = useState("");

  // Spirituality inputs
  const [medMins, setMedMins] = useState(15);
  const [prayers, setPrayers] = useState(1);
  const [mindfulnessIdx, setMindfulnessIdx] = useState(85);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;
    store.addKnowledgeNote(noteTitle, noteAuthor, noteTags, noteContent, noteQuote);
    setNoteTitle("");
    setNoteAuthor("");
    setNoteTags("");
    setNoteContent("");
    setNoteQuote("");
  };

  const handleLogJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalWins.trim() || !journalReflect.trim()) return;
    store.logJournal(journalMood, journalWins, journalReflect);
    setJournalWins("");
    setJournalReflect("");
    alert("Daily reflection saved and locked.");
  };

  const handleLogSpirituality = (e: React.FormEvent) => {
    e.preventDefault();
    store.logSpirituality(medMins, prayers, mindfulnessIdx);
    setMedMins(15);
    setPrayers(1);
    setMindfulnessIdx(80);
    alert("Spiritual realignment logs recorded.");
  };

  const tabs = [
    { id: "notes" as const, label: "Notes & Quotes" },
    { id: "sops" as const, label: "SOPs" },
    { id: "journal" as const, label: "Journal" },
    { id: "spirituality" as const, label: "Spirituality" },
  ];

  return (
    <motion.div
      className="space-y-10 select-none"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {/* Sub-tab Navigation */}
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
                layoutId="knowledgeTabIndicator"
                className="absolute bottom-0 left-0 right-0 h-[1px] bg-white"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* 1. NOTES & QUOTES SUBTAB */}
      {activeSubTab === "notes" && (
        <motion.div
          key="notes"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12"
        >
          {/* Notes display */}
          <div className="lg:col-span-2 space-y-8">
            <span className="os-label block">SYSTEM KNOWLEDGE DIGESTS</span>
            {store.knowledge.length === 0 ? (
              <div className="text-neutral-600 text-xs os-value-mono py-4 text-center">NO KNOWLEDGE ENTRIES FOUND</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {store.knowledge.map((item, index) => (
                  <motion.div
                    key={index}
                    className="os-card p-6 flex flex-col justify-between space-y-6"
                    whileHover={cardHover}
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1">
                        {item.tags.map((tag, tIdx) => (
                          <motion.span
                            key={tIdx}
                            className="text-[8px] os-label px-1.5 border border-neutral-900 text-neutral-500 rounded-sm"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 + tIdx * 0.05 }}
                          >
                            #{tag.toUpperCase()}
                          </motion.span>
                        ))}
                      </div>
                      <h3 className="text-sm font-normal text-neutral-200">{item.title}</h3>
                      {item.author && <span className="text-[9px] os-label text-neutral-600">BY {item.author.toUpperCase()}</span>}
                      <p className="text-neutral-400 text-xs font-light leading-relaxed select-text">
                        {item.note}
                      </p>
                    </div>

                    {item.quote && (
                      <motion.div
                        className="border-t border-neutral-950 pt-4 flex gap-2 items-start text-neutral-500 italic text-[11px]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        <Quote className="w-3.5 h-3.5 flex-shrink-0 opacity-40 mt-0.5" />
                        <p className="select-text">&ldquo;{item.quote}&rdquo;</p>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Add note form */}
          <motion.div
            className="os-card p-8 space-y-6 self-start"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="os-label block">SECURE WISDOM DIGEST</span>
            <form onSubmit={handleAddNote} className="space-y-4 text-xs font-light">
              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Book / Paper Title</label>
                <input
                  type="text"
                  className="os-input w-full p-2.5 rounded-sm"
                  placeholder="e.g. Meditations"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Author</label>
                <input
                  type="text"
                  className="os-input w-full p-2.5 rounded-sm"
                  placeholder="e.g. Marcus Aurelius"
                  value={noteAuthor}
                  onChange={(e) => setNoteAuthor(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Tags (comma separated)</label>
                <input
                  type="text"
                  className="os-input w-full p-2.5 rounded-sm"
                  placeholder="Stoicism, Discipline"
                  value={noteTags}
                  onChange={(e) => setNoteTags(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Core Learning / Synthesis</label>
                <textarea
                  className="os-input w-full p-2.5 rounded-sm h-24 resize-none"
                  placeholder="Synthesize the key mental framework..."
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Anchor Quote</label>
                <input
                  type="text"
                  className="os-input w-full p-2.5 rounded-sm"
                  placeholder="The happiness of your life depends..."
                  value={noteQuote}
                  onChange={(e) => setNoteQuote(e.target.value)}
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
                Ingest Wisdom
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}

      {/* 2. SOPS SUBTAB */}
      {activeSubTab === "sops" && (
        <motion.div
          key="sops"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
        >
          {store.sops.map((sop, sIdx) => (
            <motion.div
              key={sIdx}
              className="os-card p-8 space-y-6"
              whileHover={cardHover}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sIdx * 0.1 }}
            >
              <div className="flex justify-between items-center border-b border-neutral-900 pb-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-normal text-neutral-200">{sop.name}</h3>
                  <span className="text-[8px] os-label text-neutral-500">{sop.category.toUpperCase()} SYSTEM FLOW</span>
                </div>
                <FileText className="w-4 h-4 text-neutral-500" />
              </div>

              <div className="space-y-3.5">
                {sop.checklist.map((step, stepIdx) => (
                  <motion.div
                    key={stepIdx}
                    className="flex gap-3 items-start"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: sIdx * 0.1 + stepIdx * 0.06 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className="w-4 h-4 border border-neutral-800 rounded-sm flex items-center justify-center mt-0.5 hover:border-neutral-600 cursor-pointer">
                      <div className="w-2 h-2 bg-neutral-800 hover:bg-neutral-400 rounded-[1px] transition-colors" />
                    </div>
                    <span className="text-xs font-light text-neutral-300 leading-normal select-text">
                      {step}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* 3. JOURNAL SUBTAB */}
      {activeSubTab === "journal" && (
        <motion.div
          key="journal"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12"
        >
          {/* History */}
          <div className="lg:col-span-2 space-y-6">
            <span className="os-label block">HISTORICAL REFLECTIONS</span>
            <div className="space-y-6">
              {store.journals.map((entry, idx) => (
                <motion.div
                  key={idx}
                  className="os-card p-8 space-y-6"
                  whileHover={cardHover}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="flex justify-between items-center border-b border-neutral-900 pb-4">
                    <div>
                      <span className="text-[9px] os-label text-neutral-600">{entry.date}</span>
                      <h4 className="text-xs text-neutral-400 mt-1">Mood State: <span className="text-white font-mono uppercase text-[10px]">{entry.mood}</span></h4>
                    </div>
                    <PenTool className="w-4 h-4 text-neutral-600" />
                  </div>
                  
                  <div className="space-y-4 text-xs font-light select-text">
                    <div className="space-y-1">
                      <span className="text-[9px] os-label text-neutral-500">Major System Wins</span>
                      <p className="text-neutral-300 leading-relaxed">{entry.Win}</p>
                    </div>
                    <div className="space-y-1 pt-2">
                      <span className="text-[9px] os-label text-neutral-500">Self Evaluation & Reflection</span>
                      <p className="text-neutral-400 leading-relaxed">{entry.reflection}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Form */}
          <motion.div
            className="os-card p-8 space-y-6 self-start"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="os-label block">LOG DAILY REFLECTION</span>
            <form onSubmit={handleLogJournal} className="space-y-4 text-xs font-light">
              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Current Mood State</label>
                <select
                  className="os-input w-full p-2.5 rounded-sm os-value-mono"
                  value={journalMood}
                  onChange={(e) => setJournalMood(e.target.value)}
                >
                  <option value="Focused">FOCUSED / CALM</option>
                  <option value="Stressed">STRESSED / RESTLESS</option>
                  <option value="Fatigued">FATIGUED / OVERWORKED</option>
                  <option value="Flow State">FLOW STATE / HIGH AGENTIC</option>
                  <option value="Grateful">GRATEFUL / MINDFUL</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Core Win of the Day</label>
                <textarea
                  className="os-input w-full p-2.5 rounded-sm h-18 resize-none"
                  placeholder="Detail a major milestone or tactical win secured..."
                  value={journalWins}
                  onChange={(e) => setJournalWins(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Reflection & Lessons</label>
                <textarea
                  className="os-input w-full p-2.5 rounded-sm h-28 resize-none"
                  placeholder="Perform an honest self-evaluation..."
                  value={journalReflect}
                  onChange={(e) => setJournalReflect(e.target.value)}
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
                Log reflection
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}

      {/* 4. SPIRITUALITY SUBTAB */}
      {activeSubTab === "spirituality" && (
        <motion.div
          key="spirituality"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12"
        >
          {/* Stats */}
          <div className="lg:col-span-2 space-y-6">
            <span className="os-label block">SYSTEM SPIRITUAL METRICS</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: "TOTAL SILENT MEDITATION", value: store.spirituality.meditationTotal, unit: "minutes", sub: "Aligned consciousness" },
                { label: "PRAYERS LOGGED", value: store.spirituality.prayerCount, unit: "sessions", sub: "Structural gratitude alignment" },
                { label: "MINDFULNESS INDEX", value: store.spirituality.mindfulnessIndex, unit: "/ 100", sub: "Self-assessed coherence score" },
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
          </div>

          {/* Form */}
          <motion.div
            className="os-card p-8 space-y-6 self-start"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="os-label block">REALIGN SYSTEM CONSCIOUSNESS</span>
            <form onSubmit={handleLogSpirituality} className="space-y-4 text-xs font-light">
              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Meditation Duration (Mins)</label>
                <input
                  type="number"
                  className="os-input w-full p-2.5 rounded-sm os-value-mono"
                  value={medMins}
                  onChange={(e) => setMedMins(parseInt(e.target.value) || 0)}
                  min={5}
                />
              </div>

              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Prayers / Alignment Logs</label>
                <input
                  type="number"
                  className="os-input w-full p-2.5 rounded-sm os-value-mono"
                  value={prayers}
                  onChange={(e) => setPrayers(parseInt(e.target.value) || 0)}
                  min={0}
                />
              </div>

              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Mindfulness Index (0-100)</label>
                <input
                  type="number"
                  className="os-input w-full p-2.5 rounded-sm os-value-mono"
                  value={mindfulnessIdx}
                  onChange={(e) => setMindfulnessIdx(parseInt(e.target.value) || 0)}
                  min={0}
                  max={100}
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
                Log realign entry
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
