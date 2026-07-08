import React, { useEffect } from 'react';
import Lenis from 'lenis';
import TechfestCommandCenter from '../three/TechfestCommandCenter';
import GlobalOverlays from '../ui/GlobalOverlays';
import CommandCenterHUD from '../ui/CommandCenterHUD';
import ProgressBar from '../ui/ProgressBar';
import { useLocation } from 'react-router-dom';

export default function RootLayout({ children }) {
  const location = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Ensure scroll is at top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      {/* Scroll Progress Indicator Bar at very top */}
      <ProgressBar />

      {/* 3D Command Center Background Layer */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <TechfestCommandCenter />
      </div>
      
      {/* Global Overlays (Cursor, Orb, Matrix, Scanlines) */}
      <div className="fixed inset-0 z-[100] pointer-events-none">
        <GlobalOverlays />
      </div>

      {/* Holographic Navigation HUD Command System */}
      <div className="fixed inset-0 z-30 pointer-events-none">
        <CommandCenterHUD />
      </div>
      
      {/* Main Page HTML Overlay Content */}
      <main className="relative z-10 w-full min-h-screen">
        {children}
      </main>
    </div>
  );
}
