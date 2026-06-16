"use client";

import React, { useState } from "react";
import { useOSStore } from "@/store/useOSStore";
import { MinimalLineChart } from "../ui/MinimalChart";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, buttonVariants, cardHover } from "@/lib/animations";

export default function WealthTracker() {
  const store = useOSStore();
  
  // Transaction inputs
  const [desc, setDesc] = useState("");
  const [type, setType] = useState<"Income" | "Expense" | "Investment">("Expense");
  const [category, setCategory] = useState("Personal");
  const [amount, setAmount] = useState(150);

  const handleLogTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc.trim() || amount <= 0) return;
    store.addExpense(desc, type, category, amount);
    setDesc("");
    setAmount(100);
  };

  // Process data for cumulative line chart
  const txHistoryReversed = [...store.wealth.transactions].reverse();
  let cumulative = 0;
  const chartData = txHistoryReversed.map((tx) => {
    cumulative += tx.amount;
    return {
      label: tx.date.substring(5),
      value: cumulative,
    };
  });

  // Calculate actual savings this month
  const actualSavings = store.wealth.transactions
    .filter((t) => t.type === "Investment" || t.type === "Expense" && t.category === "Savings")
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const financialCards = [
    { label: "MONTHLY INFLOWS", value: store.wealth.monthlyIncome, sub: "Projected business revenue" },
    { label: "MONTHLY SAVINGS PLAN", value: store.wealth.monthlySavingsTarget, sub: "ETF / Asset allocation target" },
    { label: "SAVED THIS MONTH", value: actualSavings, sub: `${Math.round((actualSavings / store.wealth.monthlySavingsTarget) * 100)}% of target secured` },
  ];

  return (
    <motion.div
      className="space-y-12 select-none"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {/* 1. Header financial meters */}
      <motion.div variants={staggerItem} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {financialCards.map((card, i) => (
          <motion.div
            key={card.label}
            className="os-card p-6 flex flex-col justify-between"
            whileHover={cardHover}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <span className="os-label block mb-4">{card.label}</span>
            <div className="flex items-baseline gap-1">
              <span className="text-neutral-500 text-sm font-light">$</span>
              <motion.span
                className="text-3xl font-light os-value-mono stat-value"
                key={card.value}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {card.value.toLocaleString()}
              </motion.span>
            </div>
            <span className="text-[9px] os-label text-neutral-600 mt-4">{card.sub}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* 2. Visualizations and input form */}
      <motion.div variants={staggerItem} className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        <div className="lg:col-span-2 space-y-10">
          {/* Cumulative Ledger Chart */}
          <motion.div
            className="os-card p-8 space-y-6"
            whileHover={{ borderColor: "rgba(255,255,255,0.1)" }}
          >
            <span className="os-label block">Cumulative Net Balance Trajectory ($)</span>
            <MinimalLineChart data={chartData} height={150} />
          </motion.div>

          {/* Ledger Table */}
          <div className="space-y-4">
            <span className="os-label block">FINANCIAL TRANSACTION LEDGER</span>
            <div className="space-y-3 overflow-y-auto max-h-[300px]">
              {store.wealth.transactions.map((tx, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-between p-4 bg-black border border-neutral-900 rounded-sm transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.06 }}
                  whileHover={{ x: 4, borderColor: "rgba(255,255,255,0.1)" }}
                >
                  <div className="flex flex-col">
                    <span className="text-xs font-light text-neutral-200">{tx.desc}</span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[8px] os-label text-neutral-600">{tx.date}</span>
                      <span className="text-[8px] os-label px-1.5 border border-neutral-900 text-neutral-500 rounded-sm">
                        {tx.category.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[9px] os-label text-neutral-600">{tx.type}</span>
                    <motion.span
                      className={`text-xs os-value-mono font-medium ${tx.amount > 0 ? "text-white" : "text-neutral-400"}`}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.06 + 0.2 }}
                    >
                      {tx.amount > 0 ? `+$${tx.amount}` : `-$${Math.abs(tx.amount)}`}
                    </motion.span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Input form */}
        <motion.div
          className="os-card p-8 space-y-6 self-start"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="os-label block">LEDGER TRANSACTION</span>
          <form onSubmit={handleLogTransaction} className="space-y-4 text-xs font-light">
            <div className="space-y-2">
              <label className="text-neutral-500 text-[10px] os-label">Description</label>
              <input
                type="text"
                className="os-input w-full p-2.5 rounded-sm"
                placeholder="e.g. AWS Web Hosting"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Amount ($)</label>
                <input
                  type="number"
                  className="os-input w-full p-2.5 rounded-sm os-value-mono"
                  value={amount}
                  onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                  min={1}
                />
              </div>
              <div className="space-y-2">
                <label className="text-neutral-500 text-[10px] os-label">Type</label>
                <select
                  className="os-input w-full p-2.5 rounded-sm os-value-mono"
                  value={type}
                  onChange={(e) => setType(e.target.value as "Income" | "Expense" | "Investment")}
                >
                  <option value="Expense">EXPENSE</option>
                  <option value="Income">INCOME</option>
                  <option value="Investment">INVESTMENT</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-neutral-500 text-[10px] os-label">Category</label>
              <select
                className="os-input w-full p-2.5 rounded-sm os-value-mono"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Personal">PERSONAL</option>
                <option value="Business">BUSINESS</option>
                <option value="Investments">INVESTMENTS</option>
                <option value="Savings">SAVINGS</option>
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
              Ledger Entry
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
