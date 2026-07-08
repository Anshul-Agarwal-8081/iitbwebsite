import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import audioSynth from '../utils/audioSynth';

// Gallery items — vivid descriptions representing Techfest moments
const GALLERY_ITEMS = [
  { id: 1, label: 'Robowars Arena — 2025', category: 'COMPETITION', color: '#8b00ff', accent: '#ff007f' },
  { id: 2, label: 'AI Cortex Showcase', category: 'EXHIBITION', color: '#00f3ff', accent: '#8b00ff' },
  { id: 3, label: 'Drone Racing Finals', category: 'COMPETITION', color: '#00ffaa', accent: '#00f3ff' },
  { id: 4, label: 'Opening Ceremony OAT', category: 'CEREMONY', color: '#ffaa00', accent: '#ff007f' },
  { id: 5, label: 'Quantum Computing Lab', category: 'WORKSHOP', color: '#bd00ff', accent: '#00f3ff' },
  { id: 6, label: 'Space District Model', category: 'EXHIBITION', color: '#00f3ff', accent: '#ffaa00' },
  { id: 7, label: 'CTF War Room', category: 'COMPETITION', color: '#ff007f', accent: '#8b00ff' },
  { id: 8, label: 'Neural Mesh Network Demo', category: 'EXHIBITION', color: '#00f3ff', accent: '#00ffaa' },
  { id: 9, label: 'Main Stage Keynote', category: 'KEYNOTE', color: '#8b00ff', accent: '#00f3ff' },
  { id: 10, label: 'IoT Mesh Prototype', category: 'WORKSHOP', color: '#00ffaa', accent: '#ffaa00' },
  { id: 11, label: 'Aerodesign Finals', category: 'COMPETITION', color: '#ff5500', accent: '#ffaa00' },
  { id: 12, label: 'NEXUS Command Center', category: 'EXHIBITION', color: '#00f3ff', accent: '#bd00ff' },
];

function GalleryCard({ item, index, onSelect }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    cardRef.current.style.transform = `perspective(600px) rotateX(${-(y / rect.height) * 12}deg) rotateY(${(x / rect.width) * 12}deg) scale(1.04)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)';
    }
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => { audioSynth.playClick(); onSelect(item); }}
      className="relative overflow-hidden rounded-2xl border border-white/5 aspect-[4/3] cursor-none group transition-transform duration-200 ease-out"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Procedural art background */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 40% 40%, ${item.color}22 0%, transparent 60%),
                       radial-gradient(ellipse at 80% 80%, ${item.accent}18 0%, transparent 50%),
                       linear-gradient(135deg, #0a0a15 0%, #050510 100%)`
        }}
      />

      {/* Cyber grid overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(${item.color}30 1px, transparent 1px), linear-gradient(90deg, ${item.color}30 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }}
      />

      {/* Decorative geometry */}
      <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice">
        <circle cx="150" cy="40" r="60" fill="none" stroke={item.color} strokeWidth="0.5" />
        <circle cx="150" cy="40" r="40" fill="none" stroke={item.accent} strokeWidth="0.3" strokeDasharray="4 6" />
        <line x1="0" y1="100" x2="200" y2="30" stroke={item.color} strokeWidth="0.3" />
        <polygon points="20,130 60,80 100,130" fill="none" stroke={item.accent} strokeWidth="0.5" />
      </svg>

      {/* Item number */}
      <div className="absolute top-3 left-3 font-mono text-[9px] text-white/20">
        {String(item.id).padStart(2, '0')} / {GALLERY_ITEMS.length}
      </div>

      {/* Category badge */}
      <div className="absolute top-3 right-3 font-mono text-[8px] border border-white/10 bg-black/40 px-2 py-0.5 rounded tracking-widest text-white/40 uppercase">
        {item.category}
      </div>

      {/* Hover expand overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2 p-4 text-center">
        <span className="font-display text-sm font-bold uppercase tracking-wide text-white">{item.label}</span>
        <span className="font-mono text-[9px] tracking-widest uppercase" style={{ color: item.color }}>VIEW CAPTURE</span>
      </div>

      {/* Bottom label */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent group-hover:opacity-0 transition-opacity">
        <p className="font-display text-xs uppercase tracking-wide text-white/80 truncate">{item.label}</p>
      </div>
    </motion.div>
  );
}

// Lightbox component
function Lightbox({ item, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-xl p-8 cursor-none"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        className="relative max-w-3xl w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10"
        onClick={e => e.stopPropagation()}
      >
        {/* Full-size artwork */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 35% 35%, ${item.color}35 0%, transparent 60%),
                         radial-gradient(ellipse at 75% 75%, ${item.accent}28 0%, transparent 55%),
                         linear-gradient(135deg, #0a0a15 0%, #050510 100%)`
          }}
        />
        <div className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `linear-gradient(${item.color}40 1px, transparent 1px), linear-gradient(90deg, ${item.color}40 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 to-transparent">
          <span className="font-mono text-[9px] tracking-widest uppercase mb-1 block" style={{ color: item.color }}>
            {item.category}
          </span>
          <h2 className="font-display text-2xl font-black uppercase tracking-wide text-white">{item.label}</h2>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 font-mono text-[10px] border border-white/10 bg-black/60 text-white/60 hover:text-white px-3 py-1 rounded cursor-none"
        >
          ESC / CLOSE
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-12 text-white relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">

        {/* Header */}
        <div className="border-b border-white/10 pb-6 text-center md:text-left">
          <div className="font-mono text-[10px] tracking-[6px] text-cyan-400 uppercase mb-2">MEMORY ARCHIVE</div>
          <h1 className="font-display text-4xl md:text-5xl font-black uppercase tracking-wide">Gallery</h1>
          <p className="text-neutral-400 text-sm mt-2 font-light">
            Captured moments from previous Techfest editions. Click any capture to expand.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={idx}
              onSelect={setLightboxItem}
            />
          ))}
        </div>

      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
      )}
    </div>
  );
}
