"use client";

import React from 'react';
import { motion } from 'motion/react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';

interface CompanySectionProps {
  data?: any;
}

const CompanySection: React.FC<CompanySectionProps> = ({ data }) => {
  const companyPage = data || {};
  const vision = companyPage.vision || {};
  const mission = companyPage.mission || {};

  return (
    <section id="company" className="py-12 md:py-24 bg-transparent relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-6 tracking-tight leading-none text-glow">
              Our Core Intent
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed max-w-3xl mx-auto">
              SlingVerse is an AI automation, custom software development, website development, and mobile app development company serving Indian and international clients. Driven by robust engineering principles and a world-class team, we help startups, SMEs, and enterprises design, build, and scale digital products, business automation systems, cloud platforms, MVPs, eCommerce solutions, and enterprise-grade software applications.
            </p>
          </motion.div>
        </div>

        {/* Vision & Mission Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch pb-10">
          
          {/* Vision Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-slate-950/40 rounded-[2.5rem] border border-white/10 p-8 md:p-12 hover:border-[#a855f7]/40 hover:shadow-2xl hover:shadow-[#a855f7]/10 transition-all duration-300 flex flex-col justify-between glow-border relative overflow-hidden group backdrop-blur-md"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#a855f7]/5 rounded-full blur-3xl group-hover:bg-[#a855f7]/10 transition-colors" />
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center shrink-0 mb-8 shadow-inner">
                  <DynamicIcon name={vision.iconName} className="w-8 h-8 text-[#a855f7]" />
                </div>
                <h3 className="font-display font-bold text-white text-3xl mb-4 tracking-tight">{vision.title}</h3>
                <p className="text-base text-slate-300 leading-relaxed">
                  {vision.desc}
                </p>
              </div>
            </div>
          </motion.div>
 
          {/* Mission Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-slate-950/40 rounded-[2.5rem] border border-white/10 p-8 md:p-12 hover:border-[#06b6d4]/40 hover:shadow-2xl hover:shadow-[#06b6d4]/10 transition-all duration-300 flex flex-col justify-between glow-border relative overflow-hidden group backdrop-blur-md"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#06b6d4]/5 rounded-full blur-3xl group-hover:bg-[#06b6d4]/10 transition-colors" />
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center shrink-0 mb-8 shadow-inner">
                  <DynamicIcon name={mission.iconName} className="w-8 h-8 text-[#06b6d4]" />
                </div>
                <h3 className="font-display font-bold text-white text-3xl mb-4 tracking-tight">{mission.title}</h3>
                <p className="text-base text-slate-300 leading-relaxed">
                  {mission.desc}
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default CompanySection;
