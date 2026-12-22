"use client";

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';

interface ProcessProps {
  data?: any;
}

const Process = ({ data }: ProcessProps) => {
  const process = data || {};

  return (
    <section id="process" className="py-12 md:py-24 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10 md:mb-20">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-6 tracking-tight leading-none text-white">
              {process.headerPrefix}
              <span className="text-accent">{process.headerHighlighted}</span>
            </h2>
            <p className="text-slate-300 text-lg">
              {process.description}
            </p>
          </div>
          {process?.cta && (
            <a 
              href={process.cta.href}
              className="px-8 py-4 bg-midnight-blue text-white hover:bg-midnight-blue-hover hover:scale-[1.02] active:scale-95 font-bold rounded-2xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-midnight-blue/20 shrink-0 cursor-pointer self-center md:self-auto w-full sm:w-auto border border-white/10"
            >
              {process.cta.label}
              {process.cta.showArrow && (
                <ArrowRight className="w-5 h-5" />
              )}
            </a>
          )}
        </div>
        
        <div className="relative">
          {/* Connecting Line - Desktop Only */}
          <div className="hidden lg:block absolute top-1/2 left-[10%] right-[10%] h-0.5 -translate-y-1/2 z-0">
            <div className="w-full h-full bg-white/10 relative">
              <motion.div 
                className="absolute inset-0 bg-accent"
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
            {process?.steps?.map((step: any, i: number) => {
              return (
                <div key={i} className="relative">
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    whileHover={{ scale: 1.05, y: -10 }}
                    className="p-8 rounded-[2.5rem] border border-white/10 relative group overflow-hidden bg-slate-950/40 hover:border-accent/30 backdrop-blur-md shadow-xl shadow-slate-900/20 hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] h-full transition-all duration-300"
                  >
                    {/* Step Number - Visible by default */}
                    <div className="absolute top-0 right-0 p-6 opacity-10 transition-opacity">
                      <span className="text-6xl font-display font-bold text-accent">{step.id}</span>
                    </div>
                    
                    <div className={`w-14 h-14 rounded-2xl ${step.color} flex items-center justify-center mb-6 shadow-lg shadow-current/5 relative z-10`}>
                      <DynamicIcon name={step.iconName} className="w-6 h-6" />
                    </div>
                    
                    <div className="relative z-10">
                      <div className="text-xs font-bold text-accent uppercase tracking-widest mb-2">Step {step.id}</div>
                      <h3 className="text-xl font-extrabold mb-3 text-white">{step.title}</h3>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </motion.div>
 
                  {/* Connecting Arrows */}
                  {i < process.steps.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-4 -translate-y-1/2 z-25 items-center justify-center w-8 h-8 rounded-full bg-slate-900 border border-white/10 shadow-md">
                      <ChevronRight className="w-4 h-4 text-slate-300" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
