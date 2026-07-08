import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useSystem } from '../../contexts/SystemContext';
import CustomCursor from '../effects/CustomCursor';
import MatrixRain from '../effects/MatrixRain';
import NoiseOverlay from '../effects/NoiseOverlay';

export default function GlobalOverlays() {
  const { 
    isAudioMuted, 
    toggleMute, 
    easterEggActive, 
    setEasterEggActive, 
    systemStatus 
  } = useSystem();
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const keyBuffer = useRef('');

  // 1. Mouse coordinate tracker for the AI Assistant Orb
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // 2. Keyboard easter egg listener ("TECHFEST")
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Append characters and keep only the last 8
      keyBuffer.current = (keyBuffer.current + e.key.toLowerCase()).slice(-8);
      
      if (keyBuffer.current.endsWith('techfest')) {
        setEasterEggActive(true);
        keyBuffer.current = ''; // Clear buffer
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setEasterEggActive]);

  return (
    <div className="relative w-full h-full pointer-events-none">
      {/* 3D-like Custom Cursor with spring-trailing circle */}
      {systemStatus !== 'OFFLINE' && <CustomCursor />}

      {/* CRT Scanline & Grain Noise filters */}
      {systemStatus === 'ONLINE' && <NoiseOverlay />}

      {/* Easter Egg Layer (Matrix rain) */}
      <AnimatePresence>
        {easterEggActive && (
          <MatrixRain onClose={() => setEasterEggActive(false)} />
        )}
      </AnimatePresence>

      {/* Floating AI Assistant Orb (Only visible when system is online) */}
      {systemStatus === 'ONLINE' && !easterEggActive && (
        <motion.div
          className="fixed top-0 left-0 w-6 h-6 rounded-full bg-cyan-400 opacity-40 mix-blend-screen blur-[6px] pointer-events-none z-[9999]"
          animate={{
            x: mousePosition.x - 12,
            y: mousePosition.y - 12,
          }}
          transition={{
            type: "spring",
            stiffness: 45,
            damping: 18,
            mass: 0.8
          }}
        />
      )}

      {/* Sound Toggle HUD Indicator */}
      {systemStatus === 'ONLINE' && (
        <div className="absolute bottom-8 right-8 pointer-events-auto z-[9990]">
          <button
            onClick={toggleMute}
            className="flex items-center gap-3 bg-black/60 border border-white/10 hover:border-cyan-400/40 backdrop-blur-md text-white/50 hover:text-white px-5 py-2.5 rounded-full font-mono text-[10px] tracking-widest transition-all hover:scale-105 shadow-[0_0_15px_rgba(0,243,255,0.05)] cursor-none"
          >
            {isAudioMuted ? (
              <>
                <VolumeX size={12} className="text-red-500 animate-pulse" />
                <span>AUDIO: OFF</span>
              </>
            ) : (
              <>
                <Volume2 size={12} className="text-cyan-400 animate-bounce" />
                <span>AUDIO: ON</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
