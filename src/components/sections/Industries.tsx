"use client";
import { Button } from '../ui/Button';

import React, { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';

interface IndustriesProps {
  data?: any;
}

const colorMap: Record<string, string> = {
  "text-orange-600": "bg-orange-600",
  "text-rose-600": "bg-rose-600",
  "text-indigo-600": "bg-indigo-600",
  "text-sky-600": "bg-sky-600",
  "text-emerald-600": "bg-emerald-600",
  "text-purple-600": "bg-purple-600",
  "text-teal-600": "bg-teal-600",
  "text-amber-600": "bg-amber-600",
  "text-blue-600": "bg-blue-600",
  "text-yellow-600": "bg-yellow-600",
  "text-red-600": "bg-red-600",
  "text-lime-600": "bg-lime-600"
};

const Industries = ({ data }: IndustriesProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const industries = data || {};

  useEffect(() => {
    const timer = setInterval(() => {
      if (scrollRef.current) {
        if (scrollRef.current.scrollWidth > scrollRef.current.clientWidth) {
          const maxScroll = scrollRef.current.scrollWidth - scrollRef.current.clientWidth;
          if (scrollRef.current.scrollLeft >= maxScroll - 10) {
            scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            const slideWidth = scrollRef.current.clientWidth * 0.85;
            scrollRef.current.scrollBy({ left: slideWidth, behavior: 'smooth' });
          }
        }
      }
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    if (scrollRef.current) {
      const slideWidth = scrollRef.current.clientWidth * 0.85;
      scrollRef.current.scrollBy({ left: -slideWidth, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (scrollRef.current) {
      const slideWidth = scrollRef.current.clientWidth * 0.85;
      scrollRef.current.scrollBy({ left: slideWidth, behavior: 'smooth' });
    }
  };

  return (
    <section id="industries" className="relative py-20 md:py-24 bg-transparent overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-10 md:mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-6 tracking-tight leading-none text-white">
              {industries.headerPrefix}
              <span className="text-accent">{industries.headerHighlighted}</span>
            </h2>
            <p className="sub-header-text text-lg">
              {industries.description}
            </p>
          </div>
          {industries?.cta && (
            <Button
              as="a" 
              href={industries.cta.href}
              size="lg"
              className="rounded-2xl shrink-0 self-center md:self-auto w-full sm:w-auto shadow-xl shadow-accent/10 hover:scale-[1.02] active:scale-95"
            >
              {industries.cta.label}
            </Button>
          )}
        </div>

        <style>{`
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>

        <div ref={scrollRef} className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-8 sm:pb-0 hide-scrollbar -mx-6 px-6 sm:mx-0 sm:px-0 scroll-smooth">
          {industries?.list?.map((ind: any, i: number) => {
            return (
              <motion.div
                key={i}
                initial={{ opacity: 1, y: 1 }}
                whileInView={{ opacity: 1, y: 1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="bg-slate-950 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 hover:border-accent/30 shadow-xl shadow-slate-900/20 hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] transition-all glow-border shrink-0 w-[85vw] sm:w-auto snap-center sm:snap-none max-sm:!opacity-100 max-sm:!transform-none"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 ${ind.bgColor} ${ind.color} rounded-2xl flex items-center justify-center shrink-0`}>
                    <DynamicIcon name={ind.iconName} className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-display font-extrabold leading-tight text-white">{ind.title}</h3>
                </div>
                <ul className="space-y-2 mt-auto">
                  {ind?.items?.map((item: any, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-800 text-sm font-semibold">
                      <div className={`w-1.5 h-1.5 rounded-full ${colorMap[ind.color] || 'bg-accent'} mt-1.5 shrink-0`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Navigation Arrows */}
        <div className="flex sm:hidden justify-center items-center gap-4 mt-2">
          <Button 
            variant="ghost"
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border border-blue-200 bg-white p-0 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:border-blue-600 hover:text-white shadow-lg transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button 
            variant="ghost"
            onClick={handleNext}
            className="w-12 h-12 rounded-full border border-blue-200 bg-white p-0 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:border-blue-600 hover:text-white shadow-lg transition-all"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Industries;
