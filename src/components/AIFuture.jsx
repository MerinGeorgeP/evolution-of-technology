import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AIFuture() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const closingRef = useRef(null);
  const sphereRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );

      // Content
      const lines = contentRef.current.querySelectorAll('p');
      lines.forEach((line, idx) => {
        gsap.fromTo(
          line,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 70%',
              end: 'top 35%',
              scrub: 1,
            },
            delay: idx * 0.05,
          }
        );
      });

      // Closing line
      gsap.fromTo(
        closingRef.current,
        {
          opacity: 0,
          textShadow: '0 0 0px rgba(0, 217, 255, 0)',
        },
        {
          opacity: 1,
          textShadow: '0 0 20px rgba(0, 217, 255, 0.8)',
          duration: 1,
          scrollTrigger: {
            trigger: closingRef.current,
            start: 'top 60%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const textLines = [
    'Now, machines don\'t just calculate.',
    '',
    'They learn.',
    '',
    'Artificial Intelligence analyzes patterns.',
    'Predicts behavior.',
    'Creates art.',
    'Writes code.',
    'Drives vehicles.',
    '',
    'The boundary between human and machine is blurring.',
    '',
    'Neural networks mimic the brain.',
    'Algorithms evolve.',
    'Systems adapt.',
    '',
    'We are no longer just building tools.',
    '',
    'We are building minds.',
  ];

  return (
    <section
      ref={sectionRef}
      id="ai-future"
      className="ai-future section relative overflow-hidden"
    >
      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-purple-400/50"
            animate={{
              y: Math.random() > 0.5 ? [-window.innerHeight, 0] : [0, window.innerHeight],
              x: Math.sin(i) * 100,
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: Math.random() > 0.5 ? '-10px' : 'auto',
              bottom: Math.random() > 0.5 ? '-10px' : 'auto',
            }}
          />
        ))}
      </div>

      {/* Neural Network Visualization */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10 pointer-events-none"
        viewBox="0 0 1200 800"
      >
        {[...Array(20)].map((_, i) => {
          const x1 = (i % 5) * 240 + 120;
          const y1 = Math.floor(i / 5) * 160 + 80;
          const x2 = ((i + 1) % 5) * 240 + 120;
          const y2 = Math.floor((i + 1) / 5) * 160 + 80;
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#00D9FF"
              strokeWidth="1"
              opacity="0.5"
            />
          );
        })}
        {[...Array(20)].map((_, i) => (
          <circle
            key={`dot-${i}`}
            cx={(i % 5) * 240 + 120}
            cy={Math.floor(i / 5) * 160 + 80}
            r="4"
            fill="#8B5CF6"
            opacity="0.6"
          />
        ))}
      </svg>

      <div className="section-container relative z-10">
        {/* Title */}
        <motion.h1
          ref={titleRef}
          className="ai-future h1 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          THE AGE OF INTELLIGENCE
        </motion.h1>

        {/* Content */}
        <motion.div
          ref={contentRef}
          className="ai-future-content"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {textLines.map((line, idx) => (
            <motion.p
              key={idx}
              className={`ai-future p mb-5 ${line === '' ? 'h-3' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
            >
              {line}
            </motion.p>
          ))}
        </motion.div>

        {/* Closing Line */}
        <motion.p
          ref={closingRef}
          className="ai-closing-line mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          "The next evolution is not technological. It is existential."
        </motion.p>

        {/* Rotating Holographic Sphere */}
        <motion.div
          ref={sphereRef}
          className="absolute bottom-20 right-10 w-40 h-40 pointer-events-none"
          animate={{ rotateX: 360, rotateY: 360, rotateZ: 180 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          style={{
            perspective: '1000px',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="w-full h-full rounded-full border-2 border-purple-500/30 relative"
            style={{
              boxShadow: '0 0 30px rgba(139, 92, 246, 0.6), inset 0 0 30px rgba(139, 92, 246, 0.2)',
            }}
          >
            <div
              className="absolute inset-2 rounded-full border border-cyan-400/30"
              style={{
                boxShadow: '0 0 20px rgba(0, 217, 255, 0.4)',
              }}
            />
            <div
              className="absolute inset-4 rounded-full border border-purple-400/30"
              style={{
                boxShadow: 'inset 0 0 15px rgba(139, 92, 246, 0.3)',
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
