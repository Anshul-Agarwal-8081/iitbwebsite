import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import HolographicPanel from '../components/ui/HolographicPanel';
import MagneticButton from '../components/ui/MagneticButton';
import audioSynth from '../utils/audioSynth';
import { FlaskConical, Award, Clock, UserCheck, Shield } from 'lucide-react';

export default function Workshops() {
  const [selectedLab, setSelectedLab] = useState(null);

  const workshopsData = [
    {
      id: 'ml_core',
      title: 'Machine Learning Core',
      mentor: 'Dr. Evelyn Vance (NVIDIA AI)',
      duration: '16 Hours [2 Days]',
      seats: 45,
      maxSeats: 80,
      difficulty: 'INTERMEDIATE',
      desc: 'Build convolutional neural networks and deploy transformer architectures on edge clusters.',
      glow: 'cyan'
    },
    {
      id: 'drone_build',
      title: 'Drone Aerodynamics',
      mentor: 'Capt. R. Sharma (Aerospace IITB)',
      duration: '12 Hours [2 Days]',
      seats: 12,
      maxSeats: 50,
      difficulty: 'EXPERT',
      desc: 'Assemble custom telemetry quadcopters, tune ESC vectors, and pilot using cinematic FPV nodes.',
      glow: 'green'
    },
    {
      id: 'cyber_defense',
      title: 'Cyber Defense Sandbox',
      mentor: 'Marcus Thorne (Kernel Labs)',
      duration: '8 Hours [1 Day]',
      seats: 55,
      maxSeats: 60,
      difficulty: 'EXPERT',
      desc: 'Identify zero-day vulnerabilities, audit Linux kernel corridors, and decrypt network buffers.',
      glow: 'pink'
    },
    {
      id: 'iot_mesh',
      title: 'Decentralized IoT Mesh',
      mentor: 'S. Kulkarni (Cisco Systems)',
      duration: '10 Hours [1 Day]',
      seats: 38,
      maxSeats: 60,
      difficulty: 'BEGINNER',
      desc: 'Network multiple ESP32 boards using decentralized point-to-point node bridges.',
      glow: 'cyan'
    },
    {
      id: 'quantum_comp',
      title: 'Quantum Telemetry',
      mentor: 'Prof. J. Neumann (CERN research)',
      duration: '18 Hours [3 Days]',
      seats: 8,
      maxSeats: 30,
      difficulty: 'EXPERT',
      desc: 'Formulate quantum gates on simulated qubits using advanced computational matrix models.',
      glow: 'purple'
    }
  ];

  const handleRegister = (lab) => {
    audioSynth.playClick();
    alert(`LAB REGISTRATION PROTOCOL INITIATED: ${lab.title}. Seats synchronized.`);
    setSelectedLab(null);
  };

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-20 text-white relative z-10">
      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        
        {/* Page Header */}
        <div className="text-center md:text-left border-b border-white/10 pb-6">
          <div className="font-mono text-[10px] tracking-[6px] text-emerald-400 uppercase mb-2">
            RESEARCH DEPARTMENTS
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-black uppercase tracking-wide">
            Workshop Laboratories
          </h1>
        </div>

        {/* Labs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {workshopsData.map((lab, idx) => {
            const seatPercentage = (lab.seats / lab.maxSeats) * 100;
            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                key={lab.id}
              >
                <GlassCard
                  glowColor={lab.glow}
                  hoverSpotlight={true}
                  className="flex flex-col justify-between h-full p-6"
                >
                  <div>
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                      <span className={`font-mono text-[9px] border px-2 py-0.5 rounded tracking-widest ${
                        lab.difficulty === 'EXPERT' ? 'border-red-500/40 text-red-400' :
                        lab.difficulty === 'INTERMEDIATE' ? 'border-purple-500/40 text-purple-400' :
                        'border-cyan-500/40 text-cyan-400'
                      }`}>
                        {lab.difficulty}
                      </span>
                      <FlaskConical size={16} className="text-white/30 animate-pulse" />
                    </div>

                    <h3 className="font-display text-lg font-bold uppercase tracking-wider text-white mb-2">
                      {lab.title}
                    </h3>
                    <p className="text-[11px] text-neutral-400 font-mono mb-4">
                      Mentor: {lab.mentor}
                    </p>
                    <p className="text-xs text-neutral-300 leading-relaxed font-light mb-6">
                      {lab.desc}
                    </p>
                  </div>

                  {/* Seat allocation telemetry bar */}
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <div className="flex justify-between font-mono text-[9px] text-neutral-500 mb-1.5">
                      <span>SEAT_FILL_LOG</span>
                      <span>{lab.seats}/{lab.maxSeats} CONNECTED</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-4">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-400 to-cyan-500 shadow-[0_0_8px_#00ffaa] transition-all"
                        style={{ width: `${seatPercentage}%` }}
                      />
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          audioSynth.playClick();
                          setSelectedLab(lab);
                        }}
                        className="flex-1 px-4 py-2 border border-white/10 hover:border-white/20 text-neutral-300 hover:text-white font-mono text-[10px] rounded-lg cursor-none text-center bg-transparent transition-colors"
                      >
                        VIEW LAB DIAGNOSTIC
                      </button>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Lab Diagnostics Overlay */}
        <HolographicPanel
          isOpen={!!selectedLab}
          onClose={() => setSelectedLab(null)}
          title={selectedLab?.title}
          glowColor={selectedLab?.glow}
        >
          {selectedLab && (
            <div className="flex flex-col gap-6 font-mono text-xs">
              <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-cyan-400" />
                  <span className="text-[9px] text-white/40 block">DURATION</span>
                </div>
                <span className="font-bold text-white text-[10px]">{selectedLab.duration}</span>
              </div>

              <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
                <div className="flex items-center gap-2">
                  <UserCheck size={14} className="text-purple-400" />
                  <span className="text-[9px] text-white/40 block">LEAD_MENTOR</span>
                </div>
                <span className="font-bold text-white text-[10px]">{selectedLab.mentor}</span>
              </div>

              <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg border border-white/5">
                <div className="flex items-center gap-2">
                  <Award size={14} className="text-pink-400" />
                  <span className="text-[9px] text-white/40 block">CERTIFICATION</span>
                </div>
                <span className="font-bold text-white text-[10px]">IITB_VERIFIED</span>
              </div>

              <div>
                <span className="text-[9px] text-white/30 block mb-1">LAB_SYLLABUS</span>
                <p className="text-neutral-300 leading-relaxed font-sans text-xs">
                  {selectedLab.desc} Includes physical core component modules, lab diagnostic systems initialization, and real-time hardware code validation trials.
                </p>
              </div>

              <div className="mt-4">
                <MagneticButton className="w-full">
                  <button 
                    onClick={() => handleRegister(selectedLab)}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 to-purple-500 text-black py-3 rounded-xl font-bold text-xs tracking-widest uppercase cursor-none shadow-[0_0_20px_rgba(0,243,255,0.25)] hover:brightness-110"
                  >
                    <Shield size={14} />
                    <span>SECURE LAB SPACE</span>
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
