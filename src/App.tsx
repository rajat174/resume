/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Splash from './components/Splash';
import AnimatedBackground from './components/AnimatedBackground';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  React.useEffect(() => {
    if (showSplash) {
      document.body.classList.add('splash-active');
    } else {
      document.body.classList.remove('splash-active');
    }
  }, [showSplash]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/20 selection:text-white font-sans overflow-x-hidden">
      <AnimatePresence mode="wait">
        {showSplash && <Splash key="splash" onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {!showSplash && (
        <>
          <AnimatedBackground />
          <Navigation />
          <main className="relative z-10">
            <div id="hero">
              <Hero />
            </div>
            <div id="experience">
              <Experience />
            </div>
            <div id="projects">
              <Projects />
            </div>
            <div id="skills">
              <Skills />
            </div>
            <div id="education">
              <Education />
            </div>
          </main>
        </>
      )}
    </div>
  );
}
