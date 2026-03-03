import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

export default function Hero() {
  useEffect(() => {
    // Animated gradient background
    const gradient = document.querySelector('#hero-gradient');
    if (gradient) {
      gsap.to(gradient, {
        backgroundPosition: '200% center',
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Gradient Background */}
      <div
        id="hero-gradient"
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(-45deg, #0a0e27, #1a0f3a, #0d1f2d, #0a0e27)',
          backgroundSize: '200% 200%',
          backgroundPosition: '0% center',
        }}
      />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden z-1">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl opacity-10"
            style={{
              width: `${300 + i * 100}px`,
              height: `${300 + i * 100}px`,
              background: i % 2 === 0 ? '#00D9FF' : '#8B5CF6',
              left: `${i * 20}%`,
              top: `${i * 15}%`,
            }}
            animate={{
              y: [0, 50, 0],
              x: [0, 30, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="font-bold text-5xl md:text-7xl lg:text-8xl mb-6"
          style={{
            background: 'linear-gradient(135deg, #00D9FF, #8B5CF6, #00FF88)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 0 20px rgba(0, 217, 255, 0.3))',
          }}
        >
          EVOLUTION OF TECHNOLOGY
        </motion.h1>

        {/* Divider */}
        <motion.div
          variants={itemVariants}
          className="w-24 h-1 mx-auto mb-8 bg-gradient-to-r from-cyan-400 to-purple-500"
        />

        {/* Subheading */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-2xl text-gray-300 leading-relaxed mb-16"
        >
          From Fire to Artificial Intelligence — Humanity's Greatest Transformation
        </motion.p>

        {/* CTA Button */}
        <motion.button
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() =>
            document.getElementById('stone-age').scrollIntoView({ behavior: 'smooth' })
          }
          className="px-8 py-4 bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold rounded-full relative overflow-hidden group"
        >
          <span className="relative z-10">Begin the Journey</span>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.button>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-cyan-400 font-mono">Scroll to explore</p>
          <svg
            className="w-6 h-6 text-cyan-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
