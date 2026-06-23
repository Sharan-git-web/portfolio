"use client";

import ProjectCard from "../ui/ProjectCard";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-32 px-4 md:px-8 w-full bg-black min-h-screen border-t-[1px] border-white/10 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-royal/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-[80rem] mx-auto w-full relative z-10">
        
        {/* Header */}
        <div className="mb-20 md:mb-32 text-center md:text-left flex flex-col items-center md:items-start relative">
          <h2 className="text-sm font-bold tracking-widest uppercase text-royal mb-6">02 — Featured Projects</h2>
          <h3 className="text-4xl md:text-6xl lg:text-[5rem] font-black tracking-tighter leading-[1.1] text-white uppercase mb-8 z-10 bg-black md:bg-transparent pr-8">
            Selected Work.
          </h3>
          <p className="text-white/60 text-lg md:text-xl font-light tracking-wide max-w-2xl">
            A collection of Full-Stack, AI, Machine Learning, and Product Engineering projects built to solve real-world problems.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
