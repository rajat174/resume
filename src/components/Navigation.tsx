import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Briefcase, FolderGit2, Cpu, GraduationCap } from 'lucide-react';

const sections = [
  { id: 'hero', icon: <User className="w-5 h-5" />, label: 'About' },
  { id: 'experience', icon: <Briefcase className="w-5 h-5" />, label: 'Experience' },
  { id: 'projects', icon: <FolderGit2 className="w-5 h-5" />, label: 'Projects' },
  { id: 'skills', icon: <Cpu className="w-5 h-5" />, label: 'Skills' },
  { id: 'education', icon: <GraduationCap className="w-5 h-5" />, label: 'Education' },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.8 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-black/50 backdrop-blur-xl border border-white/10 flex items-center gap-2 md:gap-4 shadow-2xl"
    >
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => scrollTo(section.id)}
          className={`relative p-3 rounded-full transition-colors duration-300 flex items-center justify-center group ${
            activeSection === section.id ? 'text-white' : 'text-white/40 hover:text-white/80 hover:bg-white/5'
          }`}
          aria-label={section.label}
        >
          {activeSection === section.id && (
            <motion.div
              layoutId="nav-pill"
              className="absolute inset-0 bg-white/10 rounded-full"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10">{section.icon}</span>
          
          {/* Tooltip */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-white text-black text-xs font-medium rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
            {section.label}
          </div>
        </button>
      ))}
    </motion.nav>
  );
}
