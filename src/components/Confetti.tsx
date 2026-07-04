import React, { useEffect, useRef } from "react";

interface ConfettiProps {
  trigger: number; // Increment to fire a burst
}

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  shape: "circle" | "heart" | "star";
  size: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
}

export default function Confetti({ trigger }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<ConfettiParticle[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  const colors = [
    "#ff4d6d", // Hot pink
    "#ff758f", // Medium pink
    "#ff8fa3", // Soft pink
    "#ffb3c1", // Pastel pink
    "#c084fc", // Lavender
    "#a78bfa", // Soft purple
    "#60a5fa", // Sky blue
    "#34d399", // Mint green
    "#fef08a"  // Pastel yellow
  ];

  const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
    ctx.beginPath();
    const d = size;
    ctx.moveTo(x, y + d / 4);
    ctx.quadraticCurveTo(x, y, x + d / 2, y);
    ctx.quadraticCurveTo(x + d, y, x + d, y + d / 3);
    ctx.quadraticCurveTo(x + d, y + (d * 2) / 3, x + d / 2, y + d);
    ctx.quadraticCurveTo(x, y + (d * 2) / 3, x, y + d / 3);
    ctx.quadraticCurveTo(x, y, x, y + d / 4);
    ctx.closePath();
    ctx.fill();
  };

  const drawStar = (ctx: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: number) => {
    let rot = (Math.PI / 2) * 3;
    let x = cx;
    let y = cy;
    let step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fill();
  };

  const createBurst = (width: number, height: number) => {
    const pCount = 120;
    const newParticles: ConfettiParticle[] = [];

    for (let i = 0; i < pCount; i++) {
      // Launch from slightly below the center-bottom or scattered
      const x = width / 2;
      const y = height * 0.75;

      // Romantic circular blast
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 12 + 4; // Velocity scale
      
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed - 6; // slightly upward bias

      const shapeChoice = Math.random();
      const shape = shapeChoice < 0.4 ? "heart" : shapeChoice < 0.7 ? "star" : "circle";

      newParticles.push({
        x,
        y,
        vx,
        vy,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape,
        size: Math.random() * 10 + 6, // 6px to 16px
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
        opacity: 1
      });
    }

    // Append to existing running particles
    particlesRef.current = [...particlesRef.current, ...newParticles];
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Handle resizing
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Physics Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const particles = particlesRef.current;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        
        // Update physics
        p.vy += 0.25; // gravity
        p.vx *= 0.98; // horizontal friction
        p.vy *= 0.98; // vertical friction
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.opacity -= 0.008; // gradual fadeout

        // If offscreen or faded out, remove
        if (p.y > canvas.height + 20 || p.opacity <= 0) {
          particles.splice(i, 1);
          continue;
        }

        // Draw particle
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;

        if (p.shape === "heart") {
          drawHeart(ctx, -p.size / 2, -p.size / 2, p.size);
        } else if (p.shape === "star") {
          drawStar(ctx, 0, 0, 5, p.size, p.size / 2);
        } else {
          // Classic circular/oval confetti
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size / 2, p.size / 4, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Trigger burst whenever `trigger` count increases
  useEffect(() => {
    if (trigger > 0 && canvasRef.current) {
      createBurst(canvasRef.current.width, canvasRef.current.height);
    }
  }, [trigger]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
    />
  );
}
