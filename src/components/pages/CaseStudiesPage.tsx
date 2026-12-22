"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { techLogos } from '../../data/caseStudies';
import { ContentListingPage } from './ContentListingPage';
import { getCaseStudyHref } from '@/lib/caseStudyUrls';

interface CaseStudiesPageProps {
  onBackToHome?: () => void;
  data?: any;
}

const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({ onBackToHome, data }) => {
  if (!data) {
    return (
      <div className="pt-32 text-center text-slate-400 font-display text-lg">
        Connecting to database/CMS...
      </div>
    );
  }

  const caseStudiesPage = data;

  const renderCaseStudyCard = (item: any, index: number) => {
    return (
      <Link key={item.id} href={getCaseStudyHref(item)} className="block group">
        <motion.div
          layout
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4 }}
          className="bg-slate-950/40 backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-white/10 flex flex-col hover:border-accent/30 hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] transition-all duration-300 h-full shadow-xl shadow-slate-900/20 glow-border"
        >
          {/* Visual Port Banner */}
          <div className="relative h-48 overflow-hidden pointer-events-none">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Main Detail block */}
          <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
            <div>

              {/* Header Tag indicators */}
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 bg-slate-900/60 border border-white/10 rounded-2xl flex items-center justify-center shadow shrink-0">
                  <DynamicIcon name={item.iconName} className={`w-5 h-5 ${item.id % 2 === 0 ? 'text-accent-blue' : 'text-accent'}`} />
                </div>
                <div>
                  <div className="flex flex-wrap gap-2 items-center mb-2">
                    <span className="px-2.5 py-0.5 rounded-full border border-accent/20 bg-accent/10 text-accent text-[8px] font-black uppercase tracking-wider inline-block">
                      {item.industry}
                    </span>
                    {item.clientCompany && (
                      <span className="px-2.5 py-0.5 rounded-full border border-accent/20 bg-accent/5 text-accent text-[8px] font-black uppercase tracking-wider inline-block">
                        {item.clientCompany}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg md:text-xl font-display font-extrabold text-white leading-tight">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Mini short Challenge */}
              <p className="text-slate-300 text-xs leading-relaxed mb-6 font-medium">
                {item.challenge}
              </p>

              {/* Key Results list */}
              <div className="space-y-3 mb-6">
                <div className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-2">Key Metrics Reached</div>
                <ul className="space-y-2">
                  {item.results.slice(0, 3).map((res: any, idx: any) => (
                    <li key={idx} className="flex items-start gap-2.5 text-[10px] md:text-xs font-bold text-slate-300">
                      <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                      <span>{typeof res === 'string' ? res : `${res.metric}: ${res.value}`}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Tech logos */}
            <div className="border-t border-white/10 pt-4 mt-auto">
              <div className="text-[8px] font-black uppercase tracking-widest text-slate-500 mb-2">Infrastructure Tech</div>
              <div className="flex flex-wrap gap-1.5">
                {item.techStack.map((tech: any, idx: any) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1 px-2 py-0.5 rounded-lg border border-accent/20 bg-accent/10 shadow-sm"
                  >
                    {techLogos[tech] ? (
                      <Image
                        src={techLogos[tech]}
                        alt={tech}
                        width={12}
                        height={12}
                        unoptimized
                        className="w-3 h-3 object-contain"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-1 h-1 rounded-full bg-accent" />
                    )}
                    <span className="text-[8px] font-bold text-accent uppercase tracking-widest">
                      {tech}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </Link>
    );
  };

  return (
    <ContentListingPage
      heroBadge="OUR PORTFOLIO"
      heroTitle={<>Proven Production <span className="text-accent">Case Studies</span></>}
      heroDescription={caseStudiesPage.hero.desc}
      heroSummary="Explore how we have engineered scalable software systems and AI automations that resolve complex operational bottlenecks. These portfolios showcase real metrics and technical infrastructure decisions."
      checklistItems={[
        "Real ROI Metrics",
        "Transparent Architecture",
        "Production-Grade Tech",
        "Clear Execution Roadmaps"
      ]}
      sourcePage="Case Studies"
      items={caseStudiesPage.list}
      filters={caseStudiesPage.filters}
      filterKey="industry"
      searchKeys={["title", "challenge", "solution", "industry", "techStack"]}
      renderCard={renderCaseStudyCard}
      onBackToHome={onBackToHome}
      emptyStateText="No matching case studies found matching your criteria"
    />
  );
};

export default CaseStudiesPage;
