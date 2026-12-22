"use client";
import React, { useState, useEffect } from 'react';
import { Quote, Star, Globe, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import Image from 'next/image';
import { useReducedMotion, motion, AnimatePresence } from 'motion/react';

interface TestimonialsProps {
  data?: any;
}

const getInitials = (text: string) => {
  if (!text) return 'SV';
  const cleanText = text.trim();
  const words = cleanText.split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }
  return cleanText.substring(0, 2).toUpperCase();
};

const getAvatarGradient = (text: string) => {
  const gradients = [
    'from-blue-600 to-indigo-600 border-blue-400/40 text-white',
    'from-purple-600 to-pink-600 border-pink-400/40 text-white',
    'from-emerald-500 to-teal-700 border-teal-400/40 text-white',
    'from-amber-500 to-red-600 border-amber-400/40 text-white',
    'from-rose-500 to-purple-600 border-rose-400/40 text-white',
    'from-cyan-500 to-blue-700 border-cyan-400/40 text-white',
    'from-violet-600 to-indigo-700 border-violet-400/40 text-white'
  ];
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = text.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % gradients.length;
  return gradients[index];
};

const Testimonials = ({ data }: TestimonialsProps) => {
  const testimonials = data || {};
  const list = testimonials.list || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    // Initial check
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const itemsPerView = isMobile ? 1 : 2;
  const maxIndex = Math.max(0, list.length - itemsPerView);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [maxIndex, currentIndex]);

  const next = () => {
    if (list.length <= itemsPerView) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };
  const prev = () => {
    if (list.length <= itemsPerView) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const getShift = () => {
    if (isMobile) {
      return `calc(-${currentIndex * 100}% - ${currentIndex * 24}px)`;
    }
    return `calc(-${currentIndex * 50}% - ${currentIndex * 12}px)`;
  };

  useEffect(() => {
    if (shouldReduceMotion || list.length <= itemsPerView) return;
    const timer = setInterval(() => {
      next();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex, shouldReduceMotion, list.length, itemsPerView]);

  return (
    <section id="testimonials" className="py-20 md:py-24 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-10 md:mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-6 tracking-tight leading-none text-white">
              {testimonials.headerPrefix}
              <span className="text-accent">{testimonials.headerHighlighted}</span>
              {testimonials.headerSuffix}
            </h2>
            <p className="sub-header-text text-lg">
              {testimonials.description}
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-6 shrink-0 w-full md:w-auto">
            {testimonials?.cta && (
              <a 
                href={testimonials.cta.href}
                className="px-8 py-4 bg-midnight-blue text-white hover:bg-midnight-blue-hover hover:scale-[1.02] active:scale-95 font-bold rounded-2xl transition-all shadow-xl shadow-midnight-blue/20 cursor-pointer text-center w-full sm:w-auto border border-white/10"
              >
                {testimonials.cta.label}
              </a>
            )}
          </div>
        </div>

        <div className="relative w-full max-w-6xl mx-auto overflow-hidden py-4">
          <motion.div 
            className="flex gap-6"
            animate={{ x: getShift() }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          >
            {list.map((testimonial: any, index: number) => {
              const displayName = testimonial.company || testimonial.name || "Client";
              const initials = getInitials(displayName);
              const avatarGradient = getAvatarGradient(displayName);

              return (
                <div 
                  key={testimonial.id}
                  className="w-full md:w-[calc(50%-12px)] shrink-0 bg-slate-950/80 p-8 md:p-10 rounded-[2.5rem] shadow-2xl border backdrop-blur-xl flex flex-col justify-between relative group hover:border-accent/40 transition-colors"
                  style={{
                    borderColor: "rgba(255,255,255,0.08)",
                    boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)"
                  }}
                >
                  <div className="absolute -top-4 -left-4 text-accent/10 pointer-events-none">
                    <Quote className="w-24 h-24 fill-current" />
                  </div>
                  
                  <div className="relative z-10">
                    <div
                      className="flex gap-1 mb-6"
                      aria-label={`${testimonial.rating || 5} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((s: number) => (
                        <Star
                          key={s}
                          aria-hidden="true"
                          className={`w-4 h-4 text-accent ${s <= (testimonial.rating || 5) ? 'fill-accent' : ''}`}
                        />
                      ))}
                    </div>
                    <p className="text-sm md:text-base font-display italic text-slate-200 leading-relaxed mb-8">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-6 border-t border-white/10">
                    <div className="flex items-center gap-4 min-w-0">
                      {testimonial.logo ? (
                        <div className="w-14 h-14 rounded-xl border border-white/20 shrink-0 flex items-center justify-center bg-white p-2 shadow-md overflow-hidden">
                          <img
                            src={testimonial.logo}
                            alt={`${testimonial.company} logo`}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${avatarGradient} border shrink-0 flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-105`}>
                          <span className="text-lg font-black tracking-wider uppercase drop-shadow-md">
                            {initials}
                          </span>
                        </div>
                      )}
                      <div className="min-w-0">
                        <h4 className="text-base font-bold text-white truncate">{testimonial.name}</h4>
                        <p className="text-slate-400 font-medium text-xs truncate">
                          {[testimonial.title, testimonial.company].filter((val, i, arr) => val && arr.indexOf(val) === i).join(', ')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button variant="ghost" className="w-10 h-10 flex items-center justify-center bg-slate-900/60 border border-white/5 hover:border-accent/40 text-slate-300 hover:text-white rounded-xl p-0" title="Website" aria-label={`${testimonial.name} website`}>
                        <Globe className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
        
        {/* Navigation Arrows */}
        {list.length > itemsPerView && (
          <div className="flex justify-center mt-8 gap-4">
            <Button 
              variant="ghost"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-slate-800 hover:border-accent/40 hover:shadow-lg text-slate-300 hover:text-white bg-slate-900/60 backdrop-blur-xs p-0"
            >
              <ChevronRight className="w-6 h-6 rotate-180 text-white" />
            </Button>
            <Button 
              variant="ghost"
              onClick={next}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-slate-800 hover:border-accent/40 hover:shadow-lg text-slate-300 hover:text-white bg-slate-900/60 backdrop-blur-xs p-0"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </Button>
          </div>
        )}

      </div>
    </section>
  );
};

export default Testimonials;
