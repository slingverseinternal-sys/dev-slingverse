"use client";

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import Image from 'next/image';
import { DynamicIcon } from '@/components/ui/DynamicIcon';

interface TechStackProps {
  data?: any;
}

const TechStack = ({ data }: TechStackProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const techStack = data || {};

  return (
    <section id="tech-stack" className="relative py-20 md:py-24 bg-transparent text-slate-100 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10 md:mb-16">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-6 tracking-tight leading-none text-white">
              {techStack.headerPrefix}
              <span className="text-accent">{techStack.headerHighlighted}</span><br />
              <span className="text-accent-blue">{techStack.headerBlueHighlighted}</span>
            </h2>
            <p className="sub-header-text text-lg max-w-xl">
              {techStack.description}
            </p>
          </div>
          {techStack?.cta && (
            <motion.a
              href={techStack.cta.href}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-midnight-blue text-white rounded-2xl font-bold shadow-xl shadow-midnight-blue/25 hover:bg-midnight-blue-hover transition-colors shrink-0 self-center md:self-auto w-full sm:w-auto border border-white/10"
            >
              {techStack.cta.label}
              {techStack.cta.showArrow && (
                <ArrowRight className="w-5 h-5" />
              )}
            </motion.a>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-4 h-[900px] md:h-[800px] lg:h-[600px] p-4 rounded-[3rem] border border-white/10 bg-slate-950 backdrop-blur-md glow-border">
          {techStack?.categories?.map((cat: any, i: number) => {
            const isActive = activeIndex === i;
            return (
              <motion.div
                key={cat.id}
                layout
                initial={false}
                animate={{
                  flex: isActive ? 4 : 0.8,
                  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
                }}
                onClick={() => setActiveIndex(i)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setActiveIndex(i);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`Show ${cat.title} technology details`}
                className={`relative group overflow-hidden rounded-[2.5rem] border cursor-pointer transition-colors duration-500 glow-border ${
                  isActive ? 'border-accent/40 shadow-xl bg-slate-950 shadow-accent/5' : 'border-white/5 bg-slate-950 hover:border-white/10'
                }`}
              >
                {/* Background Image with Overlay */}
                <motion.div
                  layout
                  aria-hidden="true"
                  className={`absolute inset-0 transition-all duration-700 ${
                    isActive ? 'opacity-0 scale-105' : 'opacity-80 group-hover:opacity-100'
                  }`}
                >
                  <Image
                  src={cat.image}
                  alt={cat.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="object-cover"
                  />
                </motion.div>
                <div className={`absolute inset-0 transition-opacity duration-500 ${isActive ? 'opacity-0' : 'bg-gradient-to-t from-slate-900/90 via-slate-900/60 to-transparent'}`} />

                {/* Content Container */}
                <div className={`absolute inset-0 p-6 md:p-8 flex flex-col gap-4 md:gap-6 ${isActive ? 'justify-start overflow-y-auto' : 'items-center justify-center'}`}>

                  {/* Top Section: Icon and Title */}
                  <div className={`flex flex-col w-full ${isActive ? 'items-start h-auto' : 'items-center'}`}>
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 ${
                      isActive ? `${cat.bgAccent} ${cat.accent} shadow-lg` : 'bg-white border border-blue-200 text-blue-600 shadow-sm hover:bg-blue-50'
                    }`}>
                      <DynamicIcon name={cat.iconName} className="w-6 h-6" />
                    </div>

                    <div className="relative w-full">
                      {/* Active Content - Always in DOM for SEO, visually hidden when inactive */}
                      <div
                        className={`transition-all duration-300 ${
                          isActive ? 'relative w-full opacity-100 translate-y-0 pointer-events-auto z-10' : 'absolute inset-0 opacity-0 translate-y-4 pointer-events-none -z-10'
                        }`}
                        aria-hidden={!isActive}
                      >
                        <h3 className="text-3xl md:text-4xl font-display font-extrabold mb-2 text-slate-900">{cat.title}</h3>
                        <p className={`${cat.accent} font-bold text-[10px] tracking-[0.2em] uppercase mb-3`}>{cat.subtitle}</p>

                        <p className="text-slate-800 max-w-md mb-2 leading-relaxed text-sm font-medium">
                          {cat.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mb-2">
                          {cat?.features?.map((feat: any, idx: number) => (
                            <div key={idx} className="flex items-center gap-3 text-xs font-semibold text-slate-800">
                              <div className={`w-5 h-5 rounded-full ${cat.bgAccent} flex items-center justify-center shrink-0`}>
                                <Check className={`w-3 h-3 ${cat.accent}`} strokeWidth={3} />
                              </div>
                              {feat}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Section: Logos (Only visible when active) */}
                  {/* Bottom Section: Logos - Always in DOM for SEO */}
                  <div
                    className={`w-full transition-all duration-300 mt-auto pt-4 ${
                      isActive ? 'opacity-100 translate-y-0 pointer-events-auto z-10' : 'opacity-0 translate-y-4 pointer-events-none -z-10'
                    }`}
                    aria-hidden={!isActive}
                  >
                    <div className="h-px w-full bg-blue-100 mb-4" />
                    <div className="flex flex-row flex-nowrap items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
                      {cat?.logos?.map((logo: any, idx: number) => (
                        <div
                          key={idx}
                          title={logo.name}
                          className="flex items-center justify-center w-10 h-10 rounded-xl border border-blue-200 bg-white shadow-inner transition-all hover:scale-110 hover:border-blue-400 shrink-0"
                        >
                          <Image
                            src={logo.logo}
                            alt={logo.name}
                            width={20}
                            height={20}
                            unoptimized
                            className="w-5 h-5 object-contain"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Inactive Vertical Title - Positioned absolutely relative to Content Container */}
                  <div
                    className={`transition-opacity duration-300 ${
                      !isActive ? 'absolute inset-x-0 bottom-8 top-24 flex items-center justify-center opacity-100 pointer-events-auto z-10' : 'absolute inset-0 opacity-0 pointer-events-none -z-10'
                    }`}
                    aria-hidden={isActive}
                  >
                    <div className="font-display font-black text-xs md:text-sm tracking-[0.35em] uppercase whitespace-nowrap transition-colors hidden lg:block"
                        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', color: '#ffffff' }}>
                      {cat.title}
                    </div>
                    <div className="font-display font-black text-[10px] sm:text-xs tracking-[0.35em] uppercase whitespace-nowrap transition-colors block lg:hidden"
                        style={{ color: '#ffffff' }}>
                      {cat.title}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
