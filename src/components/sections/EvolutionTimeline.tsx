"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { journeySteps } from "@/data/journey";
import { JourneyStep } from "@/types";

export default function EvolutionTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const words = "THE JOURNEY.".split(" ");

  return (
    <section 
      ref={containerRef}
      className="relative py-24 md:py-32 px-6 md:px-16 lg:px-24 w-full bg-black flex flex-col justify-center border-t-[1px] border-white/10 z-10 lg:min-h-[70vh] overflow-hidden"
    >
      
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(to right, #4f4f4f2e 1px, transparent 1px), linear-gradient(to bottom, #4f4f4f2e 1px, transparent 1px)', backgroundSize: '40px 40px' }}
      >
        {/* Mask to fade out edges */}
        <div className="absolute inset-0 bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black_80%)]"></div>
      </div>

      {/* Slowly moving subtle radial glow */}
      <motion.div 
        animate={{ x: [-50, 50, -50], y: [-20, 20, -20] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-royal/10 blur-[150px] rounded-full pointer-events-none z-0"
      />

      <div className="max-w-[80rem] mx-auto w-full relative z-10 flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
        
        {/* Left: Heading & Intro */}
        <div className="w-full lg:w-2/5 lg:sticky lg:top-32">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest uppercase text-royal mb-6"
          >
            01 — ABOUT
          </motion.h2>
          
          <div className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.1] text-white uppercase mb-8 flex flex-wrap gap-x-4">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
                whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: "easeOut" }}
              >
                {word}
              </motion.span>
            ))}
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-white/60 text-lg md:text-xl font-light leading-relaxed max-w-sm"
          >
            Started with programming fundamentals, explored full-stack development, and now building AI-powered products that solve real-world problems.
          </motion.p>
        </div>

        {/* Right: Compact Timeline */}
        <div className="w-full lg:w-3/5 relative mt-8 lg:mt-0 flex">
          
          <div className="relative flex-1">
            {/* Background Track Line */}
            <div className="absolute left-[11px] top-[14px] bottom-[30px] w-[2px] bg-white/5 z-0" />
            
            {/* Animated Blue Progress Line */}
            <motion.div 
              className="absolute left-[11px] top-[14px] w-[2px] bg-royal z-10 shadow-[0_0_10px_rgba(37,99,235,0.8)]"
              style={{ height: lineHeight }}
            />
            
            <div className="space-y-12 pb-8">
              {journeySteps.map((step, index) => (
                <TimelineItem key={step.id} step={step} index={index} />
              ))}
            </div>
          </div>

          {/* Scroll Progress Indicator Mini Column */}
          <div className="hidden lg:flex flex-col justify-between items-center py-4 pl-12 border-l border-white/5">
            {journeySteps.map((step) => (
              <TimelineIndicator key={step.id} id={step.id} />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

function TimelineItem({ step, index }: { step: JourneyStep, index: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-12 group"
    >
      {/* Background Hover Glow */}
      <div className="absolute inset-0 bg-royal/0 group-hover:bg-royal/5 transition-colors duration-500 rounded-lg -ml-4 z-0 pointer-events-none blur-md"></div>
      
      {/* Timeline Node Base */}
      <div className="absolute left-0 top-[6px] w-[24px] h-[24px] rounded-full border-[3px] border-black bg-white/10 z-10 transition-colors duration-500" />
      
      {/* Active Scroll State - We map active styles via group hover or whileInView styling */}
      <motion.div
        whileInView="active"
        initial="inactive"
        viewport={{ margin: "-40% 0px -40% 0px", amount: "all" }}
        variants={{
          inactive: { opacity: 0.4 },
          active: { opacity: 1 }
        }}
        transition={{ duration: 0.5 }}
        className="relative z-20 transition-transform duration-500 group-hover:translate-x-[5px]"
      >
        <div className="flex flex-col">
          <div className="flex items-center gap-4 mb-2">
            <span className="text-royal/60 font-black tracking-widest text-sm group-hover:text-royal transition-colors duration-300">
              {step.id}
            </span>
            <h4 className="text-xl md:text-2xl font-bold tracking-tight text-white/90 group-hover:text-white transition-colors duration-300">
              {step.title}
            </h4>
          </div>
          <p className="text-sm md:text-base text-white/50 font-light leading-relaxed group-hover:text-white/80 transition-colors duration-300">
            {step.desc}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function TimelineIndicator({ id }: { id: string }) {
  // Use a simple whileInView trick to highlight the number when it crosses the viewport center
  // Since the indicator itself is sticky, we can't easily rely on its own position.
  // We'll just leave them static and muted, but let the blue scroll line be the primary indicator.
  // Actually, keeping them as a static list of 01-05 is clean and minimal.
  return (
    <span className="text-[10px] font-black tracking-widest text-white/20 uppercase my-2">
      {id}
    </span>
  );
}
