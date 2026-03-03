import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FinalSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const sliderRef = useRef(null);
  const [sliderValue, setSliderValue] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );

      // Content animation
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.2,
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 75%',
            end: 'top 45%',
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSliderChange = (e) => {
    const value = parseInt(e.target.value);
    setSliderValue(value);

    // Update section styles based on slider
    if (sectionRef.current) {
      const intensity = value / 100;

      // Background distortion
      sectionRef.current.style.background = `linear-gradient(135deg, 
        hsl(${220 + intensity * 30}, ${50 - intensity * 20}%, ${10 + intensity * 5}%),
        hsl(${260 + intensity * 30}, ${40 - intensity * 15}%, ${15 + intensity * 8}%),
        hsl(${220 + intensity * 40}, ${60 - intensity * 25}%, ${8 + intensity * 4}%)
      )`;

      // Glow effect
      sectionRef.current.style.boxShadow = `
        inset 0 0 ${50 * intensity}px rgba(0, 217, 255, ${0.1 * intensity}),
        inset 0 0 ${100 * intensity}px rgba(139, 92, 246, ${0.1 * intensity})
      `;

      // Filter distortion
      sectionRef.current.style.filter = `saturate(${1 + intensity * 0.5}) brightness(${1 + intensity * 0.3})`;
    }
  };

  const textLines = [
    'From fire to silicon.',
    'From instinct to intelligence.',
    '',
    'Technology has always reflected us.',
    '',
    'The question is no longer:',
    '"What can we build?"',
    '',
    'But:',
    '"What should we become?"',
  ];

  return (
    <section
      ref={sectionRef}
      id="final"
      className="final-section section transition-all duration-500"
      style={{
        background: 'linear-gradient(135deg, #0d0d1f 0%, #1a0a3a 50%, #0d0d1f 100%)',
      }}
    >
      <div className="section-container relative">
        {/* Title */}
        <motion.h1
          ref={titleRef}
          className="final-section h1 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          WHAT COMES NEXT?
        </motion.h1>

        {/* Content */}
        <motion.div
          ref={contentRef}
          className="final-section-content mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {textLines.map((line, idx) => (
            <motion.p
              key={idx}
              className={`final-section p mb-4 ${line === '' ? 'h-3' : ''}`}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
            >
              {line}
            </motion.p>
          ))}
        </motion.div>

        {/* Slider Container */}
        <motion.div
          className="slider-container"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <label className="slider-label">Move the Future Forward</label>
          <input
            ref={sliderRef}
            type="range"
            min="0"
            max="100"
            value={sliderValue}
            onChange={handleSliderChange}
            className="slider w-full"
          />
          <div className="text-cyan-400 font-mono text-sm mt-4 flex justify-between">
            <span>Present</span>
            <span>{sliderValue}%</span>
            <span>Future</span>
          </div>
        </motion.div>

        {/* Interactive Elements */}
        {sliderValue > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: sliderValue / 100 }}
            className="mt-16"
          >
            <div className="p-6 rounded-lg border-2 border-cyan-400/50 bg-cyan-400/5">
              <p className="font-mono text-cyan-400 text-sm leading-relaxed">
                <span className="text-green-400"># future = reality</span>
                <br />
                <span className="text-purple-400">The transformation has begun.</span>
                <br />
                <span className="text-blue-400">We are the architects of tomorrow.</span>
              </p>
            </div>
          </motion.div>
        )}

        {/* Decorative Background Effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          animate={{
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full blur-3xl"
              style={{
                width: `${200 + i * 100}px`,
                height: `${200 + i * 100}px`,
                background: i % 2 === 0 ? '#00D9FF' : '#8B5CF6',
                left: `${i * 20 + sliderValue * 0.3}%`,
                top: `${i * 15}%`,
              }}
              animate={{
                x: sliderValue > 0 ? [0, 20, 0] : [0, 0, 0],
                y: [0, 30, 0],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
