"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

// --- TYPES ---
interface LineChartProps {
  data: { label: string; value: number }[];
  height?: number;
  strokeColor?: string;
  fillColor?: string;
}

interface BarChartProps {
  data: { label: string; value: number; limit?: number }[];
  height?: number;
  barColor?: string;
}

interface CircleGaugeProps {
  value: number;
  max: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  showPercent?: boolean;
}

// --- LINE CHART (Minimal SVG Polyline/Path with draw-in animation) ---
export const MinimalLineChart: React.FC<LineChartProps> = ({
  data,
  height = 120,
  strokeColor = "#ffffff",
  fillColor = "rgba(255, 255, 255, 0.03)",
}) => {
  if (!data || data.length === 0) return <div className="text-neutral-600 text-xs os-value-mono py-4 text-center">NO METRIC DATA</div>;

  const padding = 10;
  const values = data.map((d) => d.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const range = maxVal - minVal || 1;

  // Render variables
  const width = 500;
  const graphWidth = width - padding * 2;
  const graphHeight = height - padding * 2;

  const points = data.map((d, index) => {
    const x = padding + (index / (data.length - 1 || 1)) * graphWidth;
    const y = padding + graphHeight - ((d.value - minVal) / range) * graphHeight;
    return { x, y, label: d.label, value: d.value };
  });

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const fillD = points.length > 0 
    ? `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z` 
    : "";

  return (
    <div className="w-full flex flex-col justify-end">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible">
        {/* Fill under line */}
        {fillD && (
          <motion.path
            d={fillD}
            fill={fillColor}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        )}
        
        {/* Grid lines (horizontal) */}
        <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#171717" strokeWidth={0.5} strokeDasharray="2 2" />
        <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="#171717" strokeWidth={0.5} strokeDasharray="2 2" />
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#171717" strokeWidth={0.5} strokeDasharray="2 2" />

        {/* Main Line with draw-in animation */}
        <motion.path
          d={pathD}
          fill="none"
          stroke={strokeColor}
          strokeWidth={1.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Highlight points */}
        {points.map((p, i) => (
          <motion.g key={i} className="cursor-pointer">
            <motion.circle
              cx={p.x}
              cy={p.y}
              r={2}
              fill="#000000"
              stroke={strokeColor}
              strokeWidth={1}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 + i * 0.1, type: "spring", stiffness: 300 }}
            />
            <circle cx={p.x} cy={p.y} r={5} fill={strokeColor} className="opacity-0 hover:opacity-25 transition-opacity" />
            <title>{`${p.label}: ${p.value}`}</title>
          </motion.g>
        ))}
      </svg>
      <div className="flex justify-between mt-3 text-[9px] os-label px-1">
        <span>{data[0]?.label}</span>
        <span>{data[data.length - 1]?.label}</span>
      </div>
    </div>
  );
};

// --- BAR CHART (Minimal SVG Bars with grow-in animation) ---
export const MinimalBarChart: React.FC<BarChartProps> = ({
  data,
  height = 100,
  barColor = "#ffffff",
}) => {
  if (!data || data.length === 0) return <div className="text-neutral-600 text-xs os-value-mono py-4 text-center">NO DATA REGISTRATION</div>;

  const maxVal = Math.max(...data.map((d) => Math.max(d.value, d.limit || 0)));
  const range = maxVal || 1;

  const width = 400;
  const barSpacing = 16;
  const totalSpacings = barSpacing * (data.length - 1 || 1);
  const totalBarWidth = width - totalSpacings;
  const barWidth = totalBarWidth / data.length;

  return (
    <div className="w-full flex flex-col justify-end">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible">
        {/* Grid lines */}
        <line x1={0} y1={height} x2={width} y2={height} stroke="#171717" strokeWidth={0.5} />
        <line x1={0} y1={height / 2} x2={width} y2={height / 2} stroke="#171717" strokeWidth={0.5} strokeDasharray="2 2" />

        {data.map((d, i) => {
          const x = i * (barWidth + barSpacing);
          const barHeight = (d.value / range) * (height - 10);
          const y = height - barHeight;

          // Limit line (for Cap indicator, e.g. dopamine limit)
          let limitY = -1;
          if (d.limit && d.limit > 0) {
            limitY = height - (d.limit / range) * (height - 10);
          }

          const isExceeded = d.limit ? d.value > d.limit : false;

          return (
            <g key={i}>
              {/* Bar background (track) */}
              <rect x={x} y={0} width={barWidth} height={height} fill="rgba(255,255,255,0.01)" />
              {/* Active Bar with grow animation */}
              <motion.rect
                x={x}
                y={height}
                width={barWidth}
                fill={isExceeded ? "#404040" : barColor}
                opacity={isExceeded ? 0.4 : 1}
                rx={1}
                initial={{ height: 0, y: height }}
                animate={{ height: Math.max(1, barHeight), y }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              />
              {/* Limit Marker */}
              {limitY > 0 && (
                <motion.line
                  x1={x - 2}
                  y1={limitY}
                  x2={x + barWidth + 2}
                  y2={limitY}
                  stroke="#737373"
                  strokeWidth={0.8}
                  strokeDasharray="2 1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                />
              )}
            </g>
          );
        })}
      </svg>
      <div className="grid grid-flow-col auto-cols-fr gap-4 mt-3 text-[9px] text-center os-label">
        {data.map((d, i) => (
          <span key={i} className="truncate max-w-[50px]">{d.label}</span>
        ))}
      </div>
    </div>
  );
};

// --- CIRCULAR PROGRESS GAUGE (Animated SVG Arc) ---
export const CircleGauge: React.FC<CircleGaugeProps> = ({
  value,
  max,
  size = 90,
  strokeWidth = 2.5,
  label,
  showPercent = true,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const targetOffset = circumference - (pct / 100) * circumference;

  // Animated counter
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1200;
    const startTime = Date.now();
    const startValue = displayValue;
    const endValue = Math.round(pct);

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + (endValue - startValue) * eased);
      setDisplayValue(current);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pct]);

  return (
    <div className="flex flex-col items-center justify-center p-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90 w-full h-full">
          {/* Track Circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#0d0d0d"
            strokeWidth={strokeWidth}
          />
          {/* Progress Circle with animated stroke */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#ffffff"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: targetOffset }}
            transition={{ duration: 1.2, ease: [0, 0.55, 0.45, 1], delay: 0.2 }}
          />
        </svg>
        {/* Value readout center */}
        {showPercent && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-sm font-light os-value-mono leading-none stat-value">{displayValue}</span>
            <span className="text-[7px] os-label text-neutral-500 scale-90 leading-none mt-0.5">%</span>
          </div>
        )}
      </div>
      {label && (
        <span className="text-[9px] os-label text-neutral-400 mt-3 tracking-widest text-center">{label}</span>
      )}
    </div>
  );
};
