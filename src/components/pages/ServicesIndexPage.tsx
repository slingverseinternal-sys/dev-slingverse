"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  ChevronDown, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Cpu,
  Database,
  Link,
  Laptop,
  ShoppingBag,
  Globe
} from 'lucide-react';
import { servicesData } from '@/data/servicesData';
import { Button } from '../ui/Button';
import { ProposalForm } from '../ui/ProposalForm';

const ServicesIndexPage: React.FC = () => {
  const router = useRouter();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const handleScrollToForm = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const servicesList = [
    {
      slug: "ai-automation",
      title: "AI Automation & Agents",
      badge: "Cognitive Operations",
      desc: "Eliminate administrative bottlenecks. We engineer custom AI agents, LLM pipelines, and cognitive document extraction tools to automate manual operations safely.",
      checklist: ["Bespoke AI Agents", "LLM integrations", "Vector DB & Embeddings", "Data Parsing Pipelines"],
      icon: Cpu,
    },
    {
      slug: "custom-software",
      title: "Custom Software Engineering",
      badge: "Tailored Platforms",
      desc: "Ditch bloated subscription SaaS. We design secure, compliant, and normalized database backbones, private APIs, and custom operations platforms from scratch.",
      checklist: ["Enterprise Softwares", "Secure API Systems", "Normalized Databases", "100% IP Ownership"],
      icon: Database,
    },
    {
      slug: "web-development",
      title: "SEO & Web Development",
      badge: "High-Fidelity Web",
      desc: "Establish search dominance. We code responsive, lightning-fast business websites, e-commerce stores, and Next.js portals built for high conversion ranks.",
      checklist: ["Next.js Web Apps", "SEO-Friendly Schema", "Shopify & WordPress", "Page Speeds < 2s"],
      icon: Laptop,
    },
    {
      slug: "mobile-app-development",
      title: "Mobile App Development",
      badge: "iOS & Android",
      desc: "Deliver premium mobile viewports. We compile native-feeling cross-platform iOS and Android applications utilizing React Native and Flutter frameworks.",
      checklist: ["React Native & Flutter", "App Store Publishing", "Fluid UI/UX Layouts", "Offline Capabilities"],
      icon: Zap,
    },
    {
      slug: "shopify-development",
      title: "Shopify Store Development",
      badge: "E-Commerce Growth",
      desc: "Design, build, and migrate high-converting Shopify stores. Custom themes, Liquid optimization, payment gateways, and Shopify Plus builds.",
      checklist: ["Custom Liquid Themes", "WooCommerce to Shopify Migration", "Shopify Plus & B2B", "Mobile Checkout Optimization"],
      icon: ShoppingBag,
    },
    {
      slug: "wordpress-development",
      title: "WordPress & WooCommerce",
      badge: "Custom CMS & Stores",
      desc: "Hand-coded custom WordPress themes and WooCommerce stores engineered for speed (<2s), security hardening, and Headless Next.js architectures.",
      checklist: ["Hand-Coded Themes", "WooCommerce Integration", "Site Rescue & Speed Audit", "Headless Next.js Builds"],
      icon: Globe,
    },
    {
      slug: "crm-erp-development",
      title: "CRM & ERP Automations",
      badge: "Centralized Systems",
      desc: "Unify department silos. We build centralized business intelligence dashboards, inventory telemetry trackers, and sales CRM software pipelines.",
      checklist: ["Sales pipeline CRM", "Operational ERPs", "Live Analytics Panels", "Unlimited User Seats"],
      icon: ShieldCheck,
    },
    {
      slug: "digital-marketing",
      title: "Performance Marketing",
      badge: "Conversion Scaling",
      desc: "Acquire clients efficiently. We configure Tag Manager tracking, GA4 attribution, server-side pixels, Google Ads, and revenue-centric campaigns.",
      checklist: ["Google PPC Search Ads", "Meta Paid Media", "Attribution tag Validation", "Looker Studio Dashboards"],
      icon: Link,
    }
  ];

  const processSteps = [
    {
      step: "01",
      title: "Operations & Code Audit",
      desc: "We analyze your existing workflows, database schemas, and administrative drag to isolate automation targets yielding maximum ROI."
    },
    {
      step: "02",
      title: "System Design & Schema",
      desc: "Our architects model normalized databases, outline private API endpoints, and sketch high-fidelity UI layout mockups."
    },
    {
      step: "03",
      title: "Clean Modular Coding",
      desc: "We write clean, strictly-typed TS code, integrate securely with third-party channels, and setup closed-loop models."
    },
    {
      step: "04",
      title: "QA & Integration Testing",
      desc: "Rigorous stress testing of query latencies, API payloads, validation logs, and browser loading configurations."
    },
    {
      step: "05",
      title: "Launch & CI/CD Telemetry",
      desc: "Deployment on high-availability cloud servers (AWS/Vercel) with active tracking scripts and database backup routines."
    },
    {
      step: "06",
      title: "Continuous SLA Updates",
      desc: "Dedicated post-launch maintenance, model fine-tuning, security patches, and incremental feature developments."
    }
  ];

  const faqItems = [
    {
      q: "How does SlingVerse charge for custom software and AI systems?",
      a: "We operate on a clear, milestone-based pricing model. Every project includes a detailed scope of work (SOW) outlining delivery phases, and payment is tied directly to completed features. Once final milestones are delivered, you retain 100% ownership of the code and intellectual property with zero recurring license fees."
    },
    {
      q: "Who owns the code and intellectual property (IP) of the platforms?",
      a: "Your company holds complete intellectual property ownership. Upon project sign-off and final payment, the entire source code repository, custom database schemas, server credentials, and assets are transferred directly to your administration."
    },
    {
      q: "Can custom systems integrate with our current databases and CRM tools?",
      a: "Absolutely. We routinely build secure API integration bridges and cloud middleware that synchronize data bidirectionally between your new custom dashboard and legacy systems, transport trackers, bank ledgers, or external databases."
    },
    {
      q: "How long does custom development and AI automation setup typically take?",
      a: "Web applications and simple AI agent integrations take 4 to 8 weeks. Larger custom software, ERP systems, or complex RAG integrations take 8 to 12 weeks from technical roadmap design to launch."
    }
  ];

  return (
    <div className="pt-24 bg-transparent min-h-screen text-slate-100">
      
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl -z-10" />

      {/* Hero Banner Section */}
      <section className="relative py-20 border-b border-white/10 bg-transparent overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left Content column */}
            <div className="max-w-3xl text-center lg:text-left flex flex-col items-center lg:items-start">

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6 leading-tight">
                {"High-Performance"} <span className="text-accent">{"Digital Services"}</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                {"Ditch bloated seat licenses and slow software backbones. We design, code, and deploy custom software systems, scalable databases, AI automation pipelines, and conversion-focused web viewports engineered around your operations."}
              </p>

              {/* Checklist Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 w-full max-w-md lg:max-w-none">
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <span className="text-sm font-semibold text-slate-300">{"100% Source Code Ownership"}</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <span className="text-sm font-semibold text-slate-300">{"No Seat-Based Licensing Fees"}</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <span className="text-sm font-semibold text-slate-300">{"Strict Compliance & Security"}</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <span className="text-sm font-semibold text-slate-300">{"API & Database Integration"}</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start">
                <Button 
                  onClick={handleScrollToForm}
                  variant="primary"
                  size="lg"
                  className="rounded-2xl shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  {"Book Strategy Call"}
                </Button>
                <Button 
                  onClick={() => router.push('/case-studies')}
                  variant="secondary"
                  size="lg"
                  className="rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  {"View Real Portfolios"}
                </Button>
              </div>
            </div>

            {/* Right Form column */}
            <div className="w-full max-w-xl mx-auto">
              <ProposalForm id="contact-form" sourcePage="Services Index" variant="large" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-20 bg-transparent border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-4">
              {"OUR CAPABILITIES"}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-6">
              {"Bespoke Technology Built for Scaling"}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {"We match modern development standards with custom business logic. Select a capabilities sector below to explore details."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div 
                  key={idx} 
                  onClick={() => router.push(`/services/${service.slug}`)}
                  className="p-8 rounded-[2.5rem] border border-white/10 bg-slate-950/40 backdrop-blur-md hover:border-accent/30 hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] cursor-pointer transition-all duration-300 glow-border flex flex-col justify-between h-full group"
                >
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-slate-900/60 border border-white/10 flex items-center justify-center shadow-md">
                        <Icon className="w-7 h-7 text-accent" />
                      </div>
                      <span className="px-3 py-1 rounded-full border border-accent/20 bg-accent/5 text-accent text-[9px] font-black uppercase tracking-wider">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-display font-extrabold text-white mb-3 group-hover:text-accent transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed font-semibold mb-6">
                      {service.desc}
                    </p>

                    <div className="space-y-2 border-t border-white/5 pt-4">
                      {service.checklist.map((item, cIdx) => (
                        <div key={cIdx} className="flex items-center gap-2.5">
                          <Check className="w-3.5 h-3.5 text-accent shrink-0" />
                          <span className="text-[11px] font-bold text-slate-300">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-6 group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-300 p-4 -mx-4 -mb-4 rounded-2xl">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">
                      {"Explore Architecture"}
                    </span>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors group-hover:translate-x-1" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-transparent border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-4">
              {"HOW WE WORK"}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-6">
              {"Audit, Architecture & Agile Delivery"}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {"We integrate engineering discipline with clear, milestone-driven workflow phases."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {processSteps.map((step, idx) => (
              <div 
                key={idx} 
                className="p-8 rounded-[2.5rem] border border-white/10 bg-slate-950/40 backdrop-blur-md relative overflow-hidden glow-border flex flex-col justify-between h-full hover:border-accent/20 transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-2xl -z-10" />
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-xs font-black uppercase tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                      {"Phase "}{step.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-display font-extrabold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed font-semibold">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-transparent">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-4">
              {"FAQ SECTION"}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-4">
              {"Frequently Asked Questions"}
            </h2>
            <p className="text-slate-400 text-xs">
              {"Read transparent answers regarding code ownership, software integration, pricing models, and support cycles."}
            </p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx}
                  className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${
                    isOpen 
                      ? 'border-accent/40 bg-slate-900/60 shadow-lg shadow-accent/5' 
                      : 'border-white/10 bg-slate-950/40 hover:border-white/20 hover:bg-slate-900/40'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left focus-visible:ring-2 focus-visible:ring-accent"
                    aria-expanded={isOpen}
                    aria-controls={`services-index-faq-answer-${idx}`}
                  >
                    <span className="text-sm font-bold text-white pr-4">
                      {item.q}
                    </span>
                    <ChevronDown 
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-accent' : ''
                      }`} 
                    />
                  </button>

                  

<div
  id={`services-index-faq-answer-${idx}`}
  hidden={!isOpen}
  className="p-6 pt-0 border-t border-white/5 text-xs text-slate-300 leading-relaxed font-semibold"
>
  {item.a}
</div>

                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-20 bg-transparent border-t border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="glow-border p-8 md:p-12 rounded-[3rem] border border-white/10 bg-slate-950/40 backdrop-blur-md shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent-blue/10 rounded-full blur-3xl -z-1" />
            
            <div className="max-w-2xl text-left">
              <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-4">
                {"Ready to Design Your Custom Strategy?"}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {"Talk directly to Sovik Roy Choudhury and the core engineering group to construct a custom-engineered roadmap specific to your enterprise workflows."}
              </p>
            </div>

            <Button 
              onClick={handleScrollToForm}
              variant="primary"
              size="lg"
              className="rounded-2xl shadow-lg shadow-accent/20 shrink-0 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {"Request Strategy Audit"}
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ServicesIndexPage;
