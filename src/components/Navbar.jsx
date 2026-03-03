import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(scrollPercent);

      // Determine active section
      const sections = ['hero', 'stone-age', 'industrial', 'digital', 'ai-future', 'final'];
      for (let section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'hero', label: 'Evolution' },
    { id: 'stone-age', label: 'Stone Age' },
    { id: 'industrial', label: 'Industrial' },
    { id: 'digital', label: 'Digital' },
    { id: 'ai-future', label: 'AI Future' },
    { id: 'final', label: 'Future' },
  ];

  return (
    <>
      {/* Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 z-50 transition-all duration-300"
        style={{
          background: `linear-gradient(90deg, #00D9FF, #8B5CF6, #00D9FF)`,
          width: `${scrollProgress}%`,
        }}
      />

      {/* Navbar */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="fixed top-0 left-0 right-0 z-40 pt-8 px-8 backdrop-blur-md bg-black/20"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer"
            onClick={() => scrollToSection('hero')}
          >
            <h1 className="font-bold text-xl md:text-2xl bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              ∞ EVOLUTION
            </h1>
          </motion.div>

          {/* Nav Links */}
          <div className="hidden md:flex gap-8 items-center">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`text-sm font-medium transition-all duration-300 ${
                  activeSection === item.id
                    ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1'
                    : 'text-gray-300 hover:text-cyan-400'
                }`}
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          {/* Mobile Menu Indicator */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="md:hidden flex flex-col gap-2 cursor-pointer"
          >
            <div className="w-6 h-0.5 bg-cyan-400" />
            <div className="w-6 h-0.5 bg-cyan-400" />
            <div className="w-6 h-0.5 bg-cyan-400" />
          </motion.div>
        </div>
      </motion.nav>
    </>
  );
}
