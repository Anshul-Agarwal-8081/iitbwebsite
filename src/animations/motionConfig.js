/**
 * NEXUS Animation Config
 * Central library of motion variants for Framer Motion.
 * Import these in any page to maintain animation consistency.
 */

// ── Fade & Slide variants ────────────────────────────────────────────────────
export const fadeInUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

export const slideInLeft = {
  hidden:  { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export const slideInRight = {
  hidden:  { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export const scaleUp = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

// ── Container stagger ────────────────────────────────────────────────────────
export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden:  {},
  visible: { transition: { staggerChildren, delayChildren } },
});

// ── Page transition ──────────────────────────────────────────────────────────
export const pageTransition = {
  initial:  { opacity: 0, y: 10 },
  animate:  { opacity: 1, y: 0 },
  exit:     { opacity: 0, y: -10 },
  transition: { duration: 0.35, ease: 'easeInOut' },
};

// ── Hover card lift ──────────────────────────────────────────────────────────
export const cardHover = {
  rest:  { y: 0,   boxShadow: '0 0 0px rgba(0,243,255,0)' },
  hover: { y: -4,  boxShadow: '0 0 30px rgba(0,243,255,0.15)', transition: { duration: 0.2 } },
};

// ── Glow pulse ───────────────────────────────────────────────────────────────
export const glowPulse = (color = '#00f3ff') => ({
  animate: {
    boxShadow: [
      `0 0 10px ${color}33`,
      `0 0 30px ${color}66`,
      `0 0 10px ${color}33`,
    ],
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
  },
});

// ── Typewriter cursor blink ──────────────────────────────────────────────────
export const cursorBlink = {
  animate: {
    opacity: [1, 0, 1],
    transition: { duration: 0.8, repeat: Infinity },
  },
};
