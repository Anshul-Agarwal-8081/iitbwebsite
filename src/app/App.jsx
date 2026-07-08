import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SystemProvider } from '../contexts/SystemContext';
import RootLayout from '../components/layout/RootLayout';

// Lazy-load all pages for code splitting & performance
const Home         = lazy(() => import('../pages/Home'));
const About        = lazy(() => import('../pages/About'));
const TechDomains  = lazy(() => import('../pages/TechDomains'));
const Events       = lazy(() => import('../pages/Events'));
const Workshops    = lazy(() => import('../pages/Workshops'));
const Competitions = lazy(() => import('../pages/Competitions'));
const TechExpo     = lazy(() => import('../pages/TechExpo'));
const Speakers     = lazy(() => import('../pages/Speakers'));
const Schedule     = lazy(() => import('../pages/Schedule'));
const Accommodation= lazy(() => import('../pages/Accommodation'));
const Gallery      = lazy(() => import('../pages/Gallery'));
const FAQ          = lazy(() => import('../pages/FAQ'));
const Contact      = lazy(() => import('../pages/Contact'));

// Minimal fallback while lazy page loads
function PageFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
        <span className="font-mono text-[10px] tracking-widest text-white/30 uppercase">Loading district...</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <SystemProvider>
      <Router>
        <RootLayout>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/"              element={<Home />} />
              <Route path="/about"         element={<About />} />
              <Route path="/domains"       element={<TechDomains />} />
              <Route path="/events"        element={<Events />} />
              <Route path="/workshops"     element={<Workshops />} />
              <Route path="/competitions"  element={<Competitions />} />
              <Route path="/expo"          element={<TechExpo />} />
              <Route path="/speakers"      element={<Speakers />} />
              <Route path="/schedule"      element={<Schedule />} />
              <Route path="/accommodation" element={<Accommodation />} />
              <Route path="/gallery"       element={<Gallery />} />
              <Route path="/faq"           element={<FAQ />} />
              <Route path="/contact"       element={<Contact />} />
            </Routes>
          </Suspense>
        </RootLayout>
      </Router>
    </SystemProvider>
  );
}
