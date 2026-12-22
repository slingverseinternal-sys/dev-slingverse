"use client";

import React, { useEffect, useRef } from 'react';

interface CreamParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  phase: number;
  speed: number;
}

interface ClickRipple {
  x: number;
  y: number;
  progress: number;
  maxRadius: number;
  particles: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    life: number;
    maxLife: number;
  }>;
}

export const CosmicBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nebulaRef = useRef<HTMLDivElement>(null);

  // Reference lists for animations
  const particlesRef = useRef<CreamParticle[]>([]);
  const ripplesRef = useRef<ClickRipple[]>([]);
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const scrollYRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = container.clientWidth;
    let height = container.clientHeight;

    canvas.width = width;
    canvas.height = height;

    // Create custom particle system
    const initParticles = (w: number, h: number) => {
      const count = Math.min(60, Math.floor((w * h) / 25000));
      const colors = [
        'rgba(37, 99, 235, uint)',   // Royal Blue
        'rgba(2, 132, 199, uint)',   // Sky Cobalt Blue
        'rgba(56, 189, 248, uint)',  // Azure Blue
        'rgba(148, 163, 184, uint)', // Steel Silver Gray
      ];

      const list: CreamParticle[] = [];
      for (let i = 0; i < count; i++) {
        const size = Math.random() * 2.5 + 0.8;
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.15 - 0.05, // Slight upward drift
          size,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.35 + 0.1,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.02 + 0.005,
        });
      }
      particlesRef.current = list;
    };

    initParticles(width, height);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles(width, height);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    // On-click: spawn a gentle celeste ripple
    const handleCanvasClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      const burstParticles = [];
      const particleCount = 24;
      const colors = ['#2563eb', '#38bdf8', '#0284c7', '#ffffff'];

      for (let i = 0; i < particleCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2 + 0.8;
        burstParticles.push({
          x: clickX,
          y: clickY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 2 + 0.6,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 0,
          maxLife: Math.random() * 40 + 20,
        });
      }

      ripplesRef.current.push({
        x: clickX,
        y: clickY,
        progress: 0,
        maxRadius: 80,
        particles: burstParticles,
      });
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.addEventListener('click', handleCanvasClick);
    document.addEventListener('mouseleave', handleMouseLeave);

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      const scrollY = scrollYRef.current;
      const particles = particlesRef.current;
      const ripples = ripplesRef.current;

      // 1. Draw connecting mesh webbing on close particles
      ctx.save();
      for (let i = 0; i < particles.length; i++) {
        const pi = particles[i];
        const yi = (pi.y - scrollY * 0.05) % height;
        const finalYi = yi < 0 ? yi + height : yi;

        for (let j = i + 1; j < particles.length; j++) {
          const pj = particles[j];
          const yj = (pj.y - scrollY * 0.05) % height;
          const finalYj = yj < 0 ? yj + height : yj;

          const dx = pi.x - pj.x;
          const dy = finalYi - finalYj;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            const alphaVal = (1 - dist / 100) * 0.06;
            ctx.strokeStyle = `rgba(37, 99, 235, ${alphaVal})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(pi.x, finalYi);
            ctx.lineTo(pj.x, finalYj);
            ctx.stroke();
          }
        }
      }
      ctx.restore();

      // 2. Draw connecting webbing from cursor to nearby particles
      if (mouseRef.current.active) {
        ctx.save();
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const py = (p.y - scrollY * 0.05) % height;
          const finalPy = py < 0 ? py + height : py;

          const dx = mx - p.x;
          const dy = my - finalPy;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            const alphaVal = (1 - dist / 140) * 0.09;
            ctx.strokeStyle = `rgba(2, 132, 199, ${alphaVal})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(p.x, finalPy);
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      // 3. Render and drift particles
      ctx.save();
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;

        // Wrap boundaries
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const sizeFluct = p.size + Math.sin(p.phase) * 0.3;
        const py = (p.y - scrollY * 0.05) % height;
        const finalPy = py < 0 ? py + height : py;

        const currentOpacity = p.alpha + Math.sin(p.phase) * 0.05;
        ctx.fillStyle = p.color.replace('uint', Math.max(0.02, currentOpacity).toFixed(2));
        ctx.beginPath();
        ctx.arc(p.x, finalPy, sizeFluct, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 4. Render click stardust ripples
      ctx.save();
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.progress += 0.025;

        // Expanding light ring
        const op = Math.max(0, 1 - rip.progress);
        if (rip.progress >= 1.0) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(37, 99, 235, ${op * 0.15})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.progress * rip.maxRadius, 0, Math.PI * 2);
        ctx.stroke();

        // Shrapnel micro-stardust particles
        for (let j = rip.particles.length - 1; j >= 0; j--) {
          const pt = rip.particles[j];
          pt.life++;
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.vx *= 0.96;
          pt.vy *= 0.96;

          const pOp = Math.max(0, 1 - pt.life / pt.maxLife);
          if (pt.life >= pt.maxLife) {
            rip.particles.splice(j, 1);
            continue;
          }

          ctx.fillStyle = pt.color;
          ctx.globalAlpha = pOp * 0.6;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1.0;
        }
      }
      ctx.restore();

      // 5. Update Nebula blur offsets (CSS animations without layout thrashing)
      if (frame % 10 === 0 && nebulaRef.current) {
        const time = Date.now() * 0.00012;
        const x1 = 30 + Math.sin(time) * 10;
        const y1 = 25 + Math.cos(time * 0.8) * 8;
        const x2 = 70 + Math.cos(time * 0.9) * 10;
        const y2 = 65 + Math.sin(time * 0.7) * 8;

        nebulaRef.current.style.background = `
          radial-gradient(circle at ${x1}% ${y1}%, rgba(37, 99, 235, 0.05) 0%, transparent 50%),
          radial-gradient(circle at ${x2}% ${y2}%, rgba(56, 189, 248, 0.06) 0%, transparent 55%),
          radial-gradient(circle at 48% 52%, rgba(255, 253, 249, 0.7) 0%, transparent 60%)
        `;
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('click', handleCanvasClick);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 -z-10 select-none overflow-hidden bg-[#FAF9F5] pointer-events-none"
    >
      {/* Drifting warm ivory & soft celeste gradients */}
      <div 
        ref={nebulaRef}
        className="absolute inset-0 opacity-80 blur-[130px]"
        style={{
          background: `
            radial-gradient(circle at 30% 25%, rgba(37, 99, 235, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 70% 65%, rgba(56, 189, 248, 0.06) 0%, transparent 55%),
            radial-gradient(circle at 48% 52%, rgba(255, 253, 249, 0.7) 0%, transparent 60%)
          `
        }}
      />
      
      {/* High-performance interactive mesh canvas */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 block h-full w-full opacity-90 cursor-pointer pointer-events-auto"
        title="Interactive Mesh Canvas"
      />
      
      {/* Light grid overlay HUD coordinate grid */}
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(15, 30, 91, 0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(15, 30, 91, 0.12) 1px, transparent 1px)
          `,
          backgroundSize: '95px 95px'
        }}
      />
    </div>
  );
};

export default CosmicBackground;
