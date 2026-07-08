import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import HolographicPanel from '../components/ui/HolographicPanel';
import audioSynth from '../utils/audioSynth';
import { Bed, Utensils, HeartPulse, Bus, LifeBuoy, MapPin, ChevronRight, Navigation } from 'lucide-react';

const DISTRICTS = [
  {
    id: 'hostel',
    label: 'Hostel Block',
    icon: Bed,
    color: 'cyan',
    x: 22, y: 35,
    desc: 'IIT Bombay provides on-campus accommodation in designated Techfest hostels (H1, H5, H10). Rooms are allocated after registration.',
    details: ['Double/Triple sharing rooms', 'WiFi access in all blocks', 'Hot water 24x7', 'Bed linen provided', 'Security deposits applicable'],
    contact: '+91 22 2572 2545'
  },
  {
    id: 'food',
    label: 'Food Court',
    icon: Utensils,
    color: 'green',
    x: 55, y: 50,
    desc: 'Multiple dining options across campus — from the Student Activity Center mess to food stalls and cafés operating 24 hours during Techfest.',
    details: ['Student Activity Center (SAC)', 'QT Café (24hr during fest)', 'Shack & Juice Bar', 'External food kiosks at OAT', 'Vegan & Jain meal options'],
    contact: '+91 22 2572 2640'
  },
  {
    id: 'medical',
    label: 'Medical Centre',
    icon: HeartPulse,
    color: 'pink',
    x: 38, y: 65,
    desc: 'The on-campus hospital provides round-the-clock medical assistance. Emergency ambulance services are available during festival days.',
    details: ['24x7 emergency services', 'On-call resident doctors', 'Pharmacy on premises', 'Ambulance response < 5 min', 'Tie-up with Hiranandani Hospital'],
    contact: '+91 22 2576 7777'
  },
  {
    id: 'travel',
    label: 'Travel Hub',
    icon: Bus,
    color: 'purple',
    x: 75, y: 30,
    desc: 'Shuttle services run between Powai, Andheri East station, and IITB Main Gate at 30-minute intervals during festival hours.',
    details: ['Shuttle: IITB ↔ Andheri Metro', 'Runs 7AM – 11PM', 'Frequency: every 30 min', 'Pre-booking via Techfest portal', 'Ola/Uber drops at Main Gate'],
    contact: 'transport@techfest.org'
  },
  {
    id: 'helpdesk',
    label: 'Help Desk',
    icon: LifeBuoy,
    color: 'cyan',
    x: 50, y: 18,
    desc: 'The Techfest Help Desk (SAC Main Hall) is your central operations node for all queries — registration, accommodation, navigation, and lost & found.',
    details: ['Main venue: SAC Ground Floor', '2 satellite desks at gates', 'Operating: 7AM – 12AM', 'Multilingual support team', 'WhatsApp helpline active'],
    contact: '+91 98765 00001'
  },
];

// Interactive dot on the campus blueprint map
function MapDot({ district, isSelected, onClick }) {
  const Icon = district.icon;
  const colorMap = {
    cyan: '#00f3ff',
    green: '#00ffaa',
    pink: '#ff007f',
    purple: '#8b00ff',
  };
  const color = colorMap[district.color];

  return (
    <button
      onClick={onClick}
      className="absolute cursor-none group"
      style={{ left: `${district.x}%`, top: `${district.y}%`, transform: 'translate(-50%, -50%)' }}
    >
      {/* Pulsing ring */}
      <span
        className="absolute inset-0 rounded-full animate-ping opacity-40"
        style={{ background: color }}
      />
      {/* Icon dot */}
      <span
        className={`relative flex items-center justify-center w-9 h-9 rounded-full border-2 transition-all duration-200 ${isSelected ? 'scale-125' : 'group-hover:scale-110'}`}
        style={{ borderColor: color, background: `${color}22`, boxShadow: isSelected ? `0 0 16px ${color}` : 'none' }}
      >
        <Icon size={14} style={{ color }} />
      </span>
      {/* Label tooltip */}
      <span
        className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black/90 border border-white/10 text-white font-mono text-[9px] tracking-widest uppercase px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
      >
        {district.label}
      </span>
    </button>
  );
}

export default function Accommodation() {
  const [selectedDistrict, setSelectedDistrict] = useState(null);

  const handleDotClick = (district) => {
    audioSynth.playClick();
    setSelectedDistrict(district === selectedDistrict ? null : district);
  };

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-20 text-white relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">

        {/* Header */}
        <div className="border-b border-white/10 pb-6">
          <div className="font-mono text-[10px] tracking-[6px] text-cyan-400 uppercase mb-2">CAMPUS COORDINATE MAP</div>
          <h1 className="font-display text-4xl md:text-5xl font-black uppercase tracking-wide">Accommodation & Campus</h1>
          <p className="text-neutral-400 text-sm mt-2 font-light max-w-2xl">
            Navigate the IIT Bombay campus. Click any node on the blueprint to access detailed information about each facility.
          </p>
        </div>

        {/* Interactive Campus Blueprint */}
        <div className="relative w-full rounded-2xl border border-white/10 overflow-hidden bg-[#020510]" style={{ aspectRatio: '16/7' }}>
          {/* Blueprint grid background */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `linear-gradient(rgba(0,243,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,243,255,0.3) 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}
          />
          {/* Secondary finer grid */}
          <div
            className="absolute inset-0 opacity-8"
            style={{
              backgroundImage: `linear-gradient(rgba(139,0,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(139,0,255,0.2) 1px, transparent 1px)`,
              backgroundSize: '10px 10px'
            }}
          />

          {/* Campus structure silhouettes (SVG paths) */}
          <svg className="absolute inset-0 w-full h-full opacity-15" viewBox="0 0 800 350" preserveAspectRatio="xMidYMid slice">
            {/* Main academic buildings */}
            <rect x="80" y="100" width="120" height="80" fill="none" stroke="#00f3ff" strokeWidth="1" />
            <rect x="90" y="110" width="100" height="60" fill="#00f3ff" fillOpacity="0.05" />
            <text x="140" y="150" fill="#00f3ff" fontSize="8" textAnchor="middle" fontFamily="monospace">ACADEMIC CORE</text>

            <rect x="310" y="150" width="140" height="90" fill="none" stroke="#00f3ff" strokeWidth="1" />
            <rect x="320" y="160" width="120" height="70" fill="#00f3ff" fillOpacity="0.05" />
            <text x="380" y="200" fill="#00f3ff" fontSize="8" textAnchor="middle" fontFamily="monospace">SAC BLOCK</text>

            <rect x="560" y="80" width="100" height="70" fill="none" stroke="#8b00ff" strokeWidth="1" />
            <text x="610" y="120" fill="#8b00ff" fontSize="8" textAnchor="middle" fontFamily="monospace">HOSTEL ZONE</text>

            {/* OAT Stage */}
            <ellipse cx="200" cy="280" rx="70" ry="40" fill="none" stroke="#ff007f" strokeWidth="1" />
            <text x="200" y="283" fill="#ff007f" fontSize="7" textAnchor="middle" fontFamily="monospace">OAT STAGE</text>

            {/* Roads */}
            <line x1="0" y1="210" x2="800" y2="210" stroke="#00f3ff" strokeWidth="0.5" strokeDasharray="8 6" />
            <line x1="250" y1="0" x2="250" y2="350" stroke="#00f3ff" strokeWidth="0.5" strokeDasharray="8 6" />
            <line x1="500" y1="0" x2="500" y2="350" stroke="#8b00ff" strokeWidth="0.5" strokeDasharray="8 6" />

            {/* Compass */}
            <text x="750" y="330" fill="#00f3ff" fontSize="10" fontFamily="monospace">N ↑</text>
          </svg>

          {/* Map district dots */}
          {DISTRICTS.map(district => (
            <MapDot
              key={district.id}
              district={district}
              isSelected={selectedDistrict?.id === district.id}
              onClick={() => handleDotClick(district)}
            />
          ))}

          {/* Watermark label */}
          <div className="absolute bottom-3 right-4 font-mono text-[8px] text-white/20 tracking-widest">
            IIT BOMBAY NEXUS // COORDINATE SYSTEM v3.2
          </div>
        </div>

        {/* District Info Cards */}
        {selectedDistrict && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <GlassCard glowColor={selectedDistrict.color} className="p-6">
              <div className="flex items-start gap-5">
                <div className={`p-3 rounded-xl border ${
                  selectedDistrict.color === 'cyan' ? 'border-cyan-500/30 bg-cyan-500/10' :
                  selectedDistrict.color === 'green' ? 'border-emerald-500/30 bg-emerald-500/10' :
                  selectedDistrict.color === 'pink' ? 'border-pink-500/30 bg-pink-500/10' :
                  'border-purple-500/30 bg-purple-500/10'
                } shrink-0`}>
                  {React.createElement(selectedDistrict.icon, {
                    size: 22,
                    className: selectedDistrict.color === 'cyan' ? 'text-cyan-400' :
                               selectedDistrict.color === 'green' ? 'text-emerald-400' :
                               selectedDistrict.color === 'pink' ? 'text-pink-400' : 'text-purple-400'
                  })}
                </div>
                <div className="flex-1">
                  <h2 className="font-display text-lg font-bold uppercase tracking-wide text-white mb-1">{selectedDistrict.label}</h2>
                  <p className="text-sm text-neutral-400 leading-relaxed font-light mb-4">{selectedDistrict.desc}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                    {selectedDistrict.details.map((d, i) => (
                      <div key={i} className="flex items-center gap-2 font-mono text-[10px] text-neutral-400">
                        <ChevronRight size={10} className="text-cyan-400 shrink-0" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 font-mono text-[10px] text-cyan-400">
                    <Navigation size={12} />
                    <span>CONTACT: {selectedDistrict.contact}</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* District Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {DISTRICTS.map(district => {
            const Icon = district.icon;
            return (
              <button
                key={district.id}
                onClick={() => handleDotClick(district)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border font-mono text-[9px] tracking-widest uppercase cursor-none transition-all ${
                  selectedDistrict?.id === district.id
                    ? 'border-cyan-400/30 bg-cyan-400/5 text-cyan-400'
                    : 'border-white/5 bg-neutral-900/20 text-neutral-500 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={18} />
                <span>{district.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}
