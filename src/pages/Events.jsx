import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import HolographicPanel from '../components/ui/HolographicPanel';
import MagneticButton from '../components/ui/MagneticButton';
import audioSynth from '../utils/audioSynth';
import { Search, Filter, Trophy, Calendar, Users, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Events() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);

  const categories = ['ALL', 'AI', 'ROBOTICS', 'SPACE', 'CYBER', 'IOT', 'DRONE', 'STARTUP'];

  const eventsData = [
    {
      id: 'robowars',
      title: 'Robowars: Titan Clash',
      category: 'ROBOTICS',
      shortDesc: 'The ultimate mechanical arena where localized armor plates collide in high-yield battle.',
      prizes: 'INR 4,50,000',
      date: 'Dec 18-20, 2026',
      teamSize: '3-5 Pilots',
      rules: 'Bot weight must be strictly under 15kg. No active wireless signal jammers allowed. Weapon speeds limited to 8000 RPM max.',
      coordinators: 'Ishaan Mehta (+91 98765 43210), Rhea Sen (+91 99887 76655)',
      glow: 'purple'
    },
    {
      id: 'cortex',
      title: 'Cortex Swarm AI',
      category: 'AI',
      shortDesc: 'Develop decentralized swarm algorithms to solve neural network synchronization problems.',
      prizes: 'INR 2,00,000',
      date: 'Dec 19, 2026',
      teamSize: '1-3 Synapses',
      rules: 'Models must compile on local core containers under 8GB VRAM. Maximum run time limit is 120 seconds per generation test.',
      coordinators: 'Dr. Aarav Patel (+91 88776 65544)',
      glow: 'cyan'
    },
    {
      id: 'ctf',
      title: 'CTF: Kernel Breach',
      category: 'CYBER',
      shortDesc: 'High-speed capture-the-flag sandbox involving network decryptions and cyber systems hacking.',
      prizes: 'INR 1,50,000',
      date: 'Dec 18, 2026',
      teamSize: 'Solo / Duo',
      rules: 'Standard jeopardy style format. No physical tampering of target servers. Denial of service attacks result in instant purge.',
      coordinators: 'Siddharth Roy (+91 77665 54433)',
      glow: 'pink'
    },
    {
      id: 'aerodrone',
      title: 'Vector Race: Drone Swarm',
      category: 'DRONE',
      shortDesc: 'Navigate custom quadcopters through an interactive volumetric obstacle course.',
      prizes: 'INR 2,50,000',
      date: 'Dec 20, 2026',
      teamSize: '2 Pilots',
      rules: 'Quads must run on standard 4S lipo batteries. Frame size limit is 250mm. Electronic speed controllers must be pre-inspected.',
      coordinators: 'Tanya Goel (+91 96655 44332)',
      glow: 'green'
    },
    {
      id: 'iotgrid',
      title: 'Smart Grid IoT Challenge',
      category: 'IOT',
      shortDesc: 'Construct real-time mesh node matrices to manage energy distribution simulated grids.',
      prizes: 'INR 1,20,000',
      date: 'Dec 19, 2026',
      teamSize: '3 Nodes',
      rules: 'Must use ESP32 or equivalent microcontrollers. Prototype boards must reside on non-conductive panels.',
      coordinators: 'Kabir Dev (+91 85544 33221)',
      glow: 'cyan'
    },
    {
      id: 'cosmos',
      title: 'Cosmos Space Settlement',
      category: 'SPACE',
      shortDesc: 'Propose orbital blueprints for localized colonies housing scientific research modules.',
      prizes: 'INR 3,00,000',
      date: 'Dec 19-20, 2026',
      teamSize: '3-6 Architects',
      rules: 'Blueprints must supply CAD models and environmental life-support computations. Power arrays must rely on solar-thermal panels.',
      coordinators: 'Ananya Rao (+91 94433 22110)',
      glow: 'purple'
    }
  ];

  const filteredEvents = eventsData.filter(event => {
    const matchesCat = selectedCategory === 'ALL' || event.category === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          event.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleCardClick = (event) => {
    audioSynth.playClick();
    setSelectedEvent(event);
  };

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-20 text-white relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        
        {/* Title */}
        <div className="text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="font-mono text-[10px] tracking-[6px] text-cyan-400 uppercase mb-2">OPERATIONAL DISTRICTS</div>
            <h1 className="font-display text-4xl md:text-5xl font-black uppercase tracking-wide">
              Holo Events
            </h1>
          </div>
          
          {/* Search bar */}
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={16} />
            <input
              type="text"
              placeholder="SEARCH PROTOCOLS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900/60 border border-white/10 focus:border-cyan-400/40 rounded-full py-2 pl-10 pr-4 text-xs font-mono tracking-widest uppercase outline-none transition-colors text-white placeholder-white/30 cursor-none"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                audioSynth.playClick();
                setSelectedCategory(cat);
              }}
              className={`px-4 py-2 font-mono text-[9px] tracking-widest rounded-full uppercase border cursor-none transition-all ${
                selectedCategory === cat
                  ? 'border-cyan-400/30 text-cyan-400 bg-cyan-400/5 shadow-[0_0_12px_rgba(0,243,255,0.1)]'
                  : 'border-white/5 text-neutral-500 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <GlassCard
                  glowColor={event.glow}
                  hoverSpotlight={true}
                  onClick={() => handleCardClick(event)}
                  className="flex flex-col h-full justify-between cursor-none hover:scale-[1.02] active:scale-[0.98]"
                >
                  <div>
                    <span className="font-mono text-[9px] text-white/30 block mb-2">{event.category}</span>
                    <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-3">
                      {event.title}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-light mb-6">
                      {event.shortDesc}
                    </p>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 border-t border-white/5 font-mono text-[10px]">
                    <span className="text-cyan-400">{event.prizes}</span>
                    <span className="text-white/40 hover:text-white flex items-center gap-1">
                      DIAGNOSE <ArrowRight size={10} />
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Detailed Event HolographicPanel */}
        <HolographicPanel
          isOpen={!!selectedEvent}
          onClose={() => setSelectedEvent(null)}
          title={selectedEvent?.title}
          glowColor={selectedEvent?.glow}
        >
          {selectedEvent && (
            <div className="flex flex-col gap-6 font-mono text-xs">
              
              {/* Prize, Date, Team badges */}
              <div className="grid grid-cols-3 gap-4 border-b border-white/5 pb-4">
                <div className="bg-white/5 p-3 rounded-lg border border-white/5 text-center">
                  <Trophy size={14} className="text-amber-400 mx-auto mb-1.5" />
                  <span className="text-[9px] text-white/40 block">PRIZES</span>
                  <span className="text-[11px] font-bold text-white">{selectedEvent.prizes}</span>
                </div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5 text-center">
                  <Calendar size={14} className="text-cyan-400 mx-auto mb-1.5" />
                  <span className="text-[9px] text-white/40 block">TIMELINE</span>
                  <span className="text-[11px] font-bold text-white">{selectedEvent.date}</span>
                </div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/5 text-center">
                  <Users size={14} className="text-purple-400 mx-auto mb-1.5" />
                  <span className="text-[9px] text-white/40 block">REG_UNIT</span>
                  <span className="text-[11px] font-bold text-white">{selectedEvent.teamSize}</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <span className="text-[9px] text-white/30 block mb-1">MISSION DESCRIPTION</span>
                <p className="text-neutral-300 leading-relaxed font-light font-sans text-sm">
                  {selectedEvent.shortDesc}
                </p>
              </div>

              {/* Rules */}
              <div>
                <span className="text-[9px] text-white/30 block mb-1">REGULATORY PROTOCOLS</span>
                <p className="text-neutral-400 leading-relaxed font-light text-[11px]">
                  {selectedEvent.rules}
                </p>
              </div>

              {/* Coordinators */}
              <div>
                <span className="text-[9px] text-white/30 block mb-1">SECTOR CONTACTS</span>
                <p className="text-cyan-400 font-bold text-[10px]">
                  {selectedEvent.coordinators}
                </p>
              </div>

              {/* CTA Sync */}
              <div className="mt-4">
                <MagneticButton className="w-full">
                  <button 
                    onClick={() => {
                      audioSynth.playClick();
                      alert(`SYNCHRONIZING PORTAL FOR: ${selectedEvent.title}. Registration verified.`);
                      setSelectedEvent(null);
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 to-purple-500 text-black py-3 rounded-xl font-bold text-xs tracking-widest uppercase cursor-none shadow-[0_0_20px_rgba(0,243,255,0.25)] hover:brightness-110"
                  >
                    <ShieldCheck size={14} />
                    <span>INITIALIZE SYNC PROTOCOL</span>
                  </button>
                </MagneticButton>
              </div>
            </div>
          )}
        </HolographicPanel>

      </div>
    </div>
  );
}
