"use client";

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { Button } from '../ui/Button';
import { Typography } from '../ui/Typography';

interface ServicesProps {
  data?: any;
}

const Services = ({ data }: ServicesProps) => {
  const services = data || {};

  return (
    <section id="services" className="relative py-20 md:py-24 bg-transparent overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-10 md:mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-6 tracking-tight leading-none">
              {services.headerPrefix}
              <span className="text-accent">{services.headerHighlighted}</span>
            </h2>
            <Typography variant="p" className="sub-header-text text-lg">
              {services.description}
            </Typography>
          </div>
          {services?.cta && (
            <Button
              as="a"
              href={services.cta.href}
              variant={services.cta.variant}
              size="lg"
              className="w-full sm:w-auto rounded-2xl gap-2 shadow-xl shadow-accent-blue/10 shrink-0 group"
            >
              {services.cta.label}
              {services.cta.showArrow && (
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              )}
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services?.list?.map((s: any, i: number) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-8 bg-slate-950/40 backdrop-blur-md rounded-[2.5rem] border border-white/10 hover:border-accent/30 shadow-xl shadow-slate-900/20 group transition-all duration-300 h-full hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] hover:-translate-y-2 transform-gpu will-change-transform"
            >
              {s.href && (
                <>
                  <Link href={s.href} className="absolute inset-0 z-10" aria-label={`Go to ${s.title} page`} />
                  <div
                    className="absolute top-8 right-8 w-10 h-10 rounded-full bg-blue-600/10 group-hover:bg-blue-600 flex items-center justify-center text-blue-600 group-hover:text-white transition-all duration-300 shadow-sm"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </>
              )}
              <div className="mb-6">
                <DynamicIcon name={s.iconName} className={`w-8 h-8 ${i % 2 === 0 ? 'text-accent' : 'text-accent-blue'}`} />
              </div>
              <h3 className="text-xl font-extrabold mb-4 text-white font-display">{s.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
