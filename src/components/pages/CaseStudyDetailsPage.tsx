"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import Image from 'next/image';
import { ChevronLeft, ArrowRight, CheckCircle, ArrowRightCircle } from 'lucide-react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import { techLogos } from '../../data/caseStudies';
import { Typography } from '../ui/Typography';
import { Button } from '../ui/Button';
import { cmsContent } from '../../data/cmsContent';
import Link from 'next/link';
import { findCaseStudyByParam, type CaseStudyUrlData } from '@/lib/caseStudyUrls';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

interface CaseStudyDetailsPageProps {
  caseId: string;
  onBackToHome?: () => void;
  onBackToCaseStudies?: () => void;
  data?: any;
}

const CaseStudyDetailsPage: React.FC<CaseStudyDetailsPageProps> = ({
  caseId,
  onBackToHome,
  onBackToCaseStudies,
  data
}) => {
  const router = useRouter();
  const handleBackToHome = onBackToHome || (() => router.push('/'));
  const handleBackToCaseStudies = onBackToCaseStudies || (() => router.push('/case-studies'));

  if (!data) {
    return (
      <div className="pt-32 text-center text-slate-400 font-display text-lg">
        Connecting to database/CMS...
      </div>
    );
  }

  const caseStudiesPage = data;
  const caseStudy = findCaseStudyByParam(caseStudiesPage.list, caseId) as (CaseStudyUrlData & Record<string, any>) | undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [caseId]);

  if (!caseStudy) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white">
        <Typography variant="h2" className="mb-4 text-white font-extrabold">Case Study Not Found</Typography>
        <Button variant="primary" onClick={handleBackToCaseStudies}>
          Return to Case Studies
        </Button>
      </div>
    );
  }

  // Render text or list helper
  const renderTextOrList = (content: string | string[]) => {
    if (Array.isArray(content)) {
      return (
        <ul className="space-y-4">
          {content.map((item, idx) => (
            <li key={idx} className="flex gap-3 text-slate-400 text-lg">
              <span className="text-accent mt-1">-</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    }
    return <Typography variant="p" className="text-slate-400 leading-relaxed text-lg">{content}</Typography>;
  };

  return (
    <div className="bg-transparent min-h-screen text-slate-300 pb-24">
      {/* Dynamic Background Glows */}
      <div className="fixed top-0 right-1/4 w-[800px] h-[800px] bg-accent-blue/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">

          {/* Visible breadcrumb navigation */}
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Case Studies', href: '/case-studies' },
              { label: caseStudy.title || 'Case Study' }
            ]}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap gap-3 items-center mb-8">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-accent-blue/10 border border-accent-blue/20 rounded-full text-accent-blue text-xs font-bold uppercase tracking-widest shadow-sm">
                <DynamicIcon name={caseStudy.iconName} className="w-4 h-4" />
                {caseStudy.category}
              </div>
              {caseStudy.status && (
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-xs font-bold uppercase tracking-widest shadow-sm">
                  {caseStudy.status.replace(/-/g, ' ')}
                </div>
              )}
            </div>

            <Typography variant="h1" className="text-white max-w-4xl mb-4 leading-[1.1] font-extrabold">
              {caseStudy.hero?.headline || caseStudy.title}
            </Typography>
            {(caseStudy.hero?.description || caseStudy.subtitle) && (
              <Typography variant="p" className="text-slate-400 max-w-3xl text-xl mb-8">
                {caseStudy.hero?.description || caseStudy.subtitle}
              </Typography>
            )}
          </motion.div>
        </div>
      </section>

      {/* Main Image Banner */}
      <motion.section
        className="max-w-7xl mx-auto px-6 mb-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="w-full h-[400px] md:h-[600px] rounded-[3rem] overflow-hidden relative border border-white/10 shadow-xl shadow-slate-900/20 glow-border">
          <Image
            src={caseStudy.image}
            alt={caseStudy.title || "Case study"}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 1200px"
            priority
          />
        </div>
      </motion.section>

      {/* Two Column Layout */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">

          {/* Left Column: Challenge & Solution & New Sections */}
          <motion.div
            className="flex-1 space-y-16"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* The Challenge */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-slate-900/60 border border-white/10 flex items-center justify-center text-slate-300 font-bold text-sm">01</div>
                <Typography variant="h3" className="text-white m-0 font-extrabold">The Challenge</Typography>
              </div>
              {renderTextOrList(caseStudy.fullChallenge)}
            </div>

            {/* Problems Grid (if exists) */}
            {caseStudy.problems && (
              <div className="grid sm:grid-cols-2 gap-4 mt-8">
                {caseStudy.problems.map((prob: any, idx: number) => (
                  <div key={idx} className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl">
                    <Typography variant="h4" className="text-white mb-2 text-lg">{prob.title}</Typography>
                    <p className="text-slate-400 text-sm leading-relaxed">{prob.description}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="h-px w-full bg-gradient-to-r from-white/20 via-white/5 to-transparent" />

            {/* The Solution */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-slate-900/60 border border-white/10 flex items-center justify-center text-accent font-bold text-sm">02</div>
                <Typography variant="h3" className="text-white m-0 font-extrabold">The Solution</Typography>
              </div>
              {renderTextOrList(caseStudy.fullSolution)}
            </div>

            {/* Modules (if exists) */}
            {caseStudy.modules && (
              <div className="space-y-6 mt-8">
                <Typography variant="h3" className="text-white mb-6">Platform Modules Built</Typography>
                {caseStudy.modules.map((mod: any, idx: number) => (
                  <div key={idx} className="bg-slate-900/60 border border-white/10 p-6 rounded-2xl shadow-sm glow-border">
                    <Typography variant="h4" className="text-accent mb-2">{mod.title}</Typography>
                    <p className="text-slate-300 mb-4">{mod.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {mod.features.map((feat: string, i: number) => (
                        <span key={i} className="text-xs font-semibold bg-accent/10 text-accent px-3 py-1 rounded-full border border-accent/20">
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Roadmap (if exists) */}
            {caseStudy.roadmap && (
              <div className="mt-12">
                <Typography variant="h3" className="text-white mb-8">Implementation Roadmap</Typography>
                <div className="space-y-6">
                  {caseStudy.roadmap.map((phase: any, idx: number) => (
                    <div key={idx} className="flex gap-6">
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center text-accent-blue font-bold text-xs shrink-0">
                          {phase.phase.replace('Phase ', 'P')}
                        </div>
                        {idx !== caseStudy.roadmap.length - 1 && <div className="w-px h-full bg-white/10 mt-4" />}
                      </div>
                      <div className="pb-8">
                        <div className="flex items-baseline gap-3 mb-2">
                          <Typography variant="h4" className="text-white m-0">{phase.title}</Typography>
                          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">{phase.duration}</span>
                        </div>
                        <ul className="grid sm:grid-cols-2 gap-2 mt-4">
                          {phase.activities.map((act: string, i: number) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                              <ArrowRightCircle className="w-4 h-4 text-accent mt-0.5 opacity-60" />
                              {act}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {/* Client Quote Section */}
            {caseStudy.quote && (
              <div className="relative p-8 rounded-3xl border border-accent/20 bg-accent/5 backdrop-blur-md overflow-hidden mt-12">
                <div className="absolute -top-10 -left-10 text-[10rem] text-accent/10 font-serif leading-none pointer-events-none">“</div>
                <blockquote className="relative z-10">
                  <p className="text-white text-base md:text-lg italic font-medium leading-relaxed mb-4">
                    “{typeof caseStudy.quote === 'string' ? caseStudy.quote : caseStudy.quote.text}”
                  </p>
                  {typeof caseStudy.quote !== 'string' && caseStudy.quote.author && (
                    <footer className="text-sm font-bold text-white not-italic">
                      — {caseStudy.quote.author}{caseStudy.quote.role ? `, ${caseStudy.quote.role}` : ''}
                    </footer>
                  )}
                </blockquote>
              </div>
            )}

            {/* Call to action card */}
            <div className="bg-slate-950/40 backdrop-blur-md border border-white/10 p-10 rounded-[2.5rem] mt-12 relative overflow-hidden shadow-xl shadow-slate-900/20 glow-border">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-10" />
              <Typography variant="h3" className="text-white mb-3 font-extrabold">
                {caseStudy.cta?.title || "Facing a similar challenge?"}
              </Typography>
              <Typography variant="p" className="text-slate-300 mb-8 max-w-md">
                {caseStudy.cta?.description || "Our engineering team is ready to architect a custom solution tailored to your enterprise scale."}
              </Typography>
              <Button as={Link} href={caseStudy.cta?.buttonLink || "/contact"} variant="primary" size="lg" className="rounded-2xl">
                {caseStudy.cta?.buttonText || "Discuss Your Project"} <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Key Results & Tech Stack */}
          <motion.div
            className="lg:w-[400px] shrink-0 space-y-8"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Key Results Card */}
            <div className="bg-slate-950/40 backdrop-blur-md border border-white/10 p-8 rounded-[2rem] shadow-xl shadow-slate-900/20 glow-border">
              <div className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">
                Key Results Realised
              </div>
              <ul className="space-y-4">
                {caseStudy.results.map((res: any, idx: any) => {
                  if (typeof res === 'string') {
                    return (
                      <li key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/60 border border-white/10">
                        <CheckCircle className="w-6 h-6 text-accent shrink-0 mt-0.5 drop-shadow-[0_0_8px_rgba(14,165,233,0.3)]" />
                        <span className="text-sm font-semibold text-slate-300 leading-snug">{res}</span>
                      </li>
                    );
                  } else {
                    return (
                      <li key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-white/10 flex flex-col gap-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-400 font-medium">{res.metric}</span>
                          <span className="text-xs font-bold px-2 py-1 bg-accent/10 text-accent rounded-full border border-accent/20">
                            {res.value}
                          </span>
                        </div>
                        <div className="text-sm font-semibold text-slate-200 leading-snug">
                          {res.description}
                        </div>
                      </li>
                    );
                  }
                })}
              </ul>
            </div>

            {/* Tech Stack Card */}
            <div className="bg-slate-950/40 backdrop-blur-md border border-white/10 p-8 rounded-[2rem] shadow-xl shadow-slate-900/20 glow-border">
              <div className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">
                Technologies Used
              </div>
              <div className="flex flex-wrap gap-2.5">
                {caseStudy.techStack.map((tech: any, idx: any) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-accent/20 bg-accent/10 hover:bg-accent/20 hover:border-accent/40 transition-colors"
                  >
                    {techLogos[tech] ? (
                      <Image
                        src={techLogos[tech]}
                        alt={tech}
                        width={20}
                        height={20}
                        unoptimized
                        className="w-5 h-5 object-contain"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-accent" />
                    )}
                    <span className="text-xs font-bold text-accent uppercase tracking-wider">
                      {tech}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Client Card (Fallback to nested client object or old structure) */}
            {(caseStudy.clientName || caseStudy.client?.name) && (caseStudy.clientCompany || caseStudy.client?.company) && (
              <div className="bg-slate-950/40 backdrop-blur-md border border-white/10 p-8 rounded-[2rem] shadow-xl shadow-slate-900/20 glow-border">
                <div className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">
                  {caseStudy.client?.type || "Client Partner"}
                </div>
                <div className="flex items-center gap-4 bg-slate-900/60 border border-white/10 p-4 rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-bold text-sm select-none shrink-0">
                    {(caseStudy.clientName || caseStudy.client?.name).split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white leading-tight">
                      {caseStudy.clientName || caseStudy.client?.name}
                    </div>
                    <div className="text-xs text-slate-400 mt-1.5 font-medium">
                      {caseStudy.clientCompany || caseStudy.client?.company}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Before / After Card */}
            {caseStudy.beforeAfter && (
              <div className="bg-slate-950/40 backdrop-blur-md border border-white/10 p-8 rounded-[2rem] shadow-xl shadow-slate-900/20 glow-border">
                <div className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">
                  Transformation
                </div>
                <div className="space-y-6">
                  <div>
                    <span className="text-xs font-bold text-red-400/80 mb-2 block uppercase tracking-wider">Before</span>
                    <ul className="space-y-2">
                      {caseStudy.beforeAfter.before.map((b: string, i: number) => (
                        <li key={i} className="text-sm text-slate-400 flex items-start gap-2 line-through opacity-70">
                          <span className="text-red-400/50 mt-1">-</span> {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-green-400/80 mb-2 block uppercase tracking-wider">After</span>
                    <ul className="space-y-2">
                      {caseStudy.beforeAfter.after.map((a: string, i: number) => (
                        <li key={i} className="text-sm text-slate-200 flex items-start gap-2">
                          <span className="text-green-400/50 mt-1">+</span> {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

        </div>
      </section>
    </div>
  );
};

export default CaseStudyDetailsPage;
