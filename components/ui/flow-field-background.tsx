
import React, { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils";

interface NeuralBackgroundProps {
  className?: string;
  color?: string;
  trailOpacity?: number;
  particleCount?: number;
  speed?: number;
}

export default function NeuralBackground({
  className,
  color = "#c5a059",
  trailOpacity = 0.1,
  particleCount = 300,
  speed = 0.5,
}: NeuralBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile on mount
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationFrameId: number;
    let isVisible = true;
    let isInitialized = false;
    const mouse = { x: -1000, y: -1000 };

    const INTERACTION_RADIUS = 150;
    const INTERACTION_RADIUS_SQ = INTERACTION_RADIUS * INTERACTION_RADIUS;

    // Use the actual count - less for mobile
    const actualParticleCount = isMobile ? Math.min(particleCount, 40) : particleCount;

    interface ParticleData {
      x: number;
      y: number;
      vx: number;
      vy: number;
      age: number;
      life: number;
    }

    let particles: ParticleData[] = [];

    const createParticle = (): ParticleData => ({
      x: Math.random() * (width || window.innerWidth),
      y: Math.random() * (height || window.innerHeight),
      vx: 0,
      vy: 0,
      age: 0,
      life: (Math.random() * 200 + 100) | 0,
    });

    const resetParticle = (p: ParticleData) => {
      p.x = Math.random() * width;
      p.y = Math.random() * height;
      p.vx = 0;
      p.vy = 0;
      p.age = 0;
      p.life = (Math.random() * 200 + 100) | 0;
    };

    const updateParticle = (p: ParticleData) => {
      const angle = (Math.cos(p.x * 0.005) + Math.sin(p.y * 0.005)) * Math.PI;

      p.vx += Math.cos(angle) * 0.2 * speed;
      p.vy += Math.sin(angle) * 0.2 * speed;

      // Mouse interaction (skip on mobile for performance)
      if (!isMobile) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < INTERACTION_RADIUS_SQ) {
          const force = 1 - distSq / INTERACTION_RADIUS_SQ;
          p.vx -= dx * force * 0.03;
          p.vy -= dy * force * 0.03;
        }
      }

      p.x += p.vx;
      p.y += p.vy;

      p.vx *= 0.95;
      p.vy *= 0.95;

      if (++p.age > p.life) {
        resetParticle(p);
      }

      // Screen wrap
      if (p.x < 0) p.x = width;
      else if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      else if (p.y > height) p.y = 0;
    };

    const drawParticle = (p: ParticleData) => {
      const alpha = (1 - Math.abs((p.age / p.life) - 0.5) * 2) * 0.25;
      ctx.globalAlpha = alpha;
      ctx.fillRect(p.x | 0, p.y | 0, 1.2, 1.2);
    };

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2); // Cap DPR for mobile
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;

      if (width < 50 || height < 50) {
        // Retry init after a short delay
        setTimeout(init, 100);
        return;
      }

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Only create particles if not already initialized
      if (!isInitialized || particles.length === 0) {
        particles = Array.from({ length: actualParticleCount }, createParticle);
        isInitialized = true;
      }
    };

    const animate = () => {
      if (!isVisible || !isInitialized || particles.length === 0) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }

      ctx.globalAlpha = 1;
      ctx.fillStyle = `rgba(10, 13, 20, ${trailOpacity})`;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = color;
      for (let i = 0; i < particles.length; i++) {
        updateParticle(particles[i]);
        drawParticle(particles[i]);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isMobile) return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleVisibilityChange = () => {
      isVisible = document.visibilityState === "visible";
    };

    // Delay init slightly to ensure container is measured
    setTimeout(() => {
      init();
      animate();
    }, 50);

    window.addEventListener("resize", handleResize, { passive: true });
    if (!isMobile) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      canvas.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    }
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, [color, trailOpacity, particleCount, speed, isMobile]);

  return (
    <div ref={containerRef} className={cn("fixed inset-0 w-full h-full -z-10 pointer-events-none bg-background-dark", className)}>
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
