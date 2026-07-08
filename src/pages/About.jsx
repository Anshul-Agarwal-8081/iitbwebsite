import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';

export default function About() {
  const achievements = [
    { label: 'FOOTFALL', val: '150,000+', percent: 90, color: 'stroke-cyan-400' },
    { label: 'COLLEGES', val: '2,500+', percent: 85, color: 'stroke-purple-500' },
    { label: 'DIGITAL REACH', val: '5.0M+', percent: 95, color: 'stroke-pink-500' }
  ];

  const milestones = [
    { year: '1998', title: 'The Genesis Node', desc: 'Techfest is established with the vision of offering a unified platform for tech evolution in India.' },
    { year: '2008', title: 'Global Synchronization', desc: 'Outreach expands globally, inviting international robowars and drone showcases.' },
    { year: '2016', title: 'The Quantum Shift', desc: 'Transitions to digital-centric virtual telemetry dashboards, exceeding 100k footprints.' },
    { year: '2026', title: 'Nexus Epoch', desc: 'Launching the unified 3D digital operating interface, merging human creative vectors with computational realms.' }
  ];

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-20 text-white relative z-10 flex flex-col items-center">
      <div className="max-w-5xl w-full flex flex-col gap-16">
        
        {/* Title */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-mono text-[10px] tracking-[6px] text-cyan-400 uppercase mb-2"
          >
            METRIC LOGS
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-display text-4xl md:text-6xl font-black uppercase tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-400"
          >
            PROJECT NEXUS // ABOUT
          </motion.h1>
        </div>

        {/* Mission / Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlassCard glowColor="cyan" className="h-full">
              <h2 className="font-display text-lg uppercase tracking-widest text-cyan-400 mb-4 border-b border-cyan-400/20 pb-2">
                MISSION BRIEF
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed font-light">
                To stimulate engineering innovation, scientific temper, and creative discovery by constructing a high-fidelity interface where students, researchers, and global pioneers exchange disruptive technological vectors.
              </p>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlassCard glowColor="purple" className="h-full">
              <h2 className="font-display text-lg uppercase tracking-widest text-purple-400 mb-4 border-b border-purple-400/20 pb-2">
                THE NEXUS VISION
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed font-light">
                Creating an interconnected future where technology functions as an extension of human empathy and creative capability—accelerating humanity towards space exploration, computational superiority, and cybernetic sustainability.
              </p>
            </GlassCard>
          </motion.div>
        </div>

        {/* Radial Achievement Meters */}
        <div className="flex flex-wrap justify-center gap-12 py-8">
          {achievements.map((item, idx) => {
            const radius = 50;
            const circ = Math.PI * 2 * radius;
            const strokeDashoffset = circ - (item.percent / 100) * circ;

            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + idx * 0.15 }}
                key={item.label}
                className="flex flex-col items-center gap-4 bg-neutral-900/30 border border-white/5 p-6 rounded-2xl w-56 text-center"
              >
                {/* SVG circular gauge */}
                <div className="relative w-28 h-28">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle 
                      cx="56" 
                      cy="56" 
                      r={radius} 
                      className="stroke-neutral-800 fill-none" 
                      strokeWidth="6" 
                    />
                    <circle 
                      cx="56" 
                      cy="56" 
                      r={radius} 
                      className={`${item.color} fill-none transition-all duration-1000 ease-out`} 
                      strokeWidth="6"
                      strokeDasharray={circ}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-display text-sm font-bold">
                    {item.val}
                  </div>
                </div>
                <div className="font-mono text-[9px] tracking-widest text-neutral-400 uppercase">
                  {item.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Cyber Timeline */}
        <div className="flex flex-col gap-8 relative border-l border-white/10 pl-6 md:pl-10 max-w-3xl mx-auto w-full">
          <div className="absolute top-0 left-[-2px] bottom-0 w-px bg-gradient-to-b from-cyan-400 via-purple-500 to-transparent" />
          
          {milestones.map((milestone, idx) => (
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              key={milestone.year}
              className="relative flex flex-col gap-1"
            >
              {/* Outer glowing point */}
              <span className="absolute left-[-31px] md:left-[-45px] top-1.5 w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_10px_#00f3ff]" />
              
              <div className="font-mono text-cyan-400 font-bold text-lg">{milestone.year}</div>
              <h3 className="font-display text-md uppercase tracking-wider text-white">{milestone.title}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">{milestone.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
