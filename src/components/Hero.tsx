import React from 'react';
import { motion } from 'motion/react';
import { Download, ChevronDown } from 'lucide-react';
import resumeData from '../data/resume.json';

export default function Hero() {
  const { name, title, summary } = resumeData.basics;

  const handleScroll = () => {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownload = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(resumeData, null, 2))}`;
    const link = document.createElement('a');
    link.href = jsonString;
    link.download = 'Rajat_Ranjan_Resume.json';
    link.click();
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 pb-12 overflow-hidden">
      <div className="max-w-5xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-start"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-mono text-white/70 mb-6 uppercase tracking-widest"
          >
            {title}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white leading-[0.9] mb-8"
          >
            {name.split(' ').map((part, i) => (
              <span key={i} className="block">{part}</span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed mb-12 font-light"
          >
            {summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              onClick={handleScroll}
              className="group relative px-8 py-4 bg-white text-black rounded-full font-medium overflow-hidden transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              <span className="relative z-10">View Experience</span>
              <ChevronDown className="w-4 h-4 relative z-10 group-hover:translate-y-1 transition-transform" />
            </button>
            <button
              onClick={handleDownload}
              className="group px-8 py-4 bg-transparent border border-white/20 text-white rounded-full font-medium transition-all hover:bg-white/5 active:scale-95 flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
              <span>Download Resume</span>
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/0 via-white/50 to-white/0 animate-pulse" />
      </motion.div>
    </section>
  );
}
