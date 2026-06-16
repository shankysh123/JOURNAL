import { type Variants } from "framer-motion";

// ============================================================
// ASCENSION OS — Premium Framer Motion Animation Library
// ============================================================

// Easing presets
export const easings = {
  spring: [0.16, 1, 0.3, 1] as [number, number, number, number],
  smooth: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
  elastic: [0.68, -0.55, 0.27, 1.55] as [number, number, number, number],
  decelerate: [0, 0.55, 0.45, 1] as [number, number, number, number],
};

// --- Page / Panel Transitions ---
export const panelVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: easings.spring,
      staggerChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    filter: "blur(4px)",
    transition: { duration: 0.35, ease: easings.smooth },
  },
};

// --- Staggered Children ---
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: easings.spring,
    },
  },
};

// --- Card Animations ---
export const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: easings.spring,
    },
  },
};

export const cardHover = {
  scale: 1.02,
  y: -4,
  transition: {
    duration: 0.3,
    ease: easings.spring,
  },
};

export const cardTap = {
  scale: 0.98,
  transition: { duration: 0.15 },
};

// --- Button Animations ---
export const buttonVariants: Variants = {
  idle: {
    scale: 1,
    boxShadow: "0 0 0 0 rgba(255, 255, 255, 0)",
  },
  hover: {
    scale: 1.05,
    y: -2,
    boxShadow: "0 8px 30px -6px rgba(255, 255, 255, 0.1)",
    transition: {
      duration: 0.3,
      ease: easings.spring,
    },
  },
  tap: {
    scale: 0.95,
    y: 0,
    transition: { duration: 0.1 },
  },
};

export const navButtonVariants: Variants = {
  idle: { scale: 1, rotate: 0 },
  hover: {
    scale: 1.15,
    rotate: 3,
    transition: {
      duration: 0.3,
      ease: easings.elastic,
    },
  },
  tap: {
    scale: 0.9,
    rotate: -3,
    transition: { duration: 0.1 },
  },
};

// --- Floating / Pulsing Animations ---
export const floatingAnimation = {
  y: [0, -6, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

export const pulseGlow = {
  boxShadow: [
    "0 0 0 0 rgba(255, 255, 255, 0)",
    "0 0 20px 4px rgba(255, 255, 255, 0.1)",
    "0 0 0 0 rgba(255, 255, 255, 0)",
  ],
  transition: {
    duration: 2,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

// --- Slide In Variants ---
export const slideInLeft: Variants = {
  hidden: { x: -60, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: easings.spring },
  },
};

export const slideInRight: Variants = {
  hidden: { x: 60, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: easings.spring },
  },
};

export const slideInUp: Variants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: easings.spring },
  },
};

// --- Drawer / Overlay ---
export const drawerVariants: Variants = {
  hidden: {
    x: "100%",
    opacity: 0,
    backdropFilter: "blur(0px)",
  },
  visible: {
    x: 0,
    opacity: 1,
    backdropFilter: "blur(12px)",
    transition: {
      duration: 0.5,
      ease: easings.spring,
    },
  },
  exit: {
    x: "100%",
    opacity: 0,
    transition: { duration: 0.35, ease: easings.smooth },
  },
};

// --- Toast / Alert Animations ---
export const toastVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
    x: 20,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 25,
    },
  },
  exit: {
    opacity: 0,
    x: 100,
    scale: 0.8,
    transition: { duration: 0.3, ease: easings.smooth },
  },
};

// --- Number Counter Animation ---
export const counterSpring = {
  type: "spring" as const,
  stiffness: 100,
  damping: 15,
};

// --- Gauge / Progress Animations ---
export const gaugeVariants: Variants = {
  hidden: { strokeDashoffset: 999, opacity: 0 },
  visible: {
    strokeDashoffset: 0,
    opacity: 1,
    transition: {
      duration: 1.2,
      ease: easings.decelerate,
    },
  },
};

// --- Shimmer / Skeleton Effect ---
export const shimmerVariants: Variants = {
  initial: { backgroundPosition: "-200% 0" },
  animate: {
    backgroundPosition: "200% 0",
    transition: {
      repeat: Infinity,
      duration: 1.5,
      ease: "linear",
    },
  },
};

// --- Scale In Animation ---
export const scaleIn: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 20,
    },
  },
};

// --- Active Nav Indicator ---
export const activeIndicator = {
  layoutId: "activeNav",
  transition: {
    type: "spring" as const,
    stiffness: 350,
    damping: 30,
  },
};

// --- Reset Button Animation ---
export const dangerButtonVariants: Variants = {
  idle: {
    scale: 1,
    borderColor: "rgba(38, 38, 38, 1)",
    backgroundColor: "rgba(5, 5, 5, 1)",
  },
  hover: {
    scale: 1.02,
    borderColor: "rgba(239, 68, 68, 0.5)",
    backgroundColor: "rgba(239, 68, 68, 0.08)",
    boxShadow: "0 0 30px -5px rgba(239, 68, 68, 0.2)",
    transition: { duration: 0.3, ease: easings.spring },
  },
  tap: {
    scale: 0.97,
    transition: { duration: 0.1 },
  },
};

// --- Glow Ring Effect ---
export const glowRing = {
  boxShadow: [
    "0 0 0 0 rgba(255, 255, 255, 0)",
    "0 0 0 4px rgba(255, 255, 255, 0.05)",
    "0 0 0 0 rgba(255, 255, 255, 0)",
  ],
  transition: {
    duration: 2.5,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

// --- Morphing Background Gradient ---
export const morphGradient = {
  background: [
    "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.02) 0%, transparent 50%)",
    "radial-gradient(circle at 80% 50%, rgba(255,255,255,0.02) 0%, transparent 50%)",
    "radial-gradient(circle at 50% 20%, rgba(255,255,255,0.02) 0%, transparent 50%)",
    "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.02) 0%, transparent 50%)",
  ],
  transition: {
    duration: 8,
    repeat: Infinity,
    ease: "linear" as const,
  },
};
