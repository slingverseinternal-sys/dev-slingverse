"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { Typography } from '../ui/Typography';
import { Button } from '../ui/Button';
import { cmsContent } from '../../data/cmsContent';

const states = [
  {
    headline: "Automate Workflows",
    desc: "Deploy custom autonomous AI agents trained on database logs to eliminate repetitive tasks and reduce operational costs by up to 40%.",
    color: "#2563eb", // Royal Blue
  },
  {
    headline: "Build Custom Software",
    desc: "Bespoke database portals, secure middleware APIs, and enterprise CRM/ERP systems engineered around your team's operational workflows.",
    color: "#ef4444", // Crimson Red
  },
  {
    headline: "Scale Mobile Apps",
    desc: "High-performance cross-platform iOS and Android applications built using React Native and Flutter with offline telemetry support.",
    color: "#f59e0b", // Amber Orange
  },
  {
    headline: "Optimize Web SEO",
    desc: "Speed-optimized Next.js and React frontend applications engineered to pass Google Core Web Vitals and secure organic search rankings.",
    color: "#10b981", // Emerald Green
  }
];

interface HeroProps {
  heroData?: any;
}

const Hero: React.FC<HeroProps> = ({ heroData }) => {
  const hero = heroData || cmsContent.hero;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % states.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-transparent pb-16 pt-32 font-light text-slate-100 antialiased md:pb-24 md:pt-44"
    >
      {/* Background Dynamic Blobs that change shade based on active state */}
      <div
        className="absolute right-0 top-0 h-2/3 w-2/3 transition-all duration-1000 blur-[120px] opacity-15 animate-pulse transform-gpu will-change-transform"
        style={{
          background: `radial-gradient(circle at 70% 30%, ${states[activeIndex].color} 0%, transparent 60%)`,
        }}
      />
      <div
        className="absolute left-0 top-0 h-2/3 w-2/3 -scale-x-100 transition-all duration-1000 blur-[120px] opacity-15 transform-gpu will-change-transform"
        style={{
          background: `radial-gradient(circle at 70% 30%, ${states[activeIndex].color} 0%, transparent 60%)`,
        }}
      />

      {/* Shimmering Background Layer */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(14,165,233,0.03)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_15s_infinite_linear] pointer-events-none transform-gpu will-change-transform" />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 md:px-6">

        <div className="max-w-4xl mx-auto text-center flex flex-col items-center pt-8 mb-6">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-display font-black leading-[1.05] tracking-tight text-white mb-6 text-center">
            <span className="block min-h-[40px] sm:min-h-[60px] md:min-h-[75px] lg:min-h-[100px] transition-all duration-300">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="inline-block whitespace-nowrap"
                  style={{ color: states[activeIndex].color }}
                >
                  {states[activeIndex].headline}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="block mt-2">With SlingVerse</span>
          </h1>

          <p className="text-slate-300 text-base md:text-lg max-w-3xl mb-8 text-center leading-relaxed font-semibold">
            {states[activeIndex].desc}
          </p>

          <div className="flex items-center justify-center gap-4 mb-2 mt-8 w-fit">
            {hero?.cta && (
              <Button
                as="a"
                href={hero.cta.href}
                variant={hero.cta.variant}
                size="lg"
                className="shadow-xl rounded-full gap-2 font-bold px-8 hover:scale-[1.02] active:scale-[0.98] transition-transform"
              >
                Request a Project Quote
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Tech Stack Marquee Integrated */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, delay: 0.5 }}
           className="relative w-full overflow-hidden py-14 rounded-[3rem] bg-transparent"
         >
           <div className="flex items-center gap-4 mb-8 justify-center">
             <Typography variant="span" className="text-[10px] uppercase tracking-[0.2em] text-slate-300 font-bold">
               {hero.trustedStackLabel}
             </Typography>
           </div>
            <div className="relative w-full overflow-hidden">
              {/* Fade overlays on edges */}
              <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-slate-950 via-slate-950/20 to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-slate-950 via-slate-950/20 to-transparent z-10 pointer-events-none" />

              <motion.div
                className="flex items-center gap-12 md:gap-20 w-max px-4"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  ease: "linear",
                  duration: 25,
                  repeat: Infinity,
                  repeatType: "loop"
                }}
              >
                {[...(hero?.marqueeLogos || []), ...(hero?.marqueeLogos || [])].map((tech: any, i: number) => (
                  <div key={i} className="flex items-center justify-center shrink-0 transition-all duration-300 opacity-80 hover:opacity-100 group transform-gpu will-change-transform">
                    <Image
                      src={tech.logo}
                      alt={tech.name}
                      width={56}
                      height={48}
                      priority
                      unoptimized
                      className="h-10 sm:h-12 w-auto object-contain shrink-0 hover:scale-105 transition-transform duration-350"
                      referrerPolicy="no-referrer"
                      style={{ minWidth: "3.5rem" }}
                    />
                  </div>
                ))}
              </motion.div>
            </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
