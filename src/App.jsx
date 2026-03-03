import React, { useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StoneAge from './components/StoneAge';
import Industrial from './components/Industrial';
import Digital from './components/Digital';
import AIFuture from './components/AIFuture';
import FinalSection from './components/FinalSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // GSAP ScrollTrigger refresh on load
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="relative overflow-x-hidden bg-ai-dark">
      {/* Navbar */}
      <Navbar />

      {/* Sections */}
      <Hero />
      <StoneAge />
      <Industrial />
      <Digital />
      <AIFuture />
      <FinalSection />

      {/* Footer */}
      <footer className="py-12 px-8 bg-black/50 border-t border-cyan-400/20 text-center">
        <p className="text-gray-400 font-mono text-sm">
          © 2026 Evolution of Technology. A journey through human innovation.
        </p>
      </footer>
    </div>
  );
}
