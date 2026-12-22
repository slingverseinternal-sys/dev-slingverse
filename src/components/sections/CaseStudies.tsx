"use client";
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { techLogos } from '../../data/caseStudies';
import { ArrowRight, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { DynamicIcon } from '@/components/ui/DynamicIcon';
import Link from 'next/link';
import { Button } from '../ui/Button';
import Image from 'next/image';
import { getCaseStudyHref } from '@/lib/caseStudyUrls';

interface CaseStudiesProps {
  data?: any;
}

const CaseStudies: React.FC<CaseStudiesProps> = ({ data }) => {
  const navigate = useRouter();
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMoreDropdownOpen, setIsMoreDropdownOpen] = useState(false);

  if (!data) {
    return (
      <section className="relative py-24 text-center">
        <div className="text-slate-400 font-display text-lg">Connecting to database/CMS...</div>
      </section>
    );
  }

  const caseStudiesPage = data;

  const allFilteredCases = activeFilter === "All"
    ? caseStudiesPage.list
    : caseStudiesPage.list.filter((c: any) => c.industry === activeFilter);

  const filteredCases = allFilteredCases.slice(0, 5);

  const handlePrev = () => {
    if (filteredCases.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + filteredCases.length) % filteredCases.length);
  };

  const handleNext = () => {
    if (filteredCases.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % filteredCases.length);
  };

  const getRelativeIndex = (index: number, total: number) => {
    const diff = index - currentIndex;
    let relative = ((diff % total) + total) % total;
    if (relative > total / 2) {
      relative -= total;
    }
    return relative;
  };

  const getCardStyles = (relative: number) => {
    if (relative === 0) {
      return {
        translateX: "0%",
        scale: 1,
        opacity: 1,
        zIndex: 30,
      };
    } else if (relative === -1) {
      return {
        translateX: "-60%",
        scale: 0.82,
        opacity: 0.45,
        zIndex: 20,
      };
    } else if (relative === 1) {
      return {
        translateX: "60%",
        scale: 0.82,
        opacity: 0.45,
        zIndex: 20,
      };
    } else {
      return {
        translateX: relative < 0 ? "-120%" : "120%",
        scale: 0.65,
        opacity: 0,
        zIndex: 10,
      };
    }
  };

  return (
    <section id="case-studies" className="relative py-20 md:py-24 bg-transparent overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10 md:mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-6 tracking-tight leading-none text-white">
              Case <span className="text-accent">Studies</span>
            </h2>
            <p className="sub-header-text text-lg leading-relaxed">
              Our case studies are based on real client projects delivered by the SlingVerse team across AI automation, software development, web platforms, mobile applications, cloud systems, and industry-specific digital transformation solutions. Some client names may be anonymized due to confidentiality agreements.
            </p>
          </div>
          <Button
            as={Link}
            href="/contact"
            size="lg"
            className="rounded-2xl shadow-xl shadow-accent/20 shrink-0 self-center md:self-auto w-full sm:w-auto hover:scale-[1.02] active:scale-95 gap-3"
          >
            Request a Project Quote
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Filter Section */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 items-center">
          {caseStudiesPage.filters.slice(0, 5).map((industry: any) => (
            <button
              key={industry}
              onClick={() => {
                setActiveFilter(industry);
                setCurrentIndex(0);
              }}
              className={`px-4 py-2 inline-flex items-center justify-center transition-all duration-300 focus:outline-none rounded-full text-sm font-bold border ${
                activeFilter === industry
                ? "bg-blue-600 text-white border-accent scale-[1.02]"
                : "bg-slate-900/60 text-slate-300 hover:text-white hover:bg-blue-600 hover:border-accent border-white/10 active:scale-95"
              }`}
            >
              {industry}
            </button>
          ))}

          {caseStudiesPage.filters.length > 5 && (
            <div
              className="relative shrink-0"
              onMouseEnter={() => setIsMoreDropdownOpen(true)}
              onMouseLeave={() => setIsMoreDropdownOpen(false)}
              onClick={() => setIsMoreDropdownOpen(!isMoreDropdownOpen)}
            >
              <button
                className={`px-4 py-2 inline-flex items-center justify-center transition-all duration-300 focus:outline-none rounded-full text-sm font-bold border cursor-default ${
                  caseStudiesPage.filters.slice(5).includes(activeFilter)
                    ? "bg-blue-600 text-white border-accent scale-[1.02]"
                    : "bg-slate-900/60 text-slate-300 hover:text-white hover:bg-blue-600 hover:border-accent border-white/10 active:scale-95"
                }`}
              >
                {caseStudiesPage.filters.slice(5).includes(activeFilter) ? activeFilter : 'More'} <span className="ml-1 opacity-50">v</span>
              </button>

              {isMoreDropdownOpen && (
                <div className="absolute top-full mt-2 right-0 md:left-1/2 md:-translate-x-1/2 bg-slate-950/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl flex flex-col z-[100] min-w-[180px] py-2 overflow-hidden">
                  {caseStudiesPage.filters.slice(5).map((industry: any) => (
                    <button
                      key={industry}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveFilter(industry);
                        setCurrentIndex(0);
                        setIsMoreDropdownOpen(false);
                      }}
                      className={`text-left px-5 py-3 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                        activeFilter === industry
                          ? 'text-accent bg-accent/10 border-l-2 border-accent'
                          : 'text-slate-400 hover:text-white hover:bg-primary-600/20 hover:border-primary-600/30 border-l-2 border-transparent'
                      }`}
                    >
                      {industry}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Case Study Slider / Center Stack view */}
        {filteredCases.length === 1 ? (
          <div className="max-w-xl mx-auto w-full mb-12 flex justify-center px-4">
            {filteredCases.map((item: any) => {
              return (
                <div
                  key={item.id}
                  onClick={() => navigate.push(getCaseStudyHref(item))}
                  className="bg-slate-950/40 backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-white/10 flex flex-col hover:shadow-2xl hover:shadow-accent-blue/5 hover:border-accent/40 w-full max-w-[450px] font-sans text-slate-100 text-left cursor-pointer transition-colors shadow-xl shadow-slate-900/30 glow-border transform-gpu will-change-transform"
                >
                  {/* Compact top image banner */}
                    <div className="relative w-full h-48 shrink-0 overflow-hidden bg-slate-900/60">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 450px"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                  {/* Visual Content Block */}
                  <div className="p-6 md:p-8 flex-1 flex flex-col">

                    {/* Icon, Title and Industry Indicator on top */}
                    <div className="flex items-start gap-4 mb-5">
                      <div className="w-12 h-12 bg-slate-900/60 rounded-2xl flex items-center justify-center border border-white/10 shadow shrink-0">
                        <DynamicIcon name={item.iconName} className={`w-5 h-5 ${item.id % 2 === 0 ? 'text-accent-blue' : 'text-accent'}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="px-2.5 py-1 rounded-full border border-accent/20 bg-accent/10 text-accent text-[9px] font-black uppercase tracking-wider">
                            {item.industry}
                          </span>
                        </div>
                        <h3 className="text-lg md:text-xl font-display font-extrabold text-white leading-tight">
                          {item.title}
                        </h3>
                      </div>
                    </div>

                    {/* Key Results list */}
                    <div className="space-y-3 mb-6 flex-1">
                      <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">
                        Key Results
                      </div>
                      <ul className="space-y-2">
                        {item.results.map((res: any, idx: any) => (
                          <li key={idx} className="flex items-start gap-2.5 text-[11px] md:text-xs font-bold text-slate-300">
                            <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                            <span>{typeof res === 'string' ? res : `${res.metric}: ${res.value}`}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Stack section with horizontal line divider */}
                    <div className="border-t border-white/10 pt-4">
                      <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-2">
                        Tech Stack
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.techStack.map((tech: any, idx: any) => (
                          <div
                            key={idx}
                            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-accent/20 bg-accent/10 shadow-sm transition-all hover:scale-105"
                          >
                            {techLogos[tech] ? (
                              <Image
                                src={techLogos[tech]}
                                alt={tech}
                                width={14}
                                height={14}
                                unoptimized
                                className="w-3.5 h-3.5 object-contain"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="w-1 h-1 rounded-full bg-accent animate-pulse" />
                            )}
                            <span className="text-[9px] font-bold text-accent uppercase tracking-widest">
                              {tech}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
            </div>
          ) : (
            <div className="relative w-full max-w-6xl mx-auto mb-6 select-none h-[540px] flex flex-col justify-between">
              {/* Navigation Arrows for laptop and computer screens */}
              <Button
                variant="outline"
                onClick={handlePrev}
                className="absolute left-0 md:left-4 top-[40%] -translate-y-1/2 z-40 hidden md:flex items-center justify-center w-12 h-12 rounded-full p-0 shadow-md border-primary-600/30 text-primary-600 hover:bg-primary-600 hover:text-white"
                aria-label="Previous Case Study"
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <Button
                variant="outline"
                onClick={handleNext}
                className="absolute right-0 md:right-4 top-[40%] -translate-y-1/2 z-40 hidden md:flex items-center justify-center w-12 h-12 rounded-full p-0 shadow-md border-primary-600/30 text-primary-600 hover:bg-primary-600 hover:text-white"
                aria-label="Next Case Study"
              >
                <ChevronRight className="w-6 h-6" />
              </Button>

              {/* Interactive perspective list */}
              <div className="relative w-full h-[470px] overflow-hidden flex items-center justify-center">
                {filteredCases.map((item: any, idx: any) => {
                  const relative = getRelativeIndex(idx, filteredCases.length);
                  const styles = getCardStyles(relative);
                  const isActive = relative === 0;

                  return (
                    <motion.div
                      key={item.id}
                      style={{
                        zIndex: styles.zIndex,
                        position: 'absolute',
                        width: '88%',
                        maxWidth: '450px',
                      }}
                      animate={{
                        x: styles.translateX,
                        scale: styles.scale,
                        opacity: styles.opacity,
                      }}
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      drag={isActive ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.4}
                      onDragEnd={(e, info) => {
                        if (info.offset.x > 70) handlePrev();
                        else if (info.offset.x < -70) handleNext();
                      }}
                      onClick={() => {
                        if (relative === -1) handlePrev();
                        else if (relative === 1) handleNext();
                        else if (relative === 0) navigate.push(getCaseStudyHref(item));
                      }}
                      className={`bg-slate-950/60 backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-white/10 transition-all duration-300 flex flex-col hover:shadow-[0_0_30px_rgba(37,99,235,0.1)] shadow-slate-900/40 w-full font-sans text-slate-200 text-left transform-gpu will-change-transform ${
                        isActive
                          ? "cursor-grab active:cursor-grabbing border-accent/40 shadow-xl"
                          : "cursor-pointer border-white/5 opacity-60"
                      }`}
                    >
                      {/* Compact top image banner */}
                      <div className="relative w-full h-40 shrink-0 overflow-hidden bg-slate-900">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 88vw, 450px"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Visual Content Block */}
                      <div className="p-5 md:p-6 flex-1 flex flex-col">

                        {/* Icon, Title and Industry Indicator on top */}
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center border border-slate-200 shadow shrink-0">
                            <DynamicIcon name={item.iconName} className={`w-5 h-5 ${item.id % 2 === 0 ? 'text-accent-blue' : 'text-accent'}`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="px-2.5 py-0.5 rounded-full border border-accent/20 bg-accent/10 text-accent text-[8px] font-black uppercase tracking-wider">
                                {item.industry}
                              </span>
                            </div>
                            <h3 className="text-base md:text-lg font-display font-extrabold text-slate-100 leading-tight">
                              {isActive ? (
                                <Link href={getCaseStudyHref(item)} className="hover:text-accent transition-colors">
                                  {item.title}
                                </Link>
                              ) : (
                                item.title
                              )}
                            </h3>
                          </div>
                        </div>

                        {/* Key Results list */}
                        <div className="space-y-2 mb-4 flex-1">
                          <ul className="space-y-1.5">
                            {item.results.slice(0, 3).map((res: any, idx: any) => (
                              <li key={idx} className="flex items-start gap-2 text-[10px] md:text-xs font-semibold text-slate-300">
                                <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                                <span className="line-clamp-1">{typeof res === 'string' ? res : `${res.metric}: ${res.value}`}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tech Stack section with horizontal line divider */}
                        <div className="border-t border-white/10 pt-3">
                          <div className="text-[8px] font-black uppercase tracking-widest text-slate-400 mb-1.5">
                            Tech Stack
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {item.techStack.map((tech: any, idx: any) => (
                              <div
                                className="flex items-center gap-1 px-2 py-0.5 rounded-lg border border-accent/20 bg-accent/10 shadow-sm text-accent animate-none"
                                key={idx}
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
                  );
                })}
              </div>

              {/* Pagination Dots & Text */}
              <div className="flex flex-col items-center gap-2 mt-2">
                <div className="text-xs font-bold text-slate-400 tracking-widest">
                  {currentIndex + 1} / {filteredCases.length}
                </div>
                <div className="flex justify-center gap-1.5">
                  {filteredCases.map((_: any, idx: any) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        currentIndex === idx ? "w-6 bg-accent" : "w-1.5 bg-slate-700 hover:bg-slate-600"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Action button controls */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              as={Link}
              href="/case-studies"
              size="lg"
              variant="primary"
              className="rounded-2xl shadow-xl flex items-center gap-3"
            >
              See More Case Studies
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    );
  };

  export default CaseStudies;
