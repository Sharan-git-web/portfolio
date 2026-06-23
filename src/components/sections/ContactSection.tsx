"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { contactLinks } from "@/data/contact";

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function ContactSection() {

  const renderIcon = (iconName?: string) => {
    switch (iconName) {
      case "github": return <GithubIcon />;
      case "linkedin": return <LinkedinIcon />;
      default: return <Mail className="w-6 h-6" />;
    }
  };

  return (
    <section id="contact" className="relative py-32 px-4 md:px-8 w-full bg-black min-h-screen overflow-hidden flex flex-col justify-center border-t-[1px] border-white/10 z-10">
      
      {/* Subtle Blue Radial Gradient Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[1000px] h-[600px] md:h-[1000px] bg-royal/10 blur-[150px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-[80rem] mx-auto w-full relative z-10 flex flex-col items-center">
        
        {/* Label */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-bold tracking-widest uppercase text-royal mb-16"
        >
          04 — CONTACT
        </motion.h2>

        {/* Animated Staggered Headline */}
        <div className="text-center mb-12 flex flex-col gap-2 md:gap-4">
          {["LET'S BUILD", "SOMETHING", "MEANINGFUL."].map((line, lineIndex) => (
            <div key={lineIndex} className="overflow-hidden">
              <motion.h3
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: lineIndex * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl md:text-8xl lg:text-[7.5rem] font-black tracking-tighter leading-[0.9] text-white uppercase"
              >
                {line}
              </motion.h3>
            </div>
          ))}
        </div>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-white/60 text-lg md:text-xl font-light tracking-wide max-w-2xl text-center mb-24"
        >
          Building AI systems, full-stack applications, and products that solve real-world problems.
        </motion.p>

        {/* Divider */}
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5, ease: "easeInOut" }}
          className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-24"
        />

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-32">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 + (i * 0.1), ease: "easeOut" }}
              className="group relative flex flex-col p-8 bg-white/[0.02] border border-white/5 hover:border-royal/50 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(37,99,235,0.15)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-royal/0 via-royal/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10 flex justify-between items-start mb-12">
                <div className="p-3 bg-white/5 rounded-lg group-hover:bg-royal/20 transition-colors duration-500 text-white/70 group-hover:text-royal flex items-center justify-center w-12 h-12">
                  {renderIcon(link.icon)}
                </div>
                <ArrowUpRight className="w-6 h-6 text-white/30 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
              </div>
              
              <div className="relative z-10 mt-auto">
                <h4 className="text-[10px] font-black tracking-[0.2em] text-white/40 uppercase mb-2 group-hover:text-royal/80 transition-colors duration-300">
                  {link.label}
                </h4>
                <p className="text-white text-sm md:text-base font-medium truncate group-hover:text-white transition-colors duration-300">
                  {link.value}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Bottom Line */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
          className="flex items-center gap-3 text-white/40 text-sm font-medium tracking-wide uppercase"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Available for internships, collaborations, and ambitious projects.
        </motion.div>

      </div>
    </section>
  );
}
