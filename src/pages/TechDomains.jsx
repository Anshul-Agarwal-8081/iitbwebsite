import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import MagneticButton from '../components/ui/MagneticButton';
import audioSynth from '../utils/audioSynth';
import { Cpu, Globe, Terminal, ArrowRight } from 'lucide-react';

export default function TechDomains() {
  const navigate = useNavigate();

  const domains = [
    { title: 'Artificial Intelligence', desc: 'Neural networking, ML swarm controllers, and neural code bases.', path: '/events', icon: Cpu, glow: 'cyan' },
    { title: 'Robotics & Mechatronics', desc: 'Autonomous combat rovers, industrial automation, bionics joints.', path: '/events', icon: Terminal, glow: 'purple' },
    { title: 'Space Technology', desc: 'Rocket telemetry, orbit simulations, satellite arrays design.', path: '/events', icon: Globe, glow: 'green' }
  ];

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-20 text-white relative z-10">
      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        <div className="border-b border-white/10 pb-6 text-center md:text-left">
          <div className="font-mono text-[10px] tracking-[6px] text-cyan-400 uppercase mb-2">
            RESEARCH DEPTS
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-black uppercase tracking-wide">
            Tech Domains
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {domains.map((dom, idx) => {
            const Icon = dom.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={dom.title}
              >
                <GlassCard glowColor={dom.glow} hoverSpotlight={true} className="flex flex-col justify-between h-full p-6">
                  <div>
                    <Icon size={24} className="text-cyan-400 mb-4" />
                    <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-2">
                      {dom.title}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-light">{dom.desc}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-white/5">
                    <MagneticButton>
                      <button
                        onClick={() => {
                          audioSynth.playClick();
                          navigate(dom.path);
                        }}
                        className="flex items-center gap-1.5 font-mono text-[10px] text-cyan-400 cursor-none"
                      >
                        <span>ENTER DISTRICT</span>
                        <ArrowRight size={12} />
                      </button>
                    </MagneticButton>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
