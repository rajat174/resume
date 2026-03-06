import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import resumeData from '../data/resume.json';

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="py-32 px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-white/70" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Experience</h2>
        </motion.div>

        <div className="space-y-6">
          {resumeData.experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className={`group relative rounded-2xl border transition-all duration-300 overflow-hidden ${
                expandedIndex === index
                  ? 'bg-white/5 border-white/20 shadow-2xl shadow-white/5'
                  : 'bg-transparent border-white/10 hover:bg-white/[0.02] hover:border-white/20'
              }`}
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className="w-full text-left p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold text-white mb-2">{exp.role}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-sm md:text-base text-white/60">
                    <span className="font-medium text-white/80">{exp.company}</span>
                    <span className="w-1 h-1 rounded-full bg-white/30" />
                    <span className="font-mono">{exp.dates}</span>
                    {exp.location && (
                      <>
                        <span className="w-1 h-1 rounded-full bg-white/30" />
                        <span>{exp.location}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center transition-transform duration-300 group-hover:bg-white/10">
                  {expandedIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-white/70" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-white/70" />
                  )}
                </div>
              </button>

              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-6 pb-8 md:px-8 md:pb-8">
                      <div className="h-[1px] w-full bg-white/10 mb-6" />
                      <ul className="space-y-4">
                        {exp.bullets.map((bullet, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex items-start gap-4 text-white/70 leading-relaxed"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-white/30 flex-shrink-0" />
                            <span>{bullet}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
