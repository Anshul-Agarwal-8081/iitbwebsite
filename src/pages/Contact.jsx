import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import MagneticButton from '../components/ui/MagneticButton';
import audioSynth from '../utils/audioSynth';
import { Mail, Phone, MapPin, Send, Globe, Share2, ExternalLink, AtSign } from 'lucide-react';

function InteractiveGlobe() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let rotation = 0;

    const resize = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Generate lat/lon grid points
    const latLines = 10;
    const lonLines = 18;
    const R = Math.min(canvas.width, canvas.height) * 0.36;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      rotation += 0.004;

      // Draw longitude arcs
      for (let i = 0; i < lonLines; i++) {
        const lon = (i / lonLines) * Math.PI * 2 + rotation;
        ctx.beginPath();
        for (let j = 0; j <= 60; j++) {
          const lat = (j / 60) * Math.PI - Math.PI / 2;
          const x = cx + R * Math.cos(lat) * Math.sin(lon);
          const y = cy + R * Math.sin(lat);
          const z = Math.cos(lat) * Math.cos(lon);
          const alpha = Math.max(0, z) * 0.25 + 0.05;
          ctx.strokeStyle = `rgba(0, 243, 255, ${alpha})`;
          if (j === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Draw latitude rings
      for (let i = 1; i < latLines; i++) {
        const lat = (i / latLines) * Math.PI - Math.PI / 2;
        ctx.beginPath();
        const ringR = R * Math.cos(lat);
        const ringY = cy + R * Math.sin(lat);
        ctx.ellipse(cx, ringY, ringR, ringR * 0.12, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(139, 0, 255, 0.12)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Glowing equator
      ctx.beginPath();
      ctx.ellipse(cx, cy, R, R * 0.12, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 243, 255, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = '#00f3ff';
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Outer glow ring
      ctx.beginPath();
      ctx.arc(cx, cy, R + 6, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 243, 255, 0.08)';
      ctx.lineWidth = 12;
      ctx.stroke();

      // IIT Bombay location dot (~Mumbai coordinates)
      const mumbaiLat = 0.332; // rad
      const mumbaiLon = 1.285 + rotation; // rad
      const dotX = cx + R * Math.cos(mumbaiLat) * Math.sin(mumbaiLon);
      const dotY = cy + R * Math.sin(mumbaiLat);
      const dotZ = Math.cos(mumbaiLat) * Math.cos(mumbaiLon);
      if (dotZ > 0) {
        ctx.beginPath();
        ctx.arc(dotX, dotY, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#ff007f';
        ctx.shadowColor = '#ff007f';
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
        // Pulse ring
        ctx.beginPath();
        ctx.arc(dotX, dotY, 10 + Math.sin(Date.now() * 0.005) * 4, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 0, 127, 0.4)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };

    function handleResize() { resize(); }
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'NAME_REQUIRED';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'INVALID_EMAIL';
    if (!formData.message.trim()) newErrors.message = 'MESSAGE_REQUIRED';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    audioSynth.playTransition();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  const socials = [
    { icon: Globe,       label: 'Website',    href: 'https://techfest.org' },
    { icon: Share2,      label: 'Social',     href: 'https://twitter.com/techfest_iitb' },
    { icon: AtSign,      label: 'Instagram',  href: 'https://instagram.com/techfest_iitb' },
    { icon: ExternalLink,label: 'LinkedIn',   href: 'https://linkedin.com/company/techfest-iit-bombay' },
  ];

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-20 text-white relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">

        {/* Header */}
        <div className="border-b border-white/10 pb-6 text-center md:text-left">
          <div className="font-mono text-[10px] tracking-[6px] text-cyan-400 uppercase mb-2">TRANSMISSION TERMINAL</div>
          <h1 className="font-display text-4xl md:text-5xl font-black uppercase tracking-wide">Contact Nexus</h1>
          <p className="text-neutral-400 text-sm mt-2 font-light max-w-xl">
            Establish a communication link with the NEXUS operations team. All transmissions are encrypted and responded to within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Globe + Coordinates */}
          <div className="flex flex-col gap-6">
            {/* Interactive rotating globe */}
            <div className="relative w-full rounded-2xl border border-white/10 overflow-hidden bg-[#020510]" style={{ aspectRatio: '1/1', maxHeight: '380px' }}>
              <InteractiveGlobe />
              {/* Coordinate readout overlay */}
              <div className="absolute bottom-4 left-4 font-mono text-[9px] text-white/40">
                <div>LOC: 19.1334° N, 72.9133° E</div>
                <div className="text-cyan-400">IITB NEXUS // MUMBAI</div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="grid grid-cols-1 gap-3">
              {[
                { icon: Mail, label: 'EMAIL CHANNEL', val: 'contact@techfest.org', color: 'text-cyan-400' },
                { icon: Phone, label: 'COMMS LINE', val: '+91 22 2572 2000', color: 'text-purple-400' },
                { icon: MapPin, label: 'COORDINATES', val: 'IIT Bombay, Powai, Mumbai 400076', color: 'text-pink-400' },
              ].map(item => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-4 bg-neutral-900/30 border border-white/5 p-4 rounded-xl">
                    <div className="p-2 rounded-lg border border-white/5 bg-white/5">
                      <Icon size={16} className={item.color} />
                    </div>
                    <div>
                      <p className="font-mono text-[9px] text-white/30 uppercase tracking-widest">{item.label}</p>
                      <p className="font-mono text-[11px] text-white">{item.val}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social Links */}
            <div>
              <p className="font-mono text-[9px] text-white/30 uppercase tracking-widest mb-3">NETWORK CHANNELS</p>
              <div className="flex gap-3">
                {socials.map(s => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl border border-white/5 bg-neutral-900/40 text-neutral-500 hover:text-cyan-400 hover:border-cyan-400/30 transition-all cursor-none"
                      title={s.label}
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <GlassCard glowColor="cyan" className="p-8">
              {!submitted ? (
                <>
                  <h2 className="font-display text-lg uppercase tracking-widest text-cyan-400 border-b border-cyan-400/20 pb-3 mb-6">
                    INITIALIZE TRANSMISSION
                  </h2>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {[
                      { id: 'name', label: 'CALLSIGN', type: 'text', placeholder: 'Your Name' },
                      { id: 'email', label: 'COMM_FREQ', type: 'email', placeholder: 'email@domain.com' },
                      { id: 'subject', label: 'SUBJECT_VECTOR', type: 'text', placeholder: 'Message subject' },
                    ].map(field => (
                      <div key={field.id}>
                        <label className="font-mono text-[9px] tracking-widest text-white/40 uppercase block mb-1.5">
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          value={formData[field.id]}
                          onChange={e => setFormData({ ...formData, [field.id]: e.target.value })}
                          placeholder={field.placeholder}
                          className={`w-full bg-neutral-950/60 border rounded-xl px-4 py-3 font-mono text-xs text-white placeholder-white/20 outline-none transition-colors cursor-none ${
                            errors[field.id] ? 'border-red-500/50' : 'border-white/10 focus:border-cyan-400/40'
                          }`}
                        />
                        {errors[field.id] && (
                          <p className="font-mono text-[8px] text-red-400 mt-1">{errors[field.id]}</p>
                        )}
                      </div>
                    ))}

                    <div>
                      <label className="font-mono text-[9px] tracking-widest text-white/40 uppercase block mb-1.5">
                        MESSAGE_DATA
                      </label>
                      <textarea
                        rows={5}
                        value={formData.message}
                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Write your message..."
                        className={`w-full bg-neutral-950/60 border rounded-xl px-4 py-3 font-mono text-xs text-white placeholder-white/20 outline-none transition-colors resize-none cursor-none ${
                          errors.message ? 'border-red-500/50' : 'border-white/10 focus:border-cyan-400/40'
                        }`}
                      />
                      {errors.message && (
                        <p className="font-mono text-[8px] text-red-400 mt-1">{errors.message}</p>
                      )}
                    </div>

                    <MagneticButton className="w-full">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-400 to-purple-500 text-black py-3.5 rounded-xl font-mono font-bold text-xs tracking-widest uppercase cursor-none shadow-[0_0_25px_rgba(0,243,255,0.3)] hover:brightness-110 disabled:opacity-60 transition-all"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="w-3 h-3 border-2 border-black/40 border-t-black rounded-full animate-spin" />
                            <span>TRANSMITTING...</span>
                          </>
                        ) : (
                          <>
                            <Send size={14} />
                            <span>SEND TRANSMISSION</span>
                          </>
                        )}
                      </button>
                    </MagneticButton>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center gap-4"
                >
                  <div className="w-16 h-16 rounded-full border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(0,243,255,0.3)]">
                    <Send size={24} className="text-cyan-400" />
                  </div>
                  <h3 className="font-display text-lg uppercase tracking-widest text-white">Transmission Sent</h3>
                  <p className="text-sm text-neutral-400 font-light max-w-xs">
                    Your message has been received at the NEXUS command node. Expect a reply within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }); }}
                    className="font-mono text-[10px] text-cyan-400 border border-cyan-400/20 px-4 py-2 rounded-full cursor-none hover:bg-cyan-400/5 transition-colors mt-2"
                  >
                    SEND ANOTHER
                  </button>
                </motion.div>
              )}
            </GlassCard>
          </div>

        </div>
      </div>
    </div>
  );
}
