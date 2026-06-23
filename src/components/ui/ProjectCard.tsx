"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Code } from "lucide-react";
import Image from "next/image";
import { MouseEvent, useRef, useState, useEffect } from "react";

export interface ProjectData {
  id: number;
  title: string;
  category: string;
  description: string;
  tech: string[];
  highlights: string[];
  aiCapabilities?: string[];
  featured: boolean;
  image?: string;
  gradient?: string;
}

interface ProjectCardProps {
  project: ProjectData;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(true);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const mouseXProgress = useMotionValue(0.5);
  const mouseYProgress = useMotionValue(0.5);

  const springConfig = { damping: 25, stiffness: 120 };
  const smoothX = useSpring(mouseXProgress, springConfig);
  const smoothY = useSpring(mouseYProgress, springConfig);

  // Very subtle tilt
  const rotateX = useTransform(smoothY, [0, 1], [1.5, -1.5]);
  const rotateY = useTransform(smoothX, [0, 1], [-1.5, 1.5]);
  
  // Parallax
  const parallaxX = useTransform(smoothX, [0, 1], [-6, 6]);
  const parallaxY = useTransform(smoothY, [0, 1], [-6, 6]);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    if (isMobile) return;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    
    mouseX.set(x);
    mouseY.set(y);
    mouseXProgress.set(x / width);
    mouseYProgress.set(y / height);
  }

  function handleMouseLeave() {
    mouseXProgress.set(0.5);
    mouseYProgress.set(0.5);
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: isMobile ? 0 : rotateX,
        rotateY: isMobile ? 0 : rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`group relative flex flex-col bg-[#0a0a0a] border border-white/5 hover:border-white/15 rounded-2xl overflow-hidden transition-all duration-700 shadow-xl hover:shadow-[0_0_80px_rgba(37,99,235,0.07)] z-20 col-span-1`}
    >
      {/* Radial Spotlight Glow */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100 z-30"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              700px circle at ${mouseX}px ${mouseY}px,
              rgba(255, 255, 255, 0.05),
              transparent 80%
            )
          `,
        }}
      />
      
      {/* Animated Gradient Border */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-royal/0 via-royal/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none rounded-2xl"></div>

      {/* Project Image/Thumbnail (Compact Height) */}
      <div className={`w-full h-[180px] md:h-[220px] relative overflow-hidden bg-white/[0.02] flex items-center justify-center border-b border-white/5`}>
        
        {/* Animated Background for Featured Project */}
        {project.featured && (
          <div className="absolute inset-0 z-0 opacity-30 pointer-events-none overflow-hidden">
             <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]" style={{ backgroundSize: '30px 30px' }}></div>
             <motion.div 
                className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-royal/20 blur-[80px] rounded-full"
                animate={{ x: [-50, 50, -50], y: [-20, 20, -20] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                style={{ transform: "translate(-50%, -50%)" }}
             />
          </div>
        )}

        {/* Parallax Image Wrapper */}
        <motion.div 
          className="absolute -inset-4 z-10"
          style={{ x: isMobile ? 0 : parallaxX, y: isMobile ? 0 : parallaxY }}
        >
          {project.image ? (
            <Image 
              src={project.image} 
              alt={project.title} 
              fill 
              className="object-cover object-left-top opacity-70 group-hover:opacity-40 transition-all duration-700 filter saturate-[0.8] group-hover:saturate-100 group-hover:scale-105" 
            />
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-10 transition-opacity duration-700`}></div>
          )}
        </motion.div>

        {/* Tag Badges Overlay */}
        <div className="absolute top-4 left-4 z-20 flex gap-2 flex-wrap pointer-events-none">
          <span className="px-2.5 py-1 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[9px] font-bold tracking-widest text-white/80 uppercase shadow-md">
            {project.category}
          </span>
        </div>

        {/* Hover Actions Overlay */}
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/40 backdrop-blur-[2px]">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-2.5 bg-white text-black font-bold uppercase tracking-widest text-[10px] rounded hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              Launch Project <ArrowRight className="w-3 h-3" />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-2.5 bg-black/50 border border-white/20 text-white font-bold uppercase tracking-widest text-[10px] rounded hover:bg-white/10 transition-colors duration-300 backdrop-blur-md">
              <Code className="w-3 h-3" /> Source Code
            </a>
          )}
        </div>
      </div>

      {/* Project Content */}
      <div className="p-5 flex flex-col flex-1 relative z-20 bg-gradient-to-b from-black/50 to-black/90 backdrop-blur-sm">
        <h4 className="text-xl md:text-2xl font-black tracking-tight text-white/90 mb-1.5 group-hover:text-white transition-colors duration-300">
          {project.title}
        </h4>
        <p className="text-white/50 text-xs md:text-sm leading-relaxed mb-4 flex-1 font-light line-clamp-2">
          {project.description}
        </p>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.tech.map((tech, i) => (
            <motion.span 
              key={tech}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + (i * 0.05), duration: 0.4 }}
              className="px-2 py-0.5 bg-white/[0.03] text-[9px] font-semibold tracking-wider text-white/40 uppercase rounded"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
