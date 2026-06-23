"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const data = [
  { id: "frontend", label: "Frontend", skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"] },
  { id: "backend", label: "Backend", skills: ["Node.js", "Express.js", "MongoDB"] },
  { id: "ai", label: "AI & Machine Learning", skills: ["Python", "PyTorch", "Machine Learning", "Deep Learning", "RAG", "LangChain"] },
  { id: "data", label: "Data Science", skills: ["NumPy", "Pandas", "Matplotlib"] },
  { id: "tools", label: "Developer Tools", skills: ["Git", "Postman"] }
];

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  type: "center" | "category" | "skill";
  parentId?: string;
}

interface Line {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  source: string;
  target: string;
}

export default function SkillConstellation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight
        });
      }
    };
    
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const { width, height } = dimensions;
  
  if (width === 0) {
    return <div ref={containerRef} className="w-full h-[800px] md:h-[1000px] relative select-none"></div>;
  }

  const isDesktop = width >= 768;

  if (!isDesktop) {
    // Mobile Layout: Clean Animated Cards
    return (
      <div ref={containerRef} className="w-full px-4 py-8 flex flex-col gap-6">
        {data.map((category, i) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-6 backdrop-blur-md"
          >
            <h3 className="text-white font-black uppercase tracking-wider text-sm mb-6 border-b border-white/10 pb-4">
              {category.label}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-royal/10 border border-royal/30 text-white/90 rounded-full text-xs font-semibold tracking-wide"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  // Desktop Layout: Skill Constellation Network
  const centerX = width / 2;
  const centerY = height / 2;
  
  const r1 = Math.min(width, height) * 0.28;
  const r2 = Math.min(width, height) * 0.18;

  const nodes: Node[] = [];
  const lines: Line[] = [];

  nodes.push({ id: "center", label: "SHARAN", x: centerX, y: centerY, type: "center" });

  data.forEach((category, i) => {
    const angle1 = (i / data.length) * Math.PI * 2 - Math.PI / 2;
    const catX = centerX + Math.cos(angle1) * r1;
    const catY = centerY + Math.sin(angle1) * r1;

    nodes.push({ id: category.id, label: category.label, x: catX, y: catY, type: "category", parentId: "center" });
    lines.push({ id: `line-center-${category.id}`, x1: centerX, y1: centerY, x2: catX, y2: catY, source: "center", target: category.id });

    const angleSpan = Math.PI * 0.9;
    const startAngle = angle1 - angleSpan / 2;
    
    category.skills.forEach((skill, j) => {
      const skillAngle = category.skills.length === 1 ? angle1 : startAngle + (j / (category.skills.length - 1)) * angleSpan;
      
      const skillX = catX + Math.cos(skillAngle) * r2;
      const skillY = catY + Math.sin(skillAngle) * r2;

      const skillId = `skill-${category.id}-${j}`;
      nodes.push({ id: skillId, label: skill, x: skillX, y: skillY, type: "skill", parentId: category.id });
      lines.push({ id: `line-${category.id}-${skillId}`, x1: catX, y1: catY, x2: skillX, y2: skillY, source: category.id, target: skillId });
    });
  });

  const isHighlighted = (nodeId: string, type: string, parentId?: string) => {
    if (!hoveredNode) return true;
    if (hoveredNode === "center") return true;
    if (nodeId === hoveredNode) return true;
    
    const hNode = nodes.find(n => n.id === hoveredNode);
    if (!hNode) return false;

    if (hNode.type === "category") {
      if (nodeId === "center") return true;
      if (parentId === hoveredNode) return true;
      return false;
    }

    if (hNode.type === "skill") {
      if (nodeId === hNode.parentId) return true;
      if (nodeId === "center") return true;
      return false;
    }
    return false;
  };

  const getLineOpacity = (source: string, target: string) => {
    if (!hoveredNode) return 0.2;
    if (hoveredNode === "center") return 0.2;
    
    const hNode = nodes.find(n => n.id === hoveredNode);
    if (!hNode) return 0.1;

    if (hNode.type === "category") {
      if (target === hNode.id && source === "center") return 0.8;
      if (source === hNode.id) return 0.8;
      return 0.05;
    }

    if (hNode.type === "skill") {
      if (target === hoveredNode && source === hNode.parentId) return 0.8;
      if (target === hNode.parentId && source === "center") return 0.8;
      return 0.05;
    }

    return 0.05;
  };

  return (
    <div ref={containerRef} className="w-full h-[800px] md:h-[1000px] relative select-none">
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        {lines.map((line) => (
          <line
            key={line.id}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="#2563eb"
            strokeWidth={getLineOpacity(line.source, line.target) > 0.5 ? 2 : 1}
            strokeOpacity={getLineOpacity(line.source, line.target)}
            className="transition-all duration-500"
          />
        ))}
      </svg>
      
      {nodes.map((node, i) => {
        const highlighted = isHighlighted(node.id, node.type, node.parentId);
        
        let nodeClass = "";
        if (node.type === "center") {
          nodeClass = "w-32 h-32 rounded-full bg-white text-black font-black text-2xl flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.2)]";
        } else if (node.type === "category") {
          nodeClass = "px-6 py-3 rounded-xl bg-black/80 border border-royal/50 text-white font-bold text-lg backdrop-blur-md";
        } else {
          nodeClass = "px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/70 font-medium text-sm backdrop-blur-md";
        }

        if (highlighted && node.type !== "center" && hoveredNode) {
          nodeClass += " border-royal text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]";
        }

        return (
          <div
            key={node.id}
            className="absolute z-10"
            style={{
              left: node.x,
              top: node.y,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <motion.div
              className={`cursor-pointer flex items-center justify-center whitespace-nowrap transition-all duration-500 ${nodeClass}`}
              style={{
                opacity: highlighted ? 1 : 0.2,
                scale: highlighted && hoveredNode ? 1.05 : 1,
              }}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              animate={{ y: prefersReducedMotion ? 0 : [0, node.type === 'center' ? -5 : -10, 0] }}
              transition={{ 
                repeat: Infinity, 
                duration: prefersReducedMotion ? 0 : 3 + (i % 3), 
                ease: "easeInOut",
                delay: prefersReducedMotion ? 0 : (i % 4) * 0.5 
              }}
            >
              {node.label}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
