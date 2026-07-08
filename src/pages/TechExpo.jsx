import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import { Cpu, Terminal, Compass } from 'lucide-react';

export default function TechExpo() {
  const exhibits = [
    {
      title: 'Quantum Computing Swarm',
      origin: 'CERN / ETH Zurich',
      tech: 'Superconducting Qubits (54-qubit array)',
      desc: 'Real-time quantum state simulations portraying entanglement trajectories on holographic displays.',
      glow: 'purple'
    },
    {
      title: 'Bio-Mechatronic Prosthetics',
      origin: 'MIT Media Lab / IITB',
      tech: 'Myoelectric Nerve Sensors',
      desc: 'Biomechanical robotic limbs demonstrating nerve-impulse translation and reactive grip algorithms.',
      glow: 'cyan'
    },
    {
      title: 'Autonomous Avionics Drone',
      origin: 'Defense Research Lab (DRDO)',
      tech: 'LiDAR Obstacle Avoidance',
      desc: 'Micro-UAV systems showcasing autonomous navigation inside mapping coordinate zones.',
      glow: 'green'
    }
  ];

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-20 text-white relative z-10">
      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        <div className="border-b border-white/10 pb-6 text-center md:text-left">
          <div className="font-mono text-[10px] tracking-[6px] text-purple-400 uppercase mb-2">
            GLOBAL INNOVATION CORES
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-black uppercase tracking-wide">
            Technology Exhibition
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {exhibits.map((ex, idx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={ex.title}
            >
              <GlassCard glowColor={ex.glow} hoverSpotlight={true} className="flex flex-col justify-between h-full p-6">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-mono text-[8px] text-white/30">ORIGIN: {ex.origin}</span>
                    <Compass size={14} className="text-white/20" />
                  </div>
                  <h3 className="font-display text-md font-bold uppercase tracking-wider text-white mb-2">
                    {ex.title}
                  </h3>
                  <p className="text-[10px] text-cyan-400 font-mono mb-3">{ex.tech}</p>
                  <p className="text-xs text-neutral-400 leading-relaxed font-light">{ex.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/5 font-mono text-[9px] text-neutral-500">
                  SYS_STATE: ONLINE // SECURE
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
