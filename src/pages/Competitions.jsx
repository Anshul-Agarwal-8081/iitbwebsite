import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import HolographicPanel from '../components/ui/HolographicPanel';
import MagneticButton from '../components/ui/MagneticButton';
import audioSynth from '../utils/audioSynth';
import { Target, Trophy, Clock, FileText, ArrowRight } from 'lucide-react';

export default function Competitions() {
  const [selectedArena, setSelectedArena] = useState(null);
  const [timeLeft, setTimeLeft] = useState({ days: 160, hours: 14, mins: 32, secs: 10 });

  // Countdown timer loop simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: prev.mins - 1, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, mins: 59, secs: 59 };
        clearInterval(timer);
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const arenas = [
    {
      id: 'robowars',
      title: 'Robowars: Titan Clash',
      prize: 'INR 4,50,000',
      difficulty: 'HARD',
      desc: 'The ultimate battleground where custom-built robotic gladiators collide with high-yield weapons.',
      rules: 'Robots must strictly undergo mechanical safety clearances. Wireless links must operate inside secure localized spectra.',
      glow: 'purple'
    },
    {
      id: 'mesh_hack',
      title: 'Decentralized Hackathon',
      prize: 'INR 3,00,000',
      difficulty: 'MEDIUM',
      desc: '48-hour sprint building decentralized applications using smart blockchain clusters and machine engines.',
      rules: 'All code bases must begin on the hack day itself. Submissions require github logs audits and functional testing.',
      glow: 'cyan'
    },
    {
      id: 'ctf',
      title: 'Kernel Capture: CTF',
      prize: 'INR 1,50,000',
      difficulty: 'HARD',
      desc: 'Penetration sandbox checking speed decryptions, memory forensics, and web injection defense vectors.',
      rules: 'Attacks targeting organizers networks or testing boxes lead to immediate logs dump bans.',
      glow: 'pink'
    },
    {
      id: 'aerodesign',
      title: 'Aerodesign Challenge',
      prize: 'INR 2,00,000',
      difficulty: 'HARD',
      desc: 'Propose and pilot heavy-payload aeromodelling structures checking lift indices and telemetry paths.',
      rules: 'Wingspan limits apply. Power systems must leverage certified brushless motors and standard electronics.',
      glow: 'green'
    }
  ];

  const handleRegister = (arena) => {
    audioSynth.playClick();
    alert(`CONNECTED TO ${arena.title} REGISTRY. Verification log synced.`);
    setSelectedArena(null);
  };

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-20 text-white relative z-10">
      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        
        {/* Header with Countdown Clock */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-white/10 pb-6">
          <div className="text-center md:text-left">
            <div className="font-mono text-[10px] tracking-[6px] text-pink-500 uppercase mb-2">
              DIGITAL SHUNT ARENAS
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-black uppercase tracking-wide">
              Competitions Arena
            </h1>
          </div>

          {/* Countdown Clock Display */}
          <div className="bg-black/60 border border-white/5 p-4 rounded-xl flex gap-3 font-mono text-center">
            {[
              { val: timeLeft.days, label: 'D' },
              { val: timeLeft.hours, label: 'H' },
              { val: timeLeft.mins, label: 'M' },
              { val: timeLeft.secs, label: 'S' }
            ].map((unit, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-pink-500 text-lg font-bold w-10">
                  {String(unit.val).padStart(2, '0')}
                </span>
                <span className="text-[8px] text-white/30 tracking-widest">{unit.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Arenas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {arenas.map((arena, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              key={arena.id}
            >
              <GlassCard
                glowColor={arena.glow}
                hoverSpotlight={true}
                className="flex flex-col justify-between h-full p-6"
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-mono text-[9px] text-white/30">LEVEL: {arena.difficulty}</span>
                    <Target size={16} className="text-white/20" />
                  </div>
                  <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-2">
                    {arena.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed font-light mb-6">
                    {arena.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5 font-mono text-[10px]">
                  <div>
                    <span className="text-white/30 block mb-0.5">PRIZE_POOL</span>
                    <span className="text-pink-500 font-bold text-sm">{arena.prize}</span>
                  </div>
                  <button
                    onClick={() => {
                      audioSynth.playClick();
                      setSelectedArena(arena);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-white/5 hover:border-pink-500/20 text-neutral-400 hover:text-white hover:bg-pink-500/5 transition-colors cursor-none"
                  >
                    <span>ENTER ARENA</span>
                    <ArrowRight size={10} />
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Detailed Arena Dialog Overlay */}
        <HolographicPanel
          isOpen={!!selectedArena}
          onClose={() => setSelectedArena(null)}
          title={selectedArena?.title}
          glowColor={selectedArena?.glow}
        >
          {selectedArena && (
            <div className="flex flex-col gap-6 font-mono text-xs">
              <div className="bg-white/5 p-3 rounded-lg border border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Trophy size={14} className="text-amber-400" />
                  <span className="text-[9px] text-white/40 block">TOTAL_YIELD</span>
                </div>
                <span className="font-bold text-white text-[10px]">{selectedArena.prize}</span>
              </div>

              <div className="bg-white/5 p-3 rounded-lg border border-white/5 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-cyan-400" />
                  <span className="text-[9px] text-white/40 block">REG_DECK_CLOSURE</span>
                </div>
                <span className="font-bold text-white text-[10px]">16 DAYS REMAINING</span>
              </div>

              <div>
                <span className="text-[9px] text-white/30 block mb-1">ARENA_RULES</span>
                <p className="text-neutral-300 leading-relaxed font-sans text-xs flex gap-2 items-start">
                  <FileText size={14} className="text-pink-400 shrink-0 mt-0.5" />
                  <span>{selectedArena.rules} Complete verification forms require scanning system signatures before the registration deck closes.</span>
                </p>
              </div>

              <div className="mt-4">
                <MagneticButton className="w-full">
                  <button 
                    onClick={() => handleRegister(selectedArena)}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 to-purple-500 text-black py-3 rounded-xl font-bold text-xs tracking-widest uppercase cursor-none shadow-[0_0_20px_rgba(255,0,127,0.25)] hover:brightness-110"
                  >
                    <span>SYNCHRONIZE ARENA PROFILE</span>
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
