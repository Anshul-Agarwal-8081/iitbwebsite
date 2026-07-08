import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import audioSynth from '../utils/audioSynth';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ_DATA = [
  {
    q: 'What is TECHFEST // NEXUS?',
    a: 'NEXUS is the official immersive digital identity for IIT Bombay Techfest — Asia\'s largest science and technology festival. The NEXUS platform presents the entire festival as an interactive 3D digital city you can explore from your browser.'
  },
  {
    q: 'Who can participate in Techfest events?',
    a: 'Techfest is open to undergraduate, postgraduate, and doctoral students from any college or university worldwide. Some workshops may have specific prerequisites mentioned in their detail pages.'
  },
  {
    q: 'How do I register for events and workshops?',
    a: 'Navigate to the Events or Workshops page using the Command Center HUD (bottom navigation). Each listing has a registration terminal. Click "Initialize Sync Protocol" or "Secure Lab Space" to register for a specific event.'
  },
  {
    q: 'Is on-campus accommodation available?',
    a: 'Yes — IIT Bombay provides designated on-campus hostel accommodation for outstation participants on a first-come, first-served basis. Visit the Accommodation page and click the "Hostel Block" node on the campus map for details.'
  },
  {
    q: 'What is the event fee structure?',
    a: 'Registration for most competitions is free. Select premium workshops may have a nominal material fee (₹200–₹500). All keynote sessions and the Tech Expo are free to attend for all registered participants.'
  },
  {
    q: 'How do team registrations work?',
    a: 'Team size varies per event — check each event card for the required team composition. One team member registers as team leader and provides all member details. Partial teams are accepted for most events.'
  },
  {
    q: 'What is the Easter Egg?',
    a: 'Try typing "TECHFEST" anywhere on the website (keyboard only). Something unexpected will happen 🔮. Your mission progress tracker in the Command Center HUD also unlocks a special reward at 100%.'
  },
  {
    q: 'Is NEXUS mobile-friendly?',
    a: 'Yes — while the full 3D experience is best enjoyed on desktop, NEXUS is fully responsive across all screen sizes. The Command Center HUD adapts to mobile and tablet viewports.'
  },
  {
    q: 'How do I contact the organizing team?',
    a: 'Visit the Contact page accessible via the HUD. You can submit a transmission via the contact form, reach us at contact@techfest.org, or call +91 22 2572 2000 during office hours.'
  }
];

function FaqItem({ item, index }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`border rounded-xl overflow-hidden transition-all duration-300 ${
        isOpen ? 'border-cyan-400/30 shadow-[0_0_20px_rgba(0,243,255,0.06)]' : 'border-white/5'
      }`}
    >
      <button
        onClick={() => { audioSynth.playClick(); setIsOpen(!isOpen); }}
        className="w-full flex items-center justify-between gap-4 p-5 bg-neutral-900/30 hover:bg-white/5 transition-colors text-left cursor-none"
      >
        <div className="flex items-center gap-3">
          <span className={`font-mono text-[9px] shrink-0 transition-colors ${isOpen ? 'text-cyan-400' : 'text-white/20'}`}>
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="font-display text-sm font-bold uppercase tracking-wide text-white leading-snug">
            {item.q}
          </span>
        </div>
        <ChevronDown
          size={16}
          className={`shrink-0 text-white/40 transition-transform duration-300 ${isOpen ? 'rotate-180 text-cyan-400' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-2 border-t border-white/5 bg-black/20">
              <p className="text-sm text-neutral-400 leading-relaxed font-light pl-9">
                {item.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openCount, setOpenCount] = useState(0);

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 md:px-20 text-white relative z-10">
      <div className="max-w-3xl mx-auto flex flex-col gap-10">

        {/* Header */}
        <div className="border-b border-white/10 pb-6 text-center">
          <div className="font-mono text-[10px] tracking-[6px] text-cyan-400 uppercase mb-2">HELPDESK PROTOCOLS</div>
          <h1 className="font-display text-4xl md:text-5xl font-black uppercase tracking-wide">FAQ</h1>
          <p className="text-neutral-400 text-sm mt-3 font-light max-w-lg mx-auto">
            Frequently asked questions about NEXUS, Techfest, registration, and campus logistics.
          </p>
        </div>

        {/* FAQ Icon decoration */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl border border-cyan-400/30 bg-cyan-400/5 flex items-center justify-center shadow-[0_0_20px_rgba(0,243,255,0.1)]">
              <HelpCircle size={28} className="text-cyan-400" />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cyan-400 animate-ping opacity-60" />
          </div>
        </div>

        {/* FAQ Items */}
        <div className="flex flex-col gap-3">
          {FAQ_DATA.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
            >
              <FaqItem item={item} index={idx} />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-6 border-t border-white/5 pt-8">
          <p className="text-sm text-neutral-500 font-light mb-4">
            Didn't find your answer? Send a direct transmission.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-cyan-400/30 text-cyan-400 font-mono text-xs tracking-widest uppercase rounded-full hover:bg-cyan-400/5 transition-all cursor-none"
          >
            OPEN TRANSMISSION TERMINAL →
          </a>
        </div>

      </div>
    </div>
  );
}
