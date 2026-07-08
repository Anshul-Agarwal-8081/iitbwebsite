import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import HolographicPanel from '../components/ui/HolographicPanel';
import audioSynth from '../utils/audioSynth';
import { ExternalLink, Globe, Mic, Award, ChevronRight } from 'lucide-react';

export default function Speakers() {
  const [selectedSpeaker, setSelectedSpeaker] = useState(null);

  const speakers = [
    {
      id: 'chen',
      name: 'Dr. Lyra Chen',
      role: 'Director of AI Research',
      org: 'DeepMind, London',
      topic: 'The AGI Threshold: Bridging Intuition & Machine Cognition',
      bio: 'Dr. Lyra Chen has pioneered foundational advances in multimodal reasoning architectures and is the lead researcher behind AlphaSense, the autonomous sensor-fusion AI deployed in 14 countries.',
      tags: ['AGI', 'Neural Cognition', 'Multimodal AI'],
      color: 'cyan',
      initials: 'LC',
      linkedin: '#',
      date: 'Dec 18, 2026 — 10:00 AM'
    },
    {
      id: 'patel',
      name: 'Prof. Arjun Patel',
      role: 'Chief Aerospace Engineer',
      org: 'ISRO / IIT Bombay',
      topic: 'Orbital Mechanics & the Era of Reusable Propulsion',
      bio: 'Professor Patel led propulsion design for the Gaganyaan mission and continues research at IIT Bombay on ultra-compact liquid-fuel engines for deep space probes.',
      tags: ['Space', 'Propulsion', 'Orbital Systems'],
      color: 'purple',
      initials: 'AP',
      linkedin: '#',
      date: 'Dec 19, 2026 — 11:30 AM'
    },
    {
      id: 'kwame',
      name: 'Eng. Kwame Osei',
      role: 'Head of Robotics Platform',
      org: 'Boston Dynamics',
      topic: 'Autonomous Locomotion: Building Robots That Learn to Walk',
      bio: 'Kwame led the Atlas bipedal balance system development and holds 12 patents in robotic gait optimization and kinematic force simulation.',
      tags: ['Robotics', 'Locomotion', 'Bionics'],
      color: 'green',
      initials: 'KO',
      linkedin: '#',
      date: 'Dec 18, 2026 — 3:00 PM'
    },
    {
      id: 'voss',
      name: 'Dr. Mira Voss',
      role: 'Quantum Computing Lead',
      org: 'IBM Research, Zurich',
      topic: 'Quantum Error Correction at Scale: Breaking the Noise Barrier',
      bio: "Dr. Voss is the principal architect of IBM Eagle's 127-qubit error mitigation protocol and leads a team of 40 physicists developing next-generation superconducting qubits.",
      tags: ['Quantum', 'Error Correction', 'Qubits'],
      color: 'pink',
      initials: 'MV',
      linkedin: '#',
      date: 'Dec 20, 2026 — 9:00 AM'
    },
    {
      id: 'raj',
      name: 'Anaya Rajkumar',
      role: 'Founder & CEO',
      org: 'NeuroPulse Technologies',
      topic: 'Building Deep-Tech Startups in the Age of AI Regulation',
      bio: 'Anaya founded NeuroPulse at 26 after completing her PhD at IIT Bombay. The company provides neural interface solutions for rehabilitation and is valued at $400M.',
      tags: ['Startup', 'Deep-Tech', 'BCI'],
      color: 'cyan',
      initials: 'AR',
      linkedin: '#',
      date: 'Dec 20, 2026 — 2:30 PM'
    },
    {
      id: 'thorn',
      name: 'Marcus Thorne',
      role: 'Principal Security Researcher',
      org: 'NSA Cybersecurity Division',
      topic: 'Zero-Day Warfare: How Nation-States Weaponize Software Flaws',
      bio: 'Marcus has spent 18 years tracking advanced persistent threats (APTs) across 40+ countries and is the author of "Exploit Atlas", the definitive textbook on offensive cyber operations.',
      tags: ['Cyber', 'Security', 'APT'],
      color: 'purple',
      initials: 'MT',
      linkedin: '#',
      date: 'Dec 19, 2026 — 4:00 PM'
    }
  ];

  const glowColors = {
    cyan: 'from-cyan-400 to-cyan-600',
    purple: 'from-purple-400 to-purple-600',
    green: 'from-emerald-400 to-emerald-600',
    pink: 'from-pink-400 to-pink-600'
  };

  const borderColors = {
    cyan: 'border-cyan-500/30 shadow-[0_0_30px_rgba(0,243,255,0.08)]',
    purple: 'border-purple-500/30 shadow-[0_0_30px_rgba(139,0,255,0.08)]',
    green: 'border-emerald-500/30 shadow-[0_0_30px_rgba(0,255,170,0.08)]',
    pink: 'border-pink-500/30 shadow-[0_0_30px_rgba(255,0,127,0.08)]'
  };

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-20 text-white relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">

        {/* Header */}
        <div className="border-b border-white/10 pb-6 text-center md:text-left">
          <div className="font-mono text-[10px] tracking-[6px] text-cyan-400 uppercase mb-2">NEXUS KEYNOTE ROSTER</div>
          <h1 className="font-display text-4xl md:text-5xl font-black uppercase tracking-wide">Global Speakers</h1>
          <p className="text-neutral-400 text-sm mt-2 font-light max-w-xl">
            Industry pioneers, researchers, and innovators from across the world converge at NEXUS to share cutting-edge insights.
          </p>
        </div>

        {/* Speakers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {speakers.map((sp, idx) => (
            <motion.div
              key={sp.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <SpeakerCard
                speaker={sp}
                glowColors={glowColors}
                borderColors={borderColors}
                onSelect={() => { audioSynth.playClick(); setSelectedSpeaker(sp); }}
              />
            </motion.div>
          ))}
        </div>

        {/* Speaker Detail Panel */}
        <HolographicPanel
          isOpen={!!selectedSpeaker}
          onClose={() => setSelectedSpeaker(null)}
          title={selectedSpeaker?.name}
          glowColor={selectedSpeaker?.color}
        >
          {selectedSpeaker && (
            <div className="flex flex-col gap-5 text-xs font-mono">
              {/* Avatar + role */}
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${glowColors[selectedSpeaker.color]} flex items-center justify-center text-black font-black text-lg shrink-0`}>
                  {selectedSpeaker.initials}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{selectedSpeaker.name}</p>
                  <p className="text-neutral-400 text-[10px]">{selectedSpeaker.role}</p>
                  <p className="text-cyan-400 text-[10px]">{selectedSpeaker.org}</p>
                </div>
              </div>

              {/* Talk details */}
              <div className="bg-white/5 border border-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Mic size={12} className="text-cyan-400" />
                  <span className="text-[9px] text-white/40 uppercase tracking-widest">TALK TITLE</span>
                </div>
                <p className="text-white font-sans text-sm leading-snug">&ldquo;{selectedSpeaker.topic}&rdquo;</p>
                <p className="text-white/40 text-[9px] mt-2">{selectedSpeaker.date}</p>
              </div>

              {/* Bio */}
              <div>
                <span className="text-[9px] text-white/30 block mb-1">BIO_LOG</span>
                <p className="text-neutral-300 leading-relaxed font-sans text-xs">{selectedSpeaker.bio}</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {selectedSpeaker.tags.map(tag => (
                  <span key={tag} className="px-2 py-0.5 border border-white/10 text-white/50 rounded text-[9px] tracking-widest uppercase">
                    {tag}
                  </span>
                ))}
              </div>

              {/* LinkedIn CTA */}
              <a
                href={selectedSpeaker.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-cyan-400 hover:text-white transition-colors cursor-none"
              >
                <ExternalLink size={14} />
                <span>VIEW PROFESSIONAL PROFILE</span>
                <ChevronRight size={12} />
              </a>
            </div>
          )}
        </HolographicPanel>

      </div>
    </div>
  );
}

// 3D Tilt Card Component
function SpeakerCard({ speaker, glowColors, borderColors, onSelect }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateY = (x / rect.width) * 18;
    const rotateX = -(y / rect.height) * 18;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onSelect}
      className={`relative overflow-hidden rounded-2xl border bg-neutral-900/40 backdrop-blur-xl p-6 flex flex-col gap-4 cursor-none transition-transform duration-200 ease-out ${borderColors[speaker.color]}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white/20 rounded-tl-lg" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-white/20 rounded-tr-lg" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-white/20 rounded-bl-lg" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white/20 rounded-br-lg" />

      {/* Avatar */}
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${glowColors[speaker.color]} flex items-center justify-center text-black font-black text-lg`}>
        {speaker.initials}
      </div>

      {/* Info */}
      <div>
        <h3 className="font-display text-md font-bold uppercase tracking-wide text-white">{speaker.name}</h3>
        <p className="font-mono text-[10px] text-neutral-400 mt-0.5">{speaker.role}</p>
        <p className="font-mono text-[10px] text-cyan-400">{speaker.org}</p>
      </div>

      {/* Talk snippet */}
      <p className="text-[11px] text-neutral-500 font-light leading-snug line-clamp-2 italic">
        &ldquo;{speaker.topic}&rdquo;
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5 font-mono text-[9px] text-white/30">
        <span>{speaker.date}</span>
        <ChevronRight size={12} className="text-cyan-400" />
      </div>
    </div>
  );
}
