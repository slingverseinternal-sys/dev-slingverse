"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  Settings,
  Cpu,
  Zap,
  ShieldCheck,
  ChevronDown,
  Layers,
  Database,
  Award,
  Building,
  Activity,
  DollarSign,
  Truck,
  GraduationCap,
  Hammer,
  Home,
  HeartPulse,
  Coins,
  ShoppingCart,
  Plane,
  Factory,
  Scale,
  Briefcase,
  ArrowRight
} from 'lucide-react';
import { Button } from '../ui/Button';
import { ProposalForm } from '../ui/ProposalForm';
import Image from 'next/image';
import { caseStudies } from '@/data/content/caseStudiesPage';
import { getCaseStudyHref } from '@/lib/caseStudyUrls';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

const IndustriesPage: React.FC = () => {
  const router = useRouter();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const industriesList = [
    {
      icon: Building,
      title: "Real Estate & Construction",
      desc: "We build custom property listing systems, interactive client dashboards, CRM interfaces for sales agents, and automated lead tracking pipelines that sync with external listing APIs."
    },
    {
      icon: Activity,
      title: "Healthcare & Life Sciences",
      desc: "Our architects construct HIPAA-compliant patient management portals, telemedicine interfaces, and secure medical database schemas to improve scheduling and record keeping."
    },
    {
      icon: DollarSign,
      title: "Fintech & Banking Systems",
      desc: "Deploy highly secure financial ledger platforms, payment sync gateways, accounting middleware, and centralized operations databases featuring end-to-end encryption."
    },
    {
      icon: Truck,
      title: "Logistics & Fleet Management",
      desc: "Centralize dispatch logs, track fleet locations, automate invoicing queues, and connect warehouse inventory databases with real-time operations dashboards."
    },
    {
      icon: Hammer,
      title: "Manufacturing & Supply Chain",
      desc: "Streamline raw material tracking, schedule workflows, coordinate production steps, and unify disconnected inventory tools into custom ERP software."
    },
    {
      icon: GraduationCap,
      title: "Education & Learning Management",
      desc: "Build custom LMS platforms, student enrollment databases, interactive testing widgets, and automated grading dashboards to reduce administrative tasks."
    }
  ];

  const industryCaseStudies = caseStudies.slice(0, 6);

  const whyChooseUsCards = [
    {
      icon: ShieldCheck,
      title: "Compliance & Security Centric",
      desc: "We adapt code to meet strict industry standards, integrating secure authorization protocols (HIPAA, SOC 2, GDPR) into every application."
    },
    {
      icon: Database,
      title: "Bespoke Database Schema",
      desc: "We do not use generic database structures. We design normalized, high-performance database architectures specific to your industry's datasets."
    },
    {
      icon: Zap,
      title: "Fast API Integrations",
      desc: "We securely connect your new custom software with existing third-party platforms, MLS APIs, ledger systems, and payment portals."
    }
  ];

  const customizationSteps = [
    {
      step: "01",
      title: "Compliance & Security Mapping",
      desc: "We analyze regulatory parameters (HIPAA, GDPR, SOC 2) and specify target encryption requirements for your sector."
    },
    {
      step: "02",
      title: "Custom Data Schema Modeling",
      desc: "We design normalized Postgres/MongoDB schemas tailored around your exact inventory, properties, or patient data flows."
    },
    {
      step: "03",
      title: "Secure API Bridge Setup",
      desc: "We build dedicated sync routes connecting external listing grids, financial ledgers, or logistics logs into your CRM."
    },
    {
      step: "04",
      title: "Strict Vulnerability QA",
      desc: "We execute robust stress testing of data payloads, check role permission access vectors, and perform penetration scans."
    }
  ];

  const statsList = [
    { value: "6+", label: "Industries Served" },
    { value: "100%", label: "Compliance Score" },
    { value: "20+", label: "API Integrations" },
    { value: "50+", label: "Client Portals Built" }
  ];

  const capIndustries = [
    { name: "Real Estate", icon: Home },
    { name: "Healthcare", icon: HeartPulse },
    { name: "Education", icon: GraduationCap },
    { name: "Ecommerce", icon: ShoppingCart },
    { name: "Finance", icon: Coins },
    { name: "Manufacturing", icon: Factory },
    { name: "Legal Services", icon: Scale },
    { name: "Construction", icon: Building },
    { name: "Logistics", icon: Truck },
    { name: "Corporate Operations", icon: Briefcase }
  ];

  const techTags = [
    { name: "PostgreSQL", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
    { name: "Next.js", logoUrl: "https://www.vectorlogo.zone/logos/nextjs/nextjs-icon.svg" },
    { name: "Node.js", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "MongoDB", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "React Native", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "AWS Security", logoUrl: "https://www.vectorlogo.zone/logos/amazon_aws/amazon_aws-icon.svg" },
    { name: "OAuth 2.0", icon: ShieldCheck },
    { name: "FastAPI", icon: Zap }
  ];

  const faqItems = [
    {
      q: "How does SlingVerse ensure compliance with industry standards like HIPAA or GDPR?",
      a: "Compliance is engineered into our system designs from day one. We implement end-to-end data encryption (AES-256), secure HTTPS connections, role-based access control (RBAC), multi-factor authentication (MFA), and audit log telemetry to ensure full compliance with regulatory parameters like HIPAA for healthcare or GDPR for international B2B data."
    },
    {
      q: "Can you build integrations for industry-specific APIs like MLS or bank ledgers?",
      a: "Yes. Our team regularly builds secure integration bridges for real estate listing platforms (RETS/Reso Web API), payment gateways (Stripe, Plaid), logistics tools, and accounting packages."
    },
    {
      q: "Do we get custom-tailored database designs or a generic setup?",
      a: "Every database we build is designed specifically around your operational datasets and query patterns. We model normalized schemas in PostgreSQL, MySQL, or MongoDB, optimizing indices to ensure fast query responses under heavy database loads."
    },
    {
      q: "How long does it take to develop an industry-specific custom ERP or CRM?",
      a: "Developing an industry-tailored CRM or ERP application typically takes 8 to 12 weeks. We follow a modular release cycle so you can test features and verify logic as we build."
    }
  ];

  const handleScrollToForm = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-24 bg-transparent min-h-screen text-slate-100">

      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl -z-10" />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Industries' }
        ]}
      />

      {/* Hero Banner Section */}
      <section className="relative py-20 border-b border-white/10 bg-transparent overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left Content column */}
            <div className="max-w-3xl text-center lg:text-left flex flex-col items-center lg:items-start">

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6 leading-tight">
                {"Bespoke Technology"} <span className="text-accent">{"Tailored To Your Industry"}</span>
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                {"Generic software limits business efficiency. We design and build custom software architectures, AI automation pipelines, and central databases engineered to meet the compliance, integration, and security requirements of your specific B2B industry."}
              </p>

              {/* Hero Checklist Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 w-full max-w-md lg:max-w-none">
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <span className="text-sm font-semibold text-slate-300">{"Compliance (HIPAA, GDPR) Built-in"}</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <span className="text-sm font-semibold text-slate-300">{"Custom Database Schema Designs"}</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <span className="text-sm font-semibold text-slate-300">{"Secure End-to-End API Bridges"}</span>
                </div>
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-accent" />
                  </div>
                  <span className="text-sm font-semibold text-slate-300">{"Complete Source IP Ownership"}</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Button
                  onClick={handleScrollToForm}
                  variant="primary"
                  size="lg"
                  className="rounded-2xl shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  {"Consult Industry Experts"}
                </Button>
                <Button
                  onClick={() => router.push('/case-studies')}
                  variant="secondary"
                  size="lg"
                  className="rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  {"Explore Case Portfolios"}
                </Button>
              </div>
            </div>

            {/* Right Form column */}
            <div className="w-full max-w-xl mx-auto">
              <ProposalForm id="contact-form" sourcePage="Industries Page" variant="large" />
            </div>
          </div>
        </div>
      </section>

      {/* Problems We Solve Section */}
      <section className="py-20 bg-transparent border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-4">
              {"PROBLEMS WE SOLVE"}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-6">
              {"What Industry Problems Do Custom Tech Solutions Solve?"}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {"Off-the-shelf software packages fail to accommodate unique industry processes, security requirements, and data standards. Custom technology puts industry compliance first."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl border border-white/10 bg-slate-950/40 backdrop-blur-md glow-border">
              <h3 className="text-lg font-display font-extrabold text-white mb-3">{"1. Regulatory Compliance Gaps"}</h3>
              <p className="text-slate-400 text-xs leading-relaxed font-semibold">
                {"Healthcare systems, fintech networks, and legal databases require strict data protection. We integrate AES-256 data encryption and secure RBAC schemas to satisfy regulatory parameters like HIPAA and GDPR."}
              </p>
            </div>
            <div className="p-8 rounded-3xl border border-white/10 bg-slate-950/40 backdrop-blur-md glow-border">
              <h3 className="text-lg font-display font-extrabold text-white mb-3">{"2. Fragmented API Syncing"}</h3>
              <p className="text-slate-400 text-xs leading-relaxed font-semibold">
                {"Real estate MLS systems, transport trackers, and bank ledger portals run on separate, custom APIs. We build custom API connectors to sync these databases into your central CRM or ERP."}
              </p>
            </div>
            <div className="p-8 rounded-3xl border border-white/10 bg-slate-950/40 backdrop-blur-md glow-border">
              <h3 className="text-lg font-display font-extrabold text-white mb-3">{"3. Uncentralized Reporting"}</h3>
              <p className="text-slate-400 text-xs leading-relaxed font-semibold">
                {"Analyzing inventory, lead conversion, or sales metrics across siloed tools takes time. Centralized operations dashboards aggregate telemetry data, giving decision-makers real-time visibility."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve List */}
      <section className="py-20 bg-transparent border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-4">
              {"INDUSTRIES WE SERVE"}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-6">
              {"Tailored Software Solutions Built for Your B2B Sector"}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {"Explore how we customize software interfaces, database schemas, and compliance protocols for high-stakes industries."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industriesList.map((ind, idx) => {
              const Icon = ind.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-[2.5rem] border border-white/10 bg-slate-950/40 backdrop-blur-md relative overflow-hidden glow-border flex flex-col justify-between h-full hover:border-accent/30 transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-2xl -z-10" />
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-slate-900/60 border border-white/10 flex items-center justify-center shadow-md mb-6 text-accent">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-display font-extrabold text-white mb-3">
                      {ind.title}
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed font-semibold">
                      {ind.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industry Case Studies */}
      <section className="py-20 bg-slate-950/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <p className="text-sm font-bold text-accent mb-3">Industry case studies</p>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-6">
              Sector Challenges Translated into Working Systems
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Explore how industry workflows, data constraints, and operating priorities shape the software and automation approach for each engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industryCaseStudies.map((caseStudy) => (
              <article key={caseStudy.id} className="border border-white/10 bg-slate-950/60 overflow-hidden rounded-lg group">
                <Link href={getCaseStudyHref(caseStudy)} className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-white/10">
                    <Image
                      src={caseStudy.image}
                      alt={`${caseStudy.title} case study`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-bold text-accent mb-3">{caseStudy.industry}</p>
                    <h3 className="text-lg font-display font-bold text-white leading-snug mb-3">
                      {caseStudy.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-6 mb-6 line-clamp-3">
                      {caseStudy.shortChallenge || caseStudy.summary}
                    </p>
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-white group-hover:text-accent transition-colors">
                      Read case study <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Customization Process Flow Section */}
      <section className="py-20 bg-transparent border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-4">
              {"OUR WORKFLOW"}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-6">
              {"Audited Process for Industry Customization"}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {"We adapt standard database architectures and pipelines to meet targeted regulatory benchmarks and systems requirements."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {customizationSteps.map((step, idx) => (
              <div
                key={idx}
                className="p-6 rounded-[2rem] border border-white/10 bg-slate-950/40 backdrop-blur-md relative overflow-hidden glow-border flex flex-col justify-between h-full"
              >
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-accent bg-accent/10 px-2.5 py-1 rounded-full border border-accent/25 mb-4 inline-block">
                    {"Step "}{step.step}
                  </span>
                  <h3 className="text-base font-display font-bold text-white mt-2 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 text-[11px] leading-relaxed font-semibold">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats & Core Capabilities Section */}
      <section className="py-20 bg-transparent border-b border-white/10 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent/5 blur-[120px] rounded-full -z-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 mb-16 text-center z-10 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-4">
            {"INTEGRATIONS & CAPABILITIES"}
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white mb-6">
            {"Impact Metrics & Integrations Stack"}
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
            {"We design compliant databases, connect complex APIs, and run stress tests to ensure reliable business backplanes."}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="max-w-7xl mx-auto px-6 mb-20 relative z-10">
          <div className="glow-border p-8 md:p-10 rounded-[2.5rem] border border-white/10 bg-slate-950/40 backdrop-blur-md shadow-xl shadow-slate-900/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-accent/5 opacity-30 pointer-events-none" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center items-center lg:divide-x divide-white/10 relative z-10">
              {statsList.map((stat, idx) => (
                <div key={idx} className="lg:px-4 group transition-all duration-300 hover:scale-105">
                  <div className="text-4xl md:text-5xl font-display font-black text-accent mb-2 drop-shadow-[0_0_15px_rgba(14,165,233,0.25)]">
                    {stat.value}
                  </div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-300 transition-colors">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side-by-side Capabilities & Tech lists */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch lg:divide-x divide-white/10">

            {/* Left Column: Sector Coverage */}
            <div className="space-y-8 lg:pr-6 flex flex-col justify-start">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-4">
                  {"Target Industries Covered"}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed font-semibold max-w-xl mx-auto lg:mx-0">
                  {"We customize database structures, dashboard layouts, and security rules based on target sector rules."}
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {capIndustries.map((ind, idx) => {
                  const Icon = ind.icon;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-xl border border-white/10 bg-slate-950/40 backdrop-blur-md flex flex-col items-center justify-center hover:border-accent/30 transition-all shadow-md group cursor-default h-24"
                    >
                      <div className="w-8 h-8 flex items-center justify-center mb-2 text-accent transition-transform duration-300 group-hover:scale-110">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-300 group-hover:text-white text-center transition-colors">
                        {ind.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Tech & Integrations */}
            <div className="space-y-8 lg:pl-6 flex flex-col justify-start">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-4">
                  {"Integrated Technologies"}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed font-semibold max-w-xl mx-auto lg:mx-0">
                  {"We orchestrate secure server layers and APIs to sync legacy data pipelines safely."}
                </p>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                {techTags.map((plat, idx) => {
                  const TechIcon = (plat as any).icon;
                  return (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-white/10 bg-slate-950/40 backdrop-blur-md flex flex-col items-center justify-center hover:border-accent/30 transition-all shadow-md group h-24"
                    >
                      <div className="w-8 h-8 flex items-center justify-center mb-1 transition-transform duration-300 group-hover:scale-110">
                        {plat.logoUrl ? (
                          <Image
                            src={plat.logoUrl}
                            alt={plat.name}
                            width={24}
                            height={24}
                            unoptimized
                            className="w-6 h-6 object-contain"
                            referrerPolicy="no-referrer"
                          />
                        ) : TechIcon ? (
                          <div className="text-accent">
                            <TechIcon className="w-6 h-6" />
                          </div>
                        ) : null}
                      </div>
                      <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest text-center group-hover:text-white transition-colors">
                        {plat.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-transparent border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-4">
              {"WHY CHOOSE US"}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-6">
              {"Industry-Specific Software Built for Measurable Output"}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {"We match our clean-code programming standards with strict regulatory guidelines, ensuring security and speed."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyChooseUsCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="p-6 md:p-8 rounded-[2.5rem] border border-white/10 bg-slate-950/40 backdrop-blur-md hover:border-accent/30 hover:shadow-[0_0_25px_rgba(14,165,233,0.1)] transition-all duration-300 glow-border flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-slate-900/60 border border-white/10 flex items-center justify-center shadow-md mb-6 text-accent">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-display font-extrabold text-white mb-3">
                      {card.title}
                    </h3>
                    <p className="text-slate-400 text-xs leading-relaxed font-medium">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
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
              {"Read transparent answers regarding compliance, integrations, custom databases, and development cycles."}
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
                    aria-controls={`industry-faq-answer-${idx}`}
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
  id={`industry-faq-answer-${idx}`}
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
                {"Ready to Build Your Dedicated Platform?"}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {"Partner with SlingVerse to deliver secure, compliant, and database-integrated custom software engineered for your sector."}
              </p>
            </div>

            <Button
              onClick={() => router.push('/contact')}
              variant="primary"
              size="lg"
              className="rounded-2xl shadow-lg shadow-accent/20 shrink-0 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {"Book Your Free Strategy Call Today"}
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default IndustriesPage;
