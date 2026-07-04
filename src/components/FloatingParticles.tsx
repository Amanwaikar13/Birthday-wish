import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

interface FloatingParticlesProps {
  theme: "light" | "dark";
}

interface Particle {
  id: number;
  type: "heart" | "star" | "flower" | "butterfly" | "firefly";
  x: number; // percentage width
  y: number; // percentage height
  size: number;
  duration: number;
  delay: number;
  color: string;
}

export default function FloatingParticles({ theme }: FloatingParticlesProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate static list of randomized particles
    const generated: Particle[] = [];
    const types: ("heart" | "star" | "flower" | "butterfly" | "firefly")[] = 
      theme === "light" 
        ? ["heart", "star", "flower", "butterfly"] 
        : ["star", "firefly", "heart"];

    const colorsLight = [
      "text-pink-300/40",
      "text-pink-400/30",
      "text-lavender-300/40",
      "text-rose-300/40",
      "text-amber-200/40"
    ];

    const colorsDark = [
      "text-amber-300/60", // glowing gold fireflies
      "text-pink-400/40",
      "text-purple-400/40",
      "text-indigo-300/50",
      "text-yellow-100/70"
    ];

    const activeColors = theme === "light" ? colorsLight : colorsDark;

    for (let i = 0; i < 25; i++) {
      const type = types[Math.floor(Math.random() * types.length)];
      generated.push({
        id: i,
        type,
        x: Math.random() * 95 + 2, // avoid boundary hugging
        y: Math.random() * 95 + 2,
        size: Math.random() * 20 + 8, // 8px to 28px
        duration: Math.random() * 15 + 15, // 15s to 30s
        delay: Math.random() * -20, // Negative delay so some start immediately in motion
        color: activeColors[Math.floor(Math.random() * activeColors.length)]
      });
    }

    setParticles(generated);
  }, [theme]);

  const renderShape = (type: string) => {
    switch (type) {
      case "heart":
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        );
      case "star":
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        );
      case "flower":
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M12 2a4 4 0 00-4 4 4 4 0 00.5 1.9A4.5 4.5 0 005 12a4.5 4.5 0 003.5 4.4A4 4 0 008 18a4 4 0 004 4 4 4 0 004-4 4 4 0 00-.5-1.6A4.5 4.5 0 0019 12a4.5 4.5 0 00-3.5-4.4A4 4 0 0016 6a4 4 0 00-4-4zm0 8a2 2 0 110 4 2 2 0 010-4z" />
          </svg>
        );
      case "butterfly":
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
            <path d="M12 8c.2-.5.5-.9 1-1.2.6-.4 1.4-.5 2-.2 1.1.5 1.7 1.8 1.4 3-.2.8-.7 1.4-1.4 1.7.5.3 1 .7 1.3 1.2 1 1.6.4 3.7-1.3 4.5-1 .5-2.2.3-3-.4.2-.7.2-1.4.1-2.1l-.1-.5V8zm0 0c-.2-.5-.5-.9-1-1.2-.6-.4-1.4-.5-2-.2-1.1.5-1.7 1.8-1.4 3 .2.8.7 1.4 1.4 1.7-.5.3-1 .7-1.3 1.2-1 1.6-.4 3.7 1.3 4.5 1 .5 2.2.3 3-.4-.2-.7-.2-1.4-.1-2.1l.1-.5V8z" />
          </svg>
        );
      case "firefly":
      default:
        // Soft glowing circle for fireflies
        return (
          <div className="w-full h-full rounded-full bg-current blur-[1px] animate-pulse" />
        );
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden select-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute ${p.color}`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          initial={{
            y: "110vh",
            opacity: 0,
            rotate: 0,
            scale: 0.5,
          }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.7, 0.7, 0],
            rotate: [0, p.type === "butterfly" ? 45 : 360],
            scale: [0.5, 1, 1, 0.5],
            x: [0, Math.sin(p.id) * 40, Math.cos(p.id) * 30, 0] // subtle horizontal waving
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
