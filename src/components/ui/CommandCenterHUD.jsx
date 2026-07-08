import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSystem } from '../../contexts/SystemContext';
import audioSynth from '../../utils/audioSynth';
import {
  Cpu, Info, Trophy, BookOpen, Image, Map,
  PhoneCall, Sun, Moon, Users, Calendar, HelpCircle,
  Layers, FlaskConical, Zap
} from 'lucide-react';

// ─── Navigation manifest ────────────────────────────────────────────────────
const NAV_NODES = [
  { label: 'Core',         path: '/',              icon: Cpu,         desc: 'Command Hub',    color: '#00f3ff' },
  { label: 'About',        path: '/about',          icon: Info,        desc: 'Project NEXUS',  color: '#8b00ff' },
  { label: 'Events',       path: '/events',         icon: BookOpen,    desc: 'Holo Modules',   color: '#00f3ff' },
  { label: 'Workshops',    path: '/workshops',      icon: FlaskConical,desc: 'Labs Core',      color: '#00ffaa' },
  { label: 'Compete',      path: '/competitions',   icon: Trophy,      desc: 'Digital Arena',  color: '#ff007f' },
  { label: 'Expo',         path: '/expo',           icon: Layers,      desc: 'Tech District',  color: '#8b00ff' },
  { label: 'Speakers',     path: '/speakers',       icon: Users,       desc: 'Keynote Roster', color: '#00f3ff' },
  { label: 'Schedule',     path: '/schedule',       icon: Calendar,    desc: 'Mission Clock',  color: '#ffaa00' },
  { label: 'Gallery',      path: '/gallery',        icon: Image,       desc: 'Memory Archive', color: '#8b00ff' },
  { label: 'Campus',       path: '/accommodation',  icon: Map,         desc: 'Campus Map',     color: '#00ffaa' },
  { label: 'FAQ',          path: '/faq',            icon: HelpCircle,  desc: 'Helpdesk',       color: '#8b00ff' },
  { label: 'Terminal',     path: '/contact',        icon: PhoneCall,   desc: 'Comms Link',     color: '#00f3ff' },
];

export default function CommandCenterHUD() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const {
    systemStatus, neuralSyncLevel, missionProgress,
    isDayMode, setIsDayMode, visitDistrict
  } = useSystem();

  const [timeStr,     setTimeStr]     = useState('00:00:00');
  const [coordinates, setCoordinates] = useState({ x: '0.00', y: '0.00', z: '0.00' });
  const [fps,         setFps]         = useState(60);
  const [isExpanded,  setIsExpanded]  = useState(false); // mobile expand
  const [pingNode,    setPingNode]    = useState(null);

  // ── Live clock & coordinate drift ────────────────────────────────────────
  useEffect(() => {
    let frames = 0, lastTime = performance.now();
    const fpsInterval = setInterval(() => {
      const now = performance.now();
      setFps(Math.round((frames * 1000) / (now - lastTime)));
      frames = 0; lastTime = now;
    }, 1000);
    const rafLoop = () => { frames++; requestAnimationFrame(rafLoop); };
    requestAnimationFrame(rafLoop);

    const clock = setInterval(() => {
      const d = new Date();
      setTimeStr(d.toLocaleTimeString('en-GB'));
      const s = d.getSeconds();
      setCoordinates({
        x: (19.1334 + Math.sin(s * 0.1) * 0.002).toFixed(4),
        y: (72.9133 + Math.cos(s * 0.08) * 0.002).toFixed(4),
        z: (Math.abs(Math.sin(s * 0.05)) * 12 + 10).toFixed(1),
      });
    }, 1000);

    return () => { clearInterval(fpsInterval); clearInterval(clock); };
  }, []);

  // ── Track district visits ─────────────────────────────────────────────────
  useEffect(() => {
    const match = NAV_NODES.find(n => n.path === location.pathname);
    if (match) visitDistrict?.(match.path);
  }, [location.pathname]);

  const handleNav = (path) => {
    if (location.pathname === path) return;
    audioSynth.playTransition();
    setPingNode(path);
    setTimeout(() => setPingNode(null), 600);
    navigate(path);
    setIsExpanded(false);
  };

  if (systemStatus === 'OFFLINE' || systemStatus === 'BOOTING') return null;

  const activeNode = NAV_NODES.find(n => n.path === location.pathname) || NAV_NODES[0];

  return (
    <div className="fixed inset-0 z-40 pointer-events-none">

      {/* ── TOP STATUS STRIP ──────────────────────────────────────────────── */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-3 pointer-events-none">

        {/* Logo */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-cyan-400/40 animate-ping opacity-30" />
            <Zap size={18} className="text-cyan-400 relative z-10" />
          </div>
          <div>
            <div className="font-mono text-[11px] font-bold text-white tracking-widest">TECHFEST</div>
            <div className="font-mono text-[8px] text-cyan-400/60 tracking-[4px]">// NEXUS</div>
          </div>
        </div>

        {/* Live telemetry */}
        <div className="hidden md:flex items-center gap-6 font-mono text-[9px] text-white/30 tracking-widest">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-cyan-400">{timeStr}</span>
          </div>
          <span>LAT {coordinates.x}°N</span>
          <span>LON {coordinates.y}°E</span>
          <span>ALT {coordinates.z}m</span>
          <span className="text-green-400">{fps}fps</span>
        </div>

        {/* Day/Night + Neural Sync */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <div className="hidden md:flex items-center gap-2">
            <span className="font-mono text-[8px] text-white/20 tracking-widest uppercase">Neural</span>
            <div className="w-20 h-1 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-1000"
                style={{ width: `${neuralSyncLevel}%` }}
              />
            </div>
            <span className="font-mono text-[8px] text-cyan-400">{neuralSyncLevel}%</span>
          </div>

          <button
            onClick={() => { setIsDayMode(!isDayMode); audioSynth.playClick(); }}
            className="p-2 rounded-lg border border-white/10 bg-black/40 backdrop-blur-sm text-white/50 hover:text-cyan-400 hover:border-cyan-400/30 transition-all cursor-none"
          >
            {isDayMode ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </div>

      {/* ── BOTTOM NAVIGATION HUD ─────────────────────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center pb-4 pointer-events-auto">

        {/* Active district label — desktop */}
        <div className="hidden md:flex items-center gap-2 mb-3 font-mono text-[9px] text-white/30 tracking-widest">
          <span className="text-[8px]">▶</span>
          <span style={{ color: activeNode.color }}>{activeNode.desc.toUpperCase()}</span>
          <span className="text-white/20">// {location.pathname === '/' ? 'ROOT' : location.pathname.toUpperCase().replace('/', '')}</span>
        </div>

        {/* Scrollable nav pill */}
        <div className="relative">
          {/* Glass backdrop */}
          <div className="bg-black/60 backdrop-blur-2xl border border-white/10 rounded-2xl px-3 py-2 shadow-[0_0_40px_rgba(0,0,0,0.8)] max-w-[calc(100vw-2rem)] overflow-x-auto hide-scrollbar">
            <div className="flex items-center gap-1">

              {NAV_NODES.map(node => {
                const Icon  = node.icon;
                const isActive  = location.pathname === node.path;
                const isPinging = pingNode === node.path;

                return (
                  <button
                    key={node.path}
                    onClick={() => handleNav(node.path)}
                    className={`relative group flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl cursor-none transition-all duration-200 min-w-[52px] ${
                      isActive
                        ? 'bg-white/10 border border-white/10'
                        : 'hover:bg-white/5 border border-transparent hover:border-white/5'
                    }`}
                    title={node.label}
                  >
                    {/* Active glow ring */}
                    {isActive && (
                      <div
                        className="absolute inset-0 rounded-xl opacity-20"
                        style={{ boxShadow: `inset 0 0 12px ${node.color}`, background: `${node.color}08` }}
                      />
                    )}

                    {/* Ping animation on nav */}
                    {isPinging && (
                      <div className="absolute inset-0 rounded-xl border animate-ping opacity-50" style={{ borderColor: node.color }} />
                    )}

                    {/* Icon */}
                    <Icon
                      size={16}
                      style={{ color: isActive ? node.color : undefined }}
                      className={`transition-colors ${!isActive && 'text-white/30 group-hover:text-white/60'}`}
                    />

                    {/* Label */}
                    <span
                      className="font-mono text-[8px] tracking-widest uppercase whitespace-nowrap transition-colors"
                      style={{ color: isActive ? node.color : undefined }}
                    >
                      <span className={!isActive ? 'text-white/25 group-hover:text-white/50' : ''}>
                        {node.label}
                      </span>
                    </span>

                    {/* Active bottom bar */}
                    {isActive && (
                      <div
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full"
                        style={{ background: node.color, boxShadow: `0 0 8px ${node.color}` }}
                      />
                    )}
                  </button>
                );
              })}

            </div>
          </div>
        </div>

        {/* Mission progress bar */}
        <div className="hidden md:flex items-center gap-3 mt-3 font-mono text-[8px] text-white/20 tracking-widest">
          <span>MISSION PROGRESS</span>
          <div className="w-32 h-0.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-1000"
              style={{ width: `${missionProgress}%` }}
            />
          </div>
          <span className="text-cyan-400">{missionProgress}%</span>
        </div>

      </div>

      {/* ── LEFT SIDE — SYSTEM STATUS (desktop only) ─────────────────────── */}
      <div className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 flex-col gap-2 font-mono text-[8px] text-white/20 tracking-widest">
        {[
          { label: 'SYS_STAT', val: systemStatus, color: 'text-green-400' },
          { label: 'NEURAL',   val: `${neuralSyncLevel}%`, color: 'text-cyan-400' },
          { label: 'UPTIME',   val: timeStr, color: 'text-white/40' },
        ].map(item => (
          <div key={item.label} className="flex flex-col gap-0.5">
            <span className="text-white/15">{item.label}</span>
            <span className={item.color}>{item.val}</span>
          </div>
        ))}
      </div>

      {/* ── RIGHT SIDE — COORD READOUT (desktop only) ────────────────────── */}
      <div className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 flex-col gap-2 font-mono text-[8px] text-white/20 tracking-widest text-right">
        {[
          { label: 'LAT', val: `${coordinates.x}°N` },
          { label: 'LON', val: `${coordinates.y}°E` },
          { label: 'ALT', val: `${coordinates.z}m` },
        ].map(item => (
          <div key={item.label} className="flex flex-col gap-0.5">
            <span className="text-white/15">{item.label}</span>
            <span className="text-white/40">{item.val}</span>
          </div>
        ))}
      </div>

    </div>
  );
}
