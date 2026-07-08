import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import audioSynth from '../../utils/audioSynth';

export default function HolographicPanel({
  isOpen,
  onClose,
  title,
  children,
  side = 'right', // left, right, center
  width = 'max-w-md',
  glowColor = 'cyan' // cyan, purple, pink
}) {
  const glowShadows = {
    cyan: 'shadow-[0_0_30px_rgba(0,243,255,0.15)] border-cyan-500/30',
    purple: 'shadow-[0_0_30px_rgba(139,0,255,0.15)] border-purple-500/30',
    pink: 'shadow-[0_0_30px_rgba(255,0,127,0.15)] border-pink-500/30',
  };

  const textGlows = {
    cyan: 'text-cyan-400 drop-shadow-[0_0_8px_rgba(0,243,255,0.5)]',
    purple: 'text-purple-400 drop-shadow-[0_0_8px_rgba(139,0,255,0.5)]',
    pink: 'text-pink-400 drop-shadow-[0_0_8px_rgba(255,0,127,0.5)]',
  };

  const slideVariants = {
    left: {
      hidden: { x: '-100%', opacity: 0 },
      visible: { x: 0, opacity: 1 },
      exit: { x: '-100%', opacity: 0 },
    },
    right: {
      hidden: { x: '100%', opacity: 0 },
      visible: { x: 0, opacity: 1 },
      exit: { x: '100%', opacity: 0 },
    },
    center: {
      hidden: { scale: 0.9, opacity: 0, y: 20 },
      visible: { scale: 1, opacity: 1, y: 0 },
      exit: { scale: 0.9, opacity: 0, y: 20 },
    },
  };

  const handleClose = () => {
    audioSynth.playClick();
    if (onClose) onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto"
          />

          {/* Panel structure */}
          <motion.div
            variants={slideVariants[side]}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={`absolute pointer-events-auto flex flex-col h-[90vh] md:h-[80vh] w-[92vw] ${width} rounded-2xl border bg-black/75 backdrop-blur-2xl p-6 overflow-hidden ${glowShadows[glowColor]} ${
              side === 'left' ? 'left-6' : side === 'right' ? 'right-6' : ''
            }`}
          >
            {/* Holographic scanning overlay line */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20" />
            <motion.div
              animate={{ y: ['0%', '100%', '0%'] }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
              className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent pointer-events-none"
            />

            {/* Panel Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4 z-10">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <h2 className={`font-display text-xl uppercase tracking-widest ${textGlows[glowColor]}`}>
                  {title}
                </h2>
              </div>
              <button
                onClick={handleClose}
                className="p-1 rounded-md border border-white/10 text-white/50 hover:text-white hover:bg-white/5 transition-colors cursor-none"
              >
                <X size={18} />
              </button>
            </div>

            {/* Panel Content (Scrollable) */}
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar z-10 text-neutral-300">
              {children}
            </div>

            {/* Diagnostic system footer readout */}
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-white/30 z-10">
              <div>SYS_STATUS: ACTIVE</div>
              <div>LOC: IITB_NEXUS_CORE</div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
