import React from 'react';
import { motion } from 'motion/react';
import { Code2, Cpu, Database, Layout, Server, Cloud, Terminal } from 'lucide-react';
import resumeData from '../data/resume.json';

const iconMap: Record<string, React.ReactNode> = {
  'Programming & ERP': <Code2 className="w-5 h-5" />,
  'ERP Systems': <Layout className="w-5 h-5" />,
  'Databases': <Database className="w-5 h-5" />,
  'Reporting & Analytics': <Terminal className="w-5 h-5" />,
  'DevOps & Tools': <Server className="w-5 h-5" />,
  'Cloud Platforms': <Cloud className="w-5 h-5" />,
};

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <Cpu className="w-5 h-5 text-white/70" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Skills</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resumeData.skills.map((skillGroup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-6 text-white/80 group-hover:text-white transition-colors">
                {iconMap[skillGroup.category] || <Code2 className="w-5 h-5" />}
                <h3 className="text-lg font-semibold">{skillGroup.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg bg-black/40 border border-white/5 text-sm text-white/60 group-hover:text-white/80 transition-colors"
                  >
                    {item}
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
