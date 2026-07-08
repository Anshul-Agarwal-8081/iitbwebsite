import React, { useRef, useState } from 'react';

export default function GlassCard({ 
  children, 
  className = '', 
  glowColor = 'cyan', // cyan, purple, magenta, green
  hoverSpotlight = true,
  onClick
}) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current || !hoverSpotlight) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
  };

  const glowStyles = {
    cyan: 'rgba(0, 243, 255, 0.15)',
    purple: 'rgba(139, 0, 255, 0.15)',
    magenta: 'rgba(255, 0, 127, 0.15)',
    green: 'rgba(0, 255, 170, 0.15)',
  };

  const borderGlows = {
    cyan: 'hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(0,243,255,0.15)]',
    purple: 'hover:border-purple-500/40 hover:shadow-[0_0_20px_rgba(139,0,255,0.15)]',
    magenta: 'hover:border-pink-500/40 hover:shadow-[0_0_20px_rgba(255,0,127,0.15)]',
    green: 'hover:border-emerald-500/40 hover:shadow-[0_0_20px_rgba(0,255,170,0.15)]',
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className={`relative overflow-hidden rounded-2xl border border-white/5 bg-neutral-900/40 p-6 backdrop-blur-xl transition-all duration-500 cursor-none ${borderGlows[glowColor]} ${className}`}
    >
      {/* Interactive Hover Spotlight */}
      {hoverSpotlight && isHovered && (
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, ${glowStyles[glowColor] || glowStyles.cyan}, transparent 80%)`,
          }}
        />
      )}

      {/* Cyber Grid Corner Accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/20 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 pointer-events-none" />

      {/* Card Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
