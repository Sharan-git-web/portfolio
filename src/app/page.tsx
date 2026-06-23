"use client";

import { useEffect, useState } from "react";
import AnimatedGrid from "@/components/ui/AnimatedGrid";
import TiltPortrait from "@/components/ui/TiltPortrait";
import SkillConstellation from "@/components/sections/SkillConstellation";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import EvolutionTimeline from "@/components/sections/EvolutionTimeline";
import ContactSection from "@/components/sections/ContactSection";
import { motion, AnimatePresence } from "framer-motion";

const roles = [
  "Building AI Products.",
  "Building Automation Systems.",
  "Building Full-Stack Applications.",
  "Solving Real Problems."
];

export default function Home() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    // Dynamic text rotator interval
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="bg-black text-white relative font-sans selection:bg-royal selection:text-white overflow-x-hidden w-full">
      
      {/* Header / Nav (Minimal) */}
      <nav className="fixed top-0 left-0 w-full p-8 z-40 mix-blend-difference flex justify-between items-center">
        <div className="font-light tracking-widest text-sm uppercase">VALUROUTHU</div>
        <div className="text-xs tracking-widest uppercase font-bold text-royal">Portfolio</div>
      </nav>

      {/* SCENE 1: Clean Premium Hero */}
      <section className="min-h-screen relative flex items-center justify-between px-6 md:px-16 lg:px-24 w-full pt-20 pb-12 overflow-hidden bg-black">
        
        {/* Interactive Grid Background */}
        <AnimatedGrid />
        
        <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-16 lg:gap-24 z-10 hero-container relative">
          
          {/* Left Side: Content */}
          <div className="flex-1 flex flex-col justify-center w-full lg:w-1/2">
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-[64px] leading-[1.1] font-bold tracking-tight text-white mb-6"
            >
              Valurouthu Sharan
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="max-w-xl text-white/60 text-lg md:text-xl leading-relaxed mb-6 font-light"
            >
              I build intelligent systems, scalable web applications, and digital products designed to solve complex challenges.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="h-8 flex items-center overflow-hidden relative w-full mb-12"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentRoleIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="absolute text-lg md:text-xl font-medium tracking-tight text-royal"
                >
                  {roles[currentRoleIndex]}
                </motion.div>
              </AnimatePresence>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button 
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition-colors duration-300"
              >
                View Projects
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-6 py-3 border border-white/10 text-white font-semibold rounded-full hover:bg-white/5 transition-colors duration-300"
              >
                Contact Me
              </button>
            </motion.div>
          </div>

          {/* Right Side: Portrait */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
            className="w-full lg:w-[40%] max-w-[400px] relative z-20"
          >
            <TiltPortrait />
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        >
          <span className="text-[10px] tracking-[0.3em] font-bold uppercase text-white/30">Scroll to explore</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="text-white/30"
          >
            ↓
          </motion.div>
        </motion.div>
      </section>

      {/* SCENE 2: Evolution Timeline (About) */}
      <EvolutionTimeline />


      {/* SCENE 4: Selected Work (Featured Projects) */}
      <FeaturedProjects />

      {/* SCENE 5: Interactive Skill Constellation */}
      <section className="relative py-32 px-4 md:px-8 w-full bg-black min-h-screen overflow-hidden flex flex-col items-center justify-center border-b-[1px] border-white/10">
        
        <div className="max-w-[90rem] mx-auto w-full relative z-20 mb-12 text-center flex flex-col items-center">
          <h2 className="text-sm font-bold tracking-widest uppercase text-royal mb-6">03 / CAPABILITIES</h2>
          <h3 className="text-5xl md:text-7xl lg:text-[6rem] font-black tracking-tighter leading-none text-white uppercase mb-6">
            I BUILD SYSTEMS.
          </h3>
          <p className="text-white/60 text-lg md:text-xl font-light tracking-wide max-w-lg">
            From web applications to AI-powered products.
          </p>
        </div>

        <div className="w-full max-w-[100vw] overflow-hidden relative z-10">
          <SkillConstellation />
        </div>
        
      </section>

      {/* SCENE 5: Outro (Contact) */}
      <ContactSection />

    </main>
  );
}
