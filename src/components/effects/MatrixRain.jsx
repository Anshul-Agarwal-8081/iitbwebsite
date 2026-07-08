import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function MatrixRain({ onClose }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Characters representing Techfest codes
    const alphabet = 'NEXUS//TECHFEST//01011001//IITB//FUTURE//AI';
    const fontArr = alphabet.split('');

    const fontSize = 14;
    const columns = width / fontSize;

    const rainDrops = [];
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = Math.random() * -100; // staggered start
    }

    let animId;

    const draw = () => {
      // Semi-transparent black clear to create trail effect
      ctx.fillStyle = 'rgba(2, 2, 5, 0.05)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#00f3ff'; // Neon Cyan default
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < rainDrops.length; i++) {
        const text = fontArr[Math.floor(Math.random() * fontArr.length)];
        
        // Randomly color some characters purple
        ctx.fillStyle = Math.random() > 0.85 ? '#8b00ff' : '#00f3ff';
        
        const x = i * fontSize;
        const y = rainDrops[i] * fontSize;

        ctx.fillText(text, x, y);

        if (y > height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }
        rainDrops[i]++;
      }
      animId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9998] pointer-events-auto bg-black/40"
    >
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />
      
      {/* HUD Exit Button */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <button
          onClick={onClose}
          className="px-6 py-2 rounded-full border border-red-500/40 bg-black/80 text-red-400 hover:text-white hover:bg-red-500/20 font-mono text-xs tracking-widest cursor-none shadow-[0_0_15px_rgba(239,68,68,0.2)] transition-all uppercase"
        >
          Deactivate Matrix Mode
        </button>
        <span className="font-mono text-[9px] text-white/40 mt-2 tracking-widest">
          EASTER EGG DETECTED // TECHFEST UNLOCKED
        </span>
      </div>
    </motion.div>
  );
}
