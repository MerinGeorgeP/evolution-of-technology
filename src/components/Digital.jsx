import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Digital() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const quoteRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title glow animation
      gsap.fromTo(
        titleRef.current,
        {
          opacity: 0,
          textShadow: '0 0 0px rgba(0, 217, 255, 0)',
        },
        {
          opacity: 1,
          textShadow: '0 0 20px rgba(0, 217, 255, 0.5)',
          duration: 1,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );

      // Quote animation
      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: quoteRef.current,
            start: 'top 75%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );

      // Content lines
      const lines = contentRef.current.querySelectorAll('p');
      lines.forEach((line, idx) => {
        gsap.fromTo(
          line,
          { opacity: 0, x: 20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 70%',
              end: 'top 35%',
              scrub: 1,
            },
            delay: idx * 0.04,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const textLines = [
    'In the late 20th century, the world went silent.',
    '',
    'Not from stillness —',
    'but from computation.',
    '',
    'Microchips replaced mechanical parts.',
    'The internet connected continents.',
    'Information moved at light speed.',
    '',
    'Computers became personal.',
    'Phones became smart.',
    'Data became currency.',
    '',
    'The world shrank into screens.',
    '',
    'This was the era where humanity stepped into the virtual.',
  ];

  return (
    <section
      ref={sectionRef}
      id="digital"
      className="digital section"
    >
      {/* Animated Grid Background */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute border border-cyan-400/50"
            style={{
              width: `${(i + 1) * 200}px`,
              height: `${(i + 1) * 200}px`,
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20 + i * 5, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </div>

      {/* Floating Data Cards */}
      {['01', '10', '11', '00'].map((code, idx) => (
        <motion.div
          key={idx}
          className="absolute text-cyan-400/20 font-mono text-5xl font-bold pointer-events-none"
          style={{
            left: `${10 + idx * 25}%`,
            top: `${15 + (idx % 2) * 60}%`,
          }}
          animate={{
            y: [0, 30, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 6 + idx * 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {code}
        </motion.div>
      ))}

      <div className="section-container relative z-10">
        {/* Title */}
        <motion.h1
          ref={titleRef}
          className="digital h1 mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          THE DIGITAL REVOLUTION
        </motion.h1>

        {/* Quote */}
        <motion.blockquote
          ref={quoteRef}
          className="digital-quote mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          "We are no longer limited by geography, only by imagination."
        </motion.blockquote>

        {/* Content */}
        <motion.div
          ref={contentRef}
          className="digital-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {textLines.map((line, idx) => (
            <motion.p
              key={idx}
              className={`digital p mb-4 ${line === '' ? 'h-2' : ''}`}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: idx * 0.04, duration: 0.5 }}
            >
              {line}
            </motion.p>
          ))}
        </motion.div>

        {/* Decorative Neon Border */}
        <motion.div
          className="absolute bottom-20 right-0 w-64 h-32 border-2 border-cyan-400/30 pointer-events-none"
          animate={{
            boxShadow: [
              '0 0 10px rgba(0, 217, 255, 0.3)',
              '0 0 30px rgba(0, 217, 255, 0.6)',
              '0 0 10px rgba(0, 217, 255, 0.3)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </section>
  );
}
