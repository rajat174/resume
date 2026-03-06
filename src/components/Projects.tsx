import React from 'react';
import { motion } from 'motion/react';
import { FolderGit2, ExternalLink } from 'lucide-react';
import resumeData from '../data/resume.json';

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 relative z-10 bg-black/50 backdrop-blur-3xl border-y border-white/5">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <FolderGit2 className="w-5 h-5 text-white/70" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Projects</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resumeData.projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-8 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-500 overflow-hidden flex flex-col"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 flex-1">
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <div className="space-y-4 mb-8">
                  {project.bullets.map((bullet, i) => (
                    <p key={i} className="text-white/60 leading-relaxed text-sm">
                      {bullet}
                    </p>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-auto pt-6 border-t border-white/10 flex flex-wrap gap-2">
                {project.stack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
