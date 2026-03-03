import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Industrial() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const headlineRef = useRef(null);
  const contentRef = useRef(null);
  const gearRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50, x: -30 },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 1,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );

      // Headline animation
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, scaleY: 0 },
        {
          opacity: 1,
          scaleY: 1,
          duration: 0.8,
          delay: 0.2,
          scrollTrigger: {
            trigger: headlineRef.current,
            start: 'top 75%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );

      // Content lines animation
      const lines = contentRef.current.querySelectorAll('p');
      lines.forEach((line, idx) => {
        gsap.fromTo(
          line,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            delay: idx * 0.05,
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 70%',
              end: 'top 40%',
              scrub: 1,
            },
          }
        );
      });

      // Gear rotation
      gsap.to(gearRef.current, {
        rotation: 360,
        duration: 8,
        repeat: -1,
        ease: 'none',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const textLines = [
    'The 18th century changed everything.',
    '',
    'Steam engines roared.',
    'Factories rose.',
    'Cities expanded.',
    '',
    'Human strength was no longer the limit.',
    '',
    'Coal powered engines.',
    'Steel shaped skylines.',
    'The printing press accelerated knowledge.',
    '',
    'Mass production reshaped society.',
    'Time became structured.',
    'Work became mechanized.',
    '',
    'Technology no longer helped survival.',
    'It powered progress.',
  ];

  return (
    <section
      ref={sectionRef}
      id="industrial"
      className="industrial section relative"
    >
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              'linear-gradient(90deg, #D4AF37 1px, transparent 1px), linear-gradient(#D4AF37 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="section-container relative">
        {/* Decorative Gear */}
        <motion.div
          ref={gearRef}
          className="absolute top-20 right-10 text-7xl opacity-20 pointer-events-none"
          style={{ transformOrigin: 'center center' }}
        >
          ⚙️
        </motion.div>

        {/* Title */}
        <motion.h1
          ref={titleRef}
          className="industrial h1 mb-2"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          THE AGE OF MACHINES
        </motion.h1>

        {/* Headline */}
        <motion.h2
          ref={headlineRef}
          className="industrial-headline"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Machines Redefine the Future of Civilization
        </motion.h2>

        {/* Content */}
        <motion.div
          ref={contentRef}
          className="industrial-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {textLines.map((line, idx) => (
            <motion.p
              key={idx}
              className={`industrial p mb-4 ${line === '' ? 'h-2' : ''}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
            >
              {line}
            </motion.p>
          ))}
        </motion.div>

        {/* Decorative Line Elements */}
        <motion.div
          className="absolute bottom-32 left-0 h-px bg-gradient-to-r from-transparent via-yellow-600 to-transparent w-1/3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          transition={{ duration: 1, delay: 0.5 }}
        />

        <motion.div
          className="absolute bottom-16 right-0 h-px bg-gradient-to-r from-transparent via-yellow-600 to-transparent w-1/3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          transition={{ duration: 1, delay: 0.7 }}
        />
      </div>
    </section>
  );
}
