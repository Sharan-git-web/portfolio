"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MouseEvent } from "react";
import Image from "next/image";

export default function TiltPortrait() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-[4/5] rounded-2xl overflow-visible group cursor-pointer"
    >
      {/* 3D Glow Border */}
      <div 
        className="absolute inset-0 border border-royal/50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ transform: "translateZ(30px)" }}
      ></div>
      
      {/* Subtle blue glow shadow */}
      <div className="absolute -inset-4 bg-royal/40 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000 z-0"></div>
      
      <div className="relative w-full h-full border border-white/10 bg-white/5 z-10 overflow-hidden rounded-2xl shadow-2xl">
        <Image 
          src="/hero.jpeg"
          alt="Portrait"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-1000 saturate-[0.8] group-hover:saturate-100"
          priority
        />
      </div>
    </motion.div>
  );
}
