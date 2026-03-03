import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StoneAge() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);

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
          duration: 1.2,
          delay: 0.2,
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 75%',
            end: 'top 45%',
            scrub: 1,
          },
        }
      );

      // Parallax background
      gsap.to(sectionRef.current, {
        backgroundPosition: '0% 50px',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const textLines = [
    'Long before machines and electricity, humanity relied on instinct.',
    '',
    'Stone tools were our first innovation.',
    'Fire was our first breakthrough.',
    'Language became our first network.',
    '',
    'Technology in this era was not convenience —',
    'it was survival.',
    '',
    'Every sharpened rock meant food.',
    'Every flame meant warmth.',
    'Every cave drawing meant memory.',
    '',
    'This was the birth of invention.',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const lineVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="stone-age"
      className="stone-age section"
      style={{ backgroundPosition: '0% 0%' }}
    >
      <div className="section-container relative">
        {/* Floating Dust Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white/30"
              animate={{
                y: [-10, -window.innerHeight],
                x: [0, Math.sin(i) * 20],
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: 8 + i * 0.5,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: '0%',
              }}
            />
          ))}
        </div>

        {/* Title */}
        <motion.h1
          ref={titleRef}
          className="stone-age h1 mb-12 font-stone"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          THE FIRST TOOL
        </motion.h1>

        {/* Content */}
        <motion.div
          ref={contentRef}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="font-stone"
        >
          {textLines.map((line, idx) => (
            <motion.p
              key={idx}
              variants={lineVariants}
              className={`stone-age p mb-3 font-stone ${
                line === '' ? 'h-2' : ''
              }`}
            >
              {line}
            </motion.p>
          ))}
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          className="absolute bottom-20 right-10 text-6xl opacity-10"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          🔥
        </motion.div>

        <motion.div
          className="absolute top-32 right-20 text-5xl opacity-15"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          🪨
        </motion.div>
      </div>
    </section>
  );
}
