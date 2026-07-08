import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import audioSynth from '../utils/audioSynth';
import { Clock, Calendar, MapPin, Cpu, Trophy, FlaskConical, Mic } from 'lucide-react';

const DAYS = ['DAY 1 — DEC 18', 'DAY 2 — DEC 19', 'DAY 3 — DEC 20'];

const scheduleData = {
  'DAY 1 — DEC 18': [
    { time: '09:00 AM', title: 'Opening Ceremony', type: 'CEREMONY', venue: 'Main Auditorium, OAT', icon: Mic, color: 'cyan' },
    { time: '10:30 AM', title: 'Keynote: Dr. Lyra Chen — AGI Threshold', type: 'KEYNOTE', venue: 'Main Auditorium', icon: Mic, color: 'purple' },
    { time: '12:00 PM', title: 'Robowars: Round 1', type: 'COMPETITION', venue: 'Sports Complex Arena', icon: Trophy, color: 'pink' },
    { time: '02:00 PM', title: 'Machine Learning Core Workshop', type: 'WORKSHOP', venue: 'LH-104 Lab', icon: FlaskConical, color: 'cyan' },
    { time: '03:00 PM', title: 'CTF: Kernel Breach — Begins', type: 'COMPETITION', venue: 'CSE Dept. Server Room', icon: Trophy, color: 'pink' },
    { time: '05:00 PM', title: 'Autonomous Avionics Drone Demo', type: 'EXPO', venue: 'Hostel 3 Ground', icon: Cpu, color: 'green' },
    { time: '07:30 PM', title: 'Cultural Night & NEXUS Showcase', type: 'CEREMONY', venue: 'OAT Main Stage', icon: Mic, color: 'cyan' },
  ],
  'DAY 2 — DEC 19': [
    { time: '09:00 AM', title: 'Prof. Arjun Patel — Orbital Propulsion', type: 'KEYNOTE', venue: 'Main Auditorium', icon: Mic, color: 'purple' },
    { time: '10:30 AM', title: 'Cosmos Space Settlement: Day 1', type: 'COMPETITION', venue: 'SAC Hall B', icon: Trophy, color: 'green' },
    { time: '12:00 PM', title: 'Decentralized IoT Mesh Workshop', type: 'WORKSHOP', venue: 'EE Dept. Lab 3', icon: FlaskConical, color: 'cyan' },
    { time: '02:00 PM', title: 'Cortex Swarm AI — Finals', type: 'COMPETITION', venue: 'CSRE Computing Center', icon: Trophy, color: 'cyan' },
    { time: '04:00 PM', title: 'Marcus Thorne — Zero-Day Warfare', type: 'KEYNOTE', venue: 'Main Auditorium', icon: Mic, color: 'purple' },
    { time: '06:00 PM', title: 'Bio-Mechatronic Prosthetics Showcase', type: 'EXPO', venue: 'Exhibition Hall', icon: Cpu, color: 'purple' },
  ],
  'DAY 3 — DEC 20': [
    { time: '09:00 AM', title: 'Dr. Mira Voss — Quantum Error Correction', type: 'KEYNOTE', venue: 'Main Auditorium', icon: Mic, color: 'purple' },
    { time: '10:00 AM', title: 'Vector Race: Drone Finals', type: 'COMPETITION', venue: 'Ground Sector A', icon: Trophy, color: 'green' },
    { time: '11:30 AM', title: 'Aerodesign Challenge — Judging', type: 'COMPETITION', venue: 'Airstrip Demo Zone', icon: Trophy, color: 'pink' },
    { time: '02:00 PM', title: 'Quantum Telemetry Workshop — Day 3', type: 'WORKSHOP', venue: 'Physics Dept. Quantum Lab', icon: FlaskConical, color: 'purple' },
    { time: '02:30 PM', title: 'Anaya Rajkumar — Deep-Tech Startups', type: 'KEYNOTE', venue: 'Main Auditorium', icon: Mic, color: 'cyan' },
    { time: '05:00 PM', title: 'Grand Prize Ceremony', type: 'CEREMONY', venue: 'OAT Main Stage', icon: Trophy, color: 'cyan' },
    { time: '06:30 PM', title: 'NEXUS Closing — Mission Complete', type: 'CEREMONY', venue: 'OAT Main Stage', icon: Mic, color: 'pink' },
  ]
};

const typeColors = {
  KEYNOTE: 'text-purple-400 border-purple-500/30 bg-purple-500/5',
  COMPETITION: 'text-pink-400 border-pink-500/30 bg-pink-500/5',
  WORKSHOP: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/5',
  EXPO: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5',
  CEREMONY: 'text-amber-400 border-amber-500/30 bg-amber-500/5',
};

export default function Schedule() {
  const [activeDay, setActiveDay] = useState(DAYS[0]);

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-20 text-white relative z-10">
      <div className="max-w-4xl mx-auto flex flex-col gap-10">

        {/* Header */}
        <div className="border-b border-white/10 pb-6">
          <div className="font-mono text-[10px] tracking-[6px] text-cyan-400 uppercase mb-2">MISSION TIMELINE</div>
          <h1 className="font-display text-4xl md:text-5xl font-black uppercase tracking-wide">Event Schedule</h1>
          <p className="text-neutral-400 text-sm mt-2 font-light">
            Full 3-day timeline of keynotes, competitions, workshops, and ceremonies.
          </p>
        </div>

        {/* Day Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {DAYS.map(day => (
            <button
              key={day}
              onClick={() => { audioSynth.playClick(); setActiveDay(day); }}
              className={`px-5 py-2.5 font-mono text-[10px] tracking-widest rounded-full uppercase border cursor-none transition-all ${
                activeDay === day
                  ? 'border-cyan-400/30 text-cyan-400 bg-cyan-400/5 shadow-[0_0_12px_rgba(0,243,255,0.1)]'
                  : 'border-white/5 text-neutral-500 hover:text-white hover:bg-white/5'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <motion.div
          key={activeDay}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="relative flex flex-col gap-0 border-l border-white/10 pl-6 md:pl-10"
        >
          {/* Glowing vertical line */}
          <div className="absolute left-[-1px] top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/60 via-purple-500/40 to-transparent" />

          {scheduleData[activeDay].map((event, idx) => {
            const Icon = event.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative flex gap-4 md:gap-6 py-5 group"
              >
                {/* Timeline node */}
                <div className={`absolute left-[-31px] md:left-[-45px] top-6 w-3 h-3 rounded-full border-2 ${
                  event.color === 'cyan' ? 'border-cyan-400 bg-cyan-400/20' :
                  event.color === 'purple' ? 'border-purple-400 bg-purple-400/20' :
                  event.color === 'pink' ? 'border-pink-400 bg-pink-400/20' :
                  event.color === 'green' ? 'border-emerald-400 bg-emerald-400/20' :
                  'border-amber-400 bg-amber-400/20'
                } shadow-[0_0_8px_currentColor]`} />

                {/* Time label */}
                <div className="shrink-0 w-20 font-mono text-[10px] text-neutral-500 pt-0.5">
                  {event.time}
                </div>

                {/* Event card */}
                <div className="flex-1 bg-neutral-900/30 border border-white/5 group-hover:border-white/10 rounded-xl p-4 transition-all">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="font-display text-sm font-bold uppercase tracking-wide text-white leading-tight">
                      {event.title}
                    </h3>
                    <span className={`shrink-0 font-mono text-[8px] border px-2 py-0.5 rounded tracking-widest uppercase ${typeColors[event.type]}`}>
                      {event.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-500">
                    <MapPin size={10} />
                    <span>{event.venue}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </div>
  );
}
