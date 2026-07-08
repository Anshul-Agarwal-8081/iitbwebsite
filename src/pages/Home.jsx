import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSystem } from '../contexts/SystemContext';
import Preloader from '../components/effects/Preloader';
import GlassCard from '../components/ui/GlassCard';
import MagneticButton from '../components/ui/MagneticButton';
import { 
  Terminal, 
  Cpu, 
  ShieldAlert, 
  ArrowRight, 
  Activity, 
  Database, 
  Lock 
} from 'lucide-react';
import audioSynth from '../utils/audioSynth';

export default function Home() {
  const { systemStatus, setSystemStatus, visitedDistricts } = useSystem();
  const [showPreloader, setShowPreloader] = useState(true);
  const [activeTab, setActiveTab] = useState('uplink');
  const [consoleStats, setConsoleStats] = useState({ load: 45, nodes: 120 });
  const [tickerCounts, setTickerCounts] = useState({ footfall: 0, states: 0, events: 0 });

  const containerRef = useRef(null);

  // 1. Diagnostics logs state
  const [sysLogs, setSysLogs] = useState([
    '> SESSION REGISTERED: NODE_772',
    '> STABLE QUANTUM ENVELOPE CONFIGURATION DETECTED',
  ]);

  // 2. Count-up animation for Telemetry Section
  useEffect(() => {
    if (systemStatus !== 'ONLINE') return;
    const interval = setInterval(() => {
      setTickerCounts((prev) => {
        const nextFootfall = Math.min(prev.footfall + 2200, 150000);
        const nextStates = Math.min(prev.states + 1, 29);
        const nextEvents = Math.min(prev.events + 2, 75);
        if (nextFootfall === 150000 && nextStates === 29 && nextEvents === 75) {
          clearInterval(interval);
        }
        return { footfall: nextFootfall, states: nextStates, events: nextEvents };
      });
    }, 30);
    return () => clearInterval(interval);
  }, [systemStatus]);

  // Add random logs periodically to resemble a running console terminal
  useEffect(() => {
    if (systemStatus !== 'ONLINE') return;
    const logPool = [
      '> HEARTBEAT RECEIVED FROM ROBOTICS_CORE_NODE',
      '> CALIBRATING SPACE_SECTOR_SWARM...',
      '> ENCRYPTING USER DATALINK TUNNELS',
      '> REFRESHING SPECTRAL MAP BLUEPRINTS',
      '> WARNING: GRAVITATIONAL ANOMALY AT ARENA COMPLETED'
    ];
    const logTimer = setInterval(() => {
      const randomLog = logPool[Math.floor(Math.random() * logPool.length)];
      setSysLogs((prev) => [...prev.slice(-4), randomLog]); // Keep last 5 logs
      // Randomize consoleStats values slightly
      setConsoleStats({
        load: Math.floor(Math.random() * 20) + 40,
        nodes: Math.floor(Math.random() * 30) + 110
      });
    }, 4500);

    return () => clearInterval(logTimer);
  }, [systemStatus]);

  const handlePreloaderComplete = () => {
    setShowPreloader(false);
    setSystemStatus('ONLINE');
    // Start ambient background hum
    audioSynth.startAmbient();
  };

  const tabsContent = {
    uplink: {
      title: 'Neural Uplink Protocol',
      details: 'Establishes direct synapse matching frequencies between the IITB central cluster and the command console.',
      status: 'LINKED // STABLE',
      code: 'PORTAL_ROUTE_01_OK'
    },
    cyber: {
      title: 'Shield Modulator',
      details: 'Distributes cryptographic nano-shields across district sectors to secure connection channels.',
      status: 'SHIELDING // 98.4%',
      code: 'CIPHER_ENC_AES_256'
    },
    cortex: {
      title: 'Cortex Swarm Sync',
      details: 'Sychronizes active event registers into a decentralized holographic registry.',
      status: 'CORE_SYNC // ACTIVE',
      code: 'SWARM_DENS_200_OK'
    }
  };

  return (
    <div ref={containerRef} className="w-full relative min-h-screen">
      {/* Cinematic Intro Loader Overlay */}
      <AnimatePresence>
        {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
      </AnimatePresence>

      {!showPreloader && (
        <div className="relative w-full z-10">
          
          {/* HERO BRIEFING SECTION */}
          <section className="min-h-screen flex flex-col justify-center px-4 md:px-20 pt-20 pb-16">
            <div className="max-w-4xl flex flex-col gap-6">
              
              {/* Futuristic Cyber Badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="inline-flex items-center gap-2 border border-cyan-500/20 bg-cyan-500/5 px-4 py-1.5 rounded-full w-fit font-mono text-[10px] tracking-widest text-cyan-400 uppercase shadow-[0_0_15px_rgba(0,243,255,0.05)]"
              >
                <Cpu size={12} className="animate-spin" />
                <span>NEXUS IDENTITY VERIFIED</span>
              </motion.div>

              {/* Title & Tagline */}
              <div className="relative">
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 1.0, ease: 'easeOut' }}
                  className="font-display text-6xl md:text-8xl font-black tracking-tight leading-none uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-200 to-neutral-500"
                >
                  TECHFEST <br />
                  <span className="text-cyan-400 drop-shadow-[0_0_20px_rgba(0,243,255,0.4)]">NEXUS</span>
                </motion.h1>
                
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 1.2 }}
                  className="font-mono text-sm tracking-[8px] text-white/50 uppercase mt-4"
                >
                  Enter The Future
                </motion.p>
              </div>

              {/* Briefing Text */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="text-neutral-400 text-lg md:text-xl max-w-2xl font-light leading-relaxed mt-2"
              >
                The digital gateway to IIT Bombay Techfest exists as a floating innovation city. Explore advanced districts, interface with robotic cores, and participate in high-stakes competition arenas.
              </motion.p>

              {/* Call To Action */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.8 }}
                className="flex flex-wrap gap-4 items-center mt-4"
              >
                <MagneticButton>
                  <button 
                    onClick={() => {
                      audioSynth.playTransition();
                      const el = document.getElementById('storyline-start');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-mono font-bold text-xs tracking-widest rounded-full uppercase cursor-none transition-all shadow-[0_0_25px_rgba(0,243,255,0.4)] hover:brightness-110"
                  >
                    <span>EXPLORE CITY</span>
                    <ArrowRight size={14} />
                  </button>
                </MagneticButton>

                {/* Cyber Terminal Log Box inside Hero */}
                <div className="flex-1 min-w-[280px] max-w-sm bg-neutral-950/60 border border-white/5 p-3 rounded-lg font-mono text-[9px] text-neutral-500 leading-normal">
                  {sysLogs.slice(-2).map((log, i) => (
                    <div key={i} className="truncate">{log}</div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* SCROLL STORYTELLING DISTRICT OVERLAYS */}
          <section id="storyline-start" className="relative px-4 md:px-20 py-24 flex flex-col gap-32 bg-gradient-to-b from-transparent to-black/80">
            
            {/* Slide 1: AI DISTRICT */}
            <div className="grid md:grid-cols-2 items-center gap-12 min-h-[60vh]">
              <div className="flex flex-col gap-4">
                <div className="font-mono text-[10px] tracking-[4px] text-cyan-400 uppercase">District 01 // Nexus Core</div>
                <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
                  Artificial Intelligence
                </h2>
                <p className="text-neutral-400 leading-relaxed font-light">
                  Our central node is driven by the Interactive AI Core. Swirling particle fields capture and respond to user inputs while mapping future neural algorithms.
                </p>
                <div className="flex items-center gap-4 text-xs font-mono text-cyan-400 mt-2">
                  <span>LOAD_RES: {consoleStats.load}%</span>
                  <span>SYNC: STABLE</span>
                </div>
              </div>
              {/* Floating Hologram Console Preview */}
              <GlassCard glowColor="cyan" className="max-w-md w-full">
                <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/10 font-mono text-[10px] text-neutral-400">
                  <span>ACTIVE_SYSTEMS</span>
                  <span>NODE_LINKED</span>
                </div>
                <div className="flex gap-2 mb-4">
                  {['uplink', 'cyber', 'cortex'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => {
                        audioSynth.playClick();
                        setActiveTab(tab);
                      }}
                      className={`px-3 py-1 font-mono text-[9px] tracking-wider rounded uppercase cursor-none border ${
                        activeTab === tab 
                          ? 'border-cyan-400/30 text-cyan-400 bg-cyan-400/5' 
                          : 'border-transparent text-neutral-500 hover:text-white'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{tabsContent[activeTab].title}</h3>
                <p className="text-[11px] text-neutral-400 leading-relaxed mb-4">{tabsContent[activeTab].details}</p>
                <div className="flex justify-between items-center font-mono text-[10px] bg-black/40 p-2 rounded border border-white/5">
                  <span className="text-cyan-400/80">{tabsContent[activeTab].status}</span>
                  <span className="text-white/40">{tabsContent[activeTab].code}</span>
                </div>
              </GlassCard>
            </div>

            {/* Slide 2: ROBOTICS DISTRICT */}
            <div className="grid md:grid-cols-2 items-center gap-12 min-h-[60vh]">
              <div className="order-2 md:order-1">
                <GlassCard glowColor="purple" className="max-w-md w-full ml-auto">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                    <span className="font-mono text-[10px] text-purple-400">ROBO_DIAGNOSTICS</span>
                    <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  </div>
                  <div className="flex flex-col gap-3 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-neutral-500">MECH_ARM_POS:</span>
                      <span className="text-white">X: 15.22, Y:-4.01</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">HYDRAULIC_THRUST:</span>
                      <span className="text-white">92.4% [STABLE]</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-500">ARENA_SHIELD:</span>
                      <span className="text-cyan-400">CONNECTED</span>
                    </div>
                  </div>
                </GlassCard>
              </div>
              
              <div className="flex flex-col gap-4 order-1 md:order-2">
                <div className="font-mono text-[10px] tracking-[4px] text-purple-400 uppercase">District 02 // Robotics Core</div>
                <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
                  Robotics District
                </h2>
                <p className="text-neutral-400 leading-relaxed font-light">
                  A high-tech industrial district featuring mechanical structures and robotic diagnostic readouts. Home to advanced autonomous rovers and bionic nodes.
                </p>
                <div className="flex items-center gap-4 text-xs font-mono text-purple-400 mt-2">
                  <span>HYDRAULICS: ACTIVE</span>
                  <span>PRESSURE: OPTIMAL</span>
                </div>
              </div>
            </div>
          </section>

          {/* TELEMETRY STATISTICS DASHBOARD */}
          <section className="px-4 md:px-20 py-28 relative border-t border-white/5 bg-black/60 backdrop-blur-md">
            <div className="max-w-6xl mx-auto flex flex-col gap-16">
              
              <div className="text-center">
                <div className="font-mono text-[10px] tracking-[4px] text-cyan-400 uppercase mb-2">SYSTEM TELEMETRY</div>
                <h2 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-widest text-white">
                  Techfest Metrics
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Gauge 1 */}
                <div className="flex flex-col items-center text-center p-6 border border-white/5 bg-neutral-900/20 rounded-2xl relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-px bg-cyan-400 shadow-[0_0_8px_#00f3ff]" />
                  <span className="font-display text-5xl md:text-6xl font-bold text-white mb-2">
                    {tickerCounts.footfall.toLocaleString()}+
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-neutral-400 uppercase">
                    GLOBAL FOOTFALL
                  </span>
                </div>

                {/* Gauge 2 */}
                <div className="flex flex-col items-center text-center p-6 border border-white/5 bg-neutral-900/20 rounded-2xl relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-px bg-purple-400 shadow-[0_0_8px_#8b00ff]" />
                  <span className="font-display text-5xl md:text-6xl font-bold text-white mb-2">
                    {tickerCounts.states}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-neutral-400 uppercase">
                    STATES REPRESENTED
                  </span>
                </div>

                {/* Gauge 3 */}
                <div className="flex flex-col items-center text-center p-6 border border-white/5 bg-neutral-900/20 rounded-2xl relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-px bg-pink-400 shadow-[0_0_8px_#ff007f]" />
                  <span className="font-display text-5xl md:text-6xl font-bold text-white mb-2">
                    {tickerCounts.events}+
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-neutral-400 uppercase">
                    EXCLUSIVE EXHIBITS
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* CYBERNETIC FAQS PANEL */}
          <section className="px-4 md:px-20 py-24 bg-black/80 border-t border-white/5">
            <div className="max-w-4xl mx-auto flex flex-col gap-12">
              <div className="text-center">
                <div className="font-mono text-[10px] tracking-[4px] text-purple-400 uppercase mb-2">DIAGNOSTICS HELPDESK</div>
                <h2 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-widest text-white">
                  System Diagnostics FAQ
                </h2>
              </div>

              <div className="flex flex-col gap-4">
                {[
                  { q: 'What is Project Nexus?', a: 'Nexus is the official immersive digital operating portal constructed for IIT Bombay Techfest, rendering the entire festival as an interactive 3D command environment.' },
                  { q: 'How do I register for events?', a: 'Navigate to the "Events" or "Workshops" page using the bottom holographic navigation HUD command. Each domain card has a registration terminal panel.' },
                  { q: 'How can I unlock 100% Sync?', a: 'Visit each of the districts (pages) from the bottom HUD routing interface to sync user exploration metrics fully.' }
                ].map((faq, i) => (
                  <GlassCard key={i} glowColor="purple" hoverSpotlight={true} className="p-5 cursor-none">
                    <h4 className="font-display text-md uppercase tracking-wider text-cyan-400 mb-2">
                      {faq.q}
                    </h4>
                    <p className="text-xs text-neutral-400 leading-relaxed font-light">
                      {faq.a}
                    </p>
                  </GlassCard>
                ))}
              </div>
            </div>
          </section>

          {/* FOOTER SYSTEM PANEL */}
          <footer className="w-full bg-[#020205] border-t border-white/10 px-6 py-8 text-center font-mono text-[10px] text-neutral-500 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>TECHFEST // NEXUS V12.0 // OFFICIAL IDENTITY PORTAL</div>
            <div>© 2026 IIT BOMBAY TECHFEST. ALL RIGHTS SECURED.</div>
            <div className="flex gap-4">
              <a href="#privacy" className="hover:text-cyan-400 cursor-none">PRIVACY_POLICY</a>
              <a href="#terms" className="hover:text-cyan-400 cursor-none">TERMS_OF_SERVICE</a>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}
