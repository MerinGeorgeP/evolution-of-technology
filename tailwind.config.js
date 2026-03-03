/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'stone-age-brown': '#8B6F47',
        'stone-age-sand': '#D4A574',
        'industrial-sepia': '#3E2723',
        'digital-dark': '#0A0E27',
        'digital-cyan': '#00D9FF',
        'ai-dark': '#0D0D1F',
        'ai-purple': '#8B5CF6',
        'ai-blue': '#3B82F6',
      },
      fontFamily: {
        'stone': ['Merriweather', 'serif'],
        'industrial': ['Playfair Display', 'serif'],
        'digital': ['Inter', 'sans-serif'],
        'ai': ['Space Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'drift': 'drift 20s ease-in-out infinite',
        'glitch': 'glitch 0.5s ease-in-out',
        'rotate-slow': 'rotate-slow 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(59, 130, 246, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(59, 130, 246, 0.8)' },
        },
        drift: {
          '0%': { transform: 'translateX(0px)' },
          '50%': { transform: 'translateX(30px)' },
          '100%': { transform: 'translateX(0px)' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        'rotate-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}
