import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import Schedule from './components/Schedule';
import Contact from './components/Contact';
import Registration from './components/Registration';
import Gallery from './components/Gallery';
import Preloader from './components/Preloader';
import { COLLEGE_IMAGE } from './constants';

// Landing Page Composite Component
const LandingPage: React.FC = () => (
  <>
    <Hero />
    <About />
    <Events />
    <Schedule />
    
    {/* Sponsors Ticker */}
    <section className="py-10 bg-black/80 border-y border-white/5 overflow-hidden backdrop-blur-sm">
       <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-gray-500 text-sm mb-6 uppercase tracking-widest">Sponsored By</p>
          <div className="flex justify-center space-x-12 opacity-50 grayscale hover:grayscale-0 transition-all">
             {/* Placeholders for logos */}
             <div className="text-2xl font-orbitron font-bold text-white">MED<span className="text-neon-cyan">TECH</span></div>
             <div className="text-2xl font-orbitron font-bold text-white">BIO<span className="text-neon-green">LABS</span></div>
             <div className="text-2xl font-orbitron font-bold text-white">FUTURE<span className="text-neon-violet">CARE</span></div>
          </div>
       </div>
    </section>

    <Contact />
  </>
);

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Simulate asset loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  if (loading) {
    return <Preloader />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-dark-900 text-white font-sans selection:bg-neon-cyan selection:text-black relative">
        {/* Global Fixed Background */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <img 
            src={COLLEGE_IMAGE} 
            alt="Background" 
            className="w-full h-full object-cover opacity-20" 
          />
          {/* Gradient Overlay to blend image with dark theme */}
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/90 via-dark-900/60 to-dark-900/90" />
        </div>

        {/* Background Audio Mockup */}
        <audio ref={audioRef} loop src="https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3" />

        <div className="relative z-10">
          <Navbar isMusicPlaying={isMusicPlaying} toggleMusic={toggleMusic} />

          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </div>

        {/* Floating Icons Background - enhanced z-index to be above bg but below content if needed, or just z-0 with content z-10 */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
             <div className="absolute top-20 left-10 text-white/5 animate-float" style={{ animationDelay: '0s' }}>
                 <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.3.3 0 1 0 .2.3V4a1 1 0 0 1 1 1v5a5 5 0 0 1-5 5v0a5 5 0 0 1-5-5V5a1 1 0 0 1 1-1h.8z"/><path d="M8 15v6"/><path d="M5 21h6"/></svg>
             </div>
             <div className="absolute bottom-40 right-10 text-white/5 animate-float" style={{ animationDelay: '2s' }}>
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
             </div>
        </div>
      </div>
    </Router>
  );
};

export default App;