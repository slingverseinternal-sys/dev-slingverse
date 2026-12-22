"use client";

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, HelpCircle, Check, X, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { comparisonFaqs, comparisonFeatures, comparisonModels } from '../../data/content/comparisons';
import Link from 'next/link';
import { Button } from '../ui/Button';

export const ComparisonPage: React.FC = () => {
  const [activeModelTab, setActiveModelTab] = useState<'slingVerse' | 'traditionalAgency' | 'freelancer'>('slingVerse');

  return (
    <div className="pt-32 pb-24 bg-transparent min-h-screen text-slate-100 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-blue/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Hero Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900/60 rounded-full text-accent text-xs font-bold uppercase tracking-wider mb-6 border border-white/10">
            <ShieldCheck className="w-3.5 h-3.5" />
            Comparison Matrix
          </div>
          <h1 className="text-white text-4xl md:text-5xl lg:text-7xl font-display font-extrabold tracking-tight leading-none mb-6">
            SlingVerse vs. <span className="text-accent">Alternatives</span>
          </h1>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            Discover why global startups and enterprises choose our specialized development squad over bloated traditional agencies and unstable freelancer contracts.
          </p>
        </div>

        {/* Feature Comparison Matrix Table */}
        <section className="mb-24">
          <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-8 border-l-4 border-l-accent pl-4">
            Side-By-Side Feature Matrix
          </h2>

          <div className="w-full overflow-x-auto rounded-3xl border border-white/10 bg-slate-950/40 backdrop-blur-md shadow-2xl shadow-slate-900/30 glow-border">
            <table className="w-full min-w-[800px] text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-slate-900/60">
                  <th className="p-6 font-display font-extrabold text-white text-sm md:text-base w-1/4">Feature / Metric</th>
                  <th className="p-6 font-display font-extrabold text-accent text-sm md:text-base w-1/4">SlingVerse</th>
                  <th className="p-6 font-display font-extrabold text-slate-300 text-sm md:text-base w-1/4">Traditional Agency</th>
                  <th className="p-6 font-display font-extrabold text-slate-300 text-sm md:text-base w-1/4">Freelancer Contracts</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {comparisonFeatures.map((feat, index) => (
                  <tr key={index} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-6 font-sans">
                      <span className="block font-bold text-white text-sm md:text-base">{feat.featureName}</span>
                      <span className="block text-[11px] text-slate-500 font-bold uppercase tracking-wider mt-1">{feat.category}</span>
                    </td>
                    
                    {/* SlingVerse */}
                    <td className="p-6 border-l border-white/5 bg-accent/5">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-200 font-sans leading-relaxed">{feat.slingVerse.detail}</span>
                      </div>
                    </td>

                    {/* Traditional Agency */}
                    <td className="p-6 border-l border-white/5">
                      <div className="flex items-start gap-2.5">
                        {feat.traditionalAgency.supported ? (
                          <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                        )}
                        <span className="text-xs text-slate-400 font-sans leading-relaxed">{feat.traditionalAgency.detail}</span>
                      </div>
                    </td>

                    {/* Freelancer */}
                    <td className="p-6 border-l border-white/5">
                      <div className="flex items-start gap-2.5">
                        {feat.freelancer.supported ? (
                          <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                        )}
                        <span className="text-xs text-slate-400 font-sans leading-relaxed">{feat.freelancer.detail}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Model Analysis Section */}
        <section className="mb-24">
          <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-8 border-l-4 border-l-accent pl-4">
            Detailed Model Diagnostics
          </h2>

          {/* Model tabs selector */}
          <div className="flex border-b border-white/10 mb-8 max-w-2xl">
            {(Object.keys(comparisonModels) as Array<"slingVerse" | "traditionalAgency" | "freelancer">).map((key) => (
              <button
                key={key}
                onClick={() => setActiveModelTab(key)}
                role="tab"
                aria-selected={activeModelTab === key}
                className={`flex-1 py-4 text-center font-display font-extrabold text-sm md:text-base border-b-2 transition-all duration-300 ${
                  activeModelTab === key
                    ? 'border-accent text-accent'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {comparisonModels[key].title}
              </button>
            ))}
          </div>

          {/* Tab Content Box */}
          <div className="bg-slate-950/40 backdrop-blur-md p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl shadow-slate-900/30 glow-border relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl -z-10" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Pros & Cons list */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    Key Strengths
                  </h3>
                  <ul className="space-y-3">
                    {comparisonModels[activeModelTab].pros.map((pro, i) => (
                      <li key={i} className="text-sm text-slate-300 flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-slate-500" />
                    Trade-Offs & Constraints
                  </h3>
                  <ul className="space-y-3">
                    {comparisonModels[activeModelTab].cons.map((con, i) => (
                      <li key={i} className="text-sm text-slate-400 flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-600 mt-2 shrink-0" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Suitable For & Pricing Range */}
              <div className="bg-slate-900/60 p-8 rounded-3xl border border-white/5 flex flex-col justify-between">
                <div className="space-y-6">
                  <div>
                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest block mb-1">Pricing Model</span>
                    <p className="text-white font-display font-extrabold text-2xl">
                      {comparisonModels[activeModelTab].pricingRange}
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-accent-blue uppercase tracking-widest block mb-1">Ideal Client Profile</span>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {comparisonModels[activeModelTab].suitableFor}
                    </p>
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-slate-500">slingverse.in / comparison</span>
                  {activeModelTab === 'slingVerse' && (
                    <span className="px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-[10px] font-bold uppercase tracking-wider text-accent">
                      Highly Recommended
                    </span>
                  )}
                </div>
              </div>

            </div>
          </div>
        </section>

        <section className="mb-24">
          <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-8 border-l-4 border-l-accent pl-4">
            Comparison Questions Buyers Ask
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {comparisonFaqs.map((item) => (
              <article key={item.question} className="rounded-2xl border border-white/10 bg-slate-950/40 p-6 shadow-xl shadow-slate-900/10">
                <h3 className="mb-3 text-lg font-display font-extrabold text-white">
                  {item.question}
                </h3>
                <p className="text-sm font-semibold leading-relaxed text-slate-300">
                  {item.answer}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-slate-950 via-slate-900/40 to-slate-950 border border-white/10 rounded-[3rem] p-8 md:p-16 relative overflow-hidden flex flex-col items-center text-center shadow-2xl shadow-slate-900/40 glow-border">
            <div className="absolute inset-0 bg-accent/5 rounded-full blur-3xl -z-10" />

            <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-display font-extrabold mb-6 tracking-tight leading-none">
              Ready to Accelerate Your AI Automation Pipeline?
            </h2>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl mb-8">
              Skip the agency bloat and freelancer instability. Work directly with senior software engineers and launch your custom product securely in weeks.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button
                as={Link}
                href="/contact"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto rounded-2xl gap-2 shadow-xl shadow-accent/20"
              >
                Launch Your MVP Now
                <ArrowUpRight className="w-4 h-4" />
              </Button>
              <Button
                as={Link}
                href="/about"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto rounded-2xl"
              >
                Learn About Our Group
              </Button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
export default ComparisonPage;
