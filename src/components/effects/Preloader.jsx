import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import audioSynth from '../../utils/audioSynth';
import { useSystem } from '../../contexts/SystemContext';

export default function Preloader({ onComplete }) {
  const { setSystemStatus, setNeuralSyncLevel, isAudioMuted } = useSystem();
  const canvasRef = useRef(null);
  
  // Loading state machine: 'boot' | 'pulse' | 'neural' | 'portal' | 'complete'
  const [stage, setStage] = useState('boot');
  const [loadPercent, setLoadPercent] = useState(0);
  const [terminalLogs, setTerminalLogs] = useState([]);
  
  const logQueue = [
    '> INITIATING COROTATION SECTORS...',
    '> ESTABLISHING QUANTUM MESH TUNNEL...',
    '> SYNAPSE MATRIX SYNCHRONIZED [OK]',
    '> LOADING NEXUS 3D DATABASE...',
    '> MOUNTING DYNAMIC GEOMETRIES...',
    '> COUPLING HUD OVERLAYS...',
    '> PORTAL CORE READY'
  ];

  // 1. Terminal log addition & percent ticker
  useEffect(() => {
    setSystemStatus('BOOTING');
    
    // Add initial logs
    setTerminalLogs(['> OS BOOT: TECHFEST V12.0', '> SYSTEM LEVEL DIAGNOSTICS...']);
    
    const interval = 2500 / 100; // Total 2.5 seconds for boot stage
    let percent = 0;
    
    const ticker = setInterval(() => {
      percent += 1;
      setLoadPercent(percent);
      setNeuralSyncLevel(percent);

      // Add a log periodically based on percentage thresholds
      const logIndex = Math.floor((percent / 100) * logQueue.length);
      if (percent % 15 === 0 && logQueue[logIndex]) {
        setTerminalLogs(prev => [...prev, logQueue[logIndex]]);
      }

      if (percent >= 100) {
        clearInterval(ticker);
        
        // Move to Pulse Stage
        setStage('pulse');
        setSystemStatus('CALIBRATING');
        
        // Trigger Audio diagnostics boot sequence
        audioSynth.playBoot();
        
        // Wait for pulse flash, then transition to Neural mesh stage
        setTimeout(() => {
          setStage('neural');
          
          // Neural mesh active for 1.8 seconds, then open Portal
          setTimeout(() => {
            setStage('portal');
            
            // Portal active for 1.5 seconds, then finish
            setTimeout(() => {
              setStage('complete');
              setSystemStatus('ONLINE');
              if (onComplete) onComplete();
            }, 1500);
          }, 1800);
        }, 800);
      }
    }, interval);

    return () => clearInterval(ticker);
  }, []);

  // 2. Canvas-based visuals (Grid scan, Constellation network, Portal tunnel)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Resize handler
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes for Neural stage
    const particles = [];
    const particleCount = 70;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        radius: Math.random() * 2 + 1,
      });
    }

    let scanY = 0;
    let portalScale = 0;
    let rotationAngle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (stage === 'boot') {
        // Draw grid lines
        ctx.strokeStyle = 'rgba(0, 243, 255, 0.05)';
        ctx.lineWidth = 1;
        
        // Vertical lines
        const step = 40;
        for (let x = 0; x < width; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        // Horizontal lines
        for (let y = 0; y < height; y += step) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }

        // Draw scan sweep line
        ctx.strokeStyle = 'rgba(0, 243, 255, 0.3)';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#00f3ff';
        ctx.shadowBlur = 15;
        ctx.beginPath();
        ctx.moveTo(0, scanY);
        ctx.lineTo(width, scanY);
        ctx.stroke();
        ctx.shadowBlur = 0; // Reset shadow

        scanY = (scanY + 6) % height;
      } 
      
      else if (stage === 'pulse') {
        // Draw centered expanding energy rings
        const maxRadius = Math.max(width, height) * 0.6;
        const currentRadius = maxRadius * (loadPercent / 100); // Expanding ring
        
        ctx.strokeStyle = 'rgba(139, 0, 255, 0.4)';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#8b00ff';
        ctx.shadowBlur = 20;
        ctx.beginPath();
        ctx.arc(width / 2, height / 2, currentRadius % maxRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.shadowBlur = 0;
      } 
      
      else if (stage === 'neural') {
        // Constellation nodes + connection lines
        ctx.fillStyle = '#00f3ff';
        ctx.strokeStyle = 'rgba(0, 243, 255, 0.15)';
        ctx.lineWidth = 1;

        // Draw links
        for (let i = 0; i < particleCount; i++) {
          const p1 = particles[i];
          // Drift position
          p1.x += p1.vx;
          p1.y += p1.vy;
          if (p1.x < 0 || p1.x > width) p1.vx *= -1;
          if (p1.y < 0 || p1.y > height) p1.vy *= -1;

          // Draw node
          ctx.beginPath();
          ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
          ctx.fill();

          // Connect nearby nodes
          for (let j = i + 1; j < particleCount; j++) {
            const p2 = particles[j];
            const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
            if (dist < 120) {
              const alpha = (120 - dist) / 120;
              ctx.strokeStyle = `rgba(0, 243, 255, ${alpha * 0.25})`;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      } 
      
      else if (stage === 'portal') {
        // Swirling 3D vortex portal
        rotationAngle += 0.05;
        portalScale += 0.04;

        ctx.strokeStyle = 'rgba(139, 0, 255, 0.4)';
        ctx.shadowColor = '#00f3ff';
        ctx.lineWidth = 2.5;

        const maxRings = 16;
        for (let i = 0; i < maxRings; i++) {
          const ringRad = 15 * i * portalScale;
          const localRot = rotationAngle + (i * 0.1);
          
          ctx.strokeStyle = i % 2 === 0 ? 'rgba(0, 243, 255, 0.4)' : 'rgba(139, 0, 255, 0.4)';
          ctx.shadowBlur = 10 + i * 2;
          
          ctx.beginPath();
          // Draw elliptical ring with rotation
          ctx.ellipse(
            width / 2,
            height / 2,
            ringRad,
            ringRad * 0.6,
            localRot,
            0,
            Math.PI * 2
          );
          ctx.stroke();
        }
        ctx.shadowBlur = 0;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [stage]);

  return (
    <AnimatePresence>
      {stage !== 'complete' && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#020205] cursor-none"
        >
          {/* Overlay canvas for grid scan and constellations */}
          <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

          {/* Flash Overlay for Energy Pulse */}
          {stage === 'pulse' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="absolute inset-0 bg-white z-10 pointer-events-none"
            />
          )}

          {/* Holographic readout contents (only in boot stage) */}
          {stage === 'boot' && (
            <div className="relative z-20 flex flex-col items-center text-center max-w-sm px-6">
              {/* Spinning circular HUD logo */}
              <div className="relative w-24 h-24 mb-8">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400 animate-[spin_10s_linear_infinite]" />
                <div className="absolute inset-2 rounded-full border border-purple-500 border-t-transparent animate-[spin_3s_linear_infinite_reverse]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display font-bold text-lg tracking-widest text-cyan-400 drop-shadow-[0_0_8px_rgba(0,243,255,0.4)]">
                    NXS
                  </span>
                </div>
              </div>

              {/* Progress Ticker */}
              <div className="font-mono text-xs tracking-[4px] text-cyan-400 mb-2">
                SYSTEM BOOTING...
              </div>
              <div className="w-64 h-1 bg-white/5 border border-white/10 rounded-full overflow-hidden mb-3">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_8px_#00f3ff] transition-all duration-75"
                  style={{ width: `${loadPercent}%` }}
                />
              </div>
              <div className="flex justify-between w-64 font-mono text-[10px] text-neutral-500 mb-6">
                <span>SYNC_RATE</span>
                <span className="text-white font-bold">{loadPercent}%</span>
              </div>

              {/* Console Diagnostic Logs */}
              <div className="w-72 h-20 overflow-hidden text-left font-mono text-[9px] text-neutral-400 leading-normal border border-white/5 bg-black/40 backdrop-blur-md p-3 rounded-md">
                {terminalLogs.slice(-3).map((log, i) => (
                  <div key={i} className="truncate">{log}</div>
                ))}
              </div>
            </div>
          )}

          {/* Fade transition indicator for stage progression */}
          {stage === 'neural' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative z-20 text-center font-mono text-xs tracking-[6px] text-cyan-400"
            >
              NEURAL CONNECTIVITY ESTABLISHED
            </motion.div>
          )}

          {stage === 'portal' && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.1, opacity: 1 }}
              className="relative z-20 text-center font-display text-2xl font-bold tracking-[8px] text-purple-400 uppercase"
            >
              Entering Nexus...
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
