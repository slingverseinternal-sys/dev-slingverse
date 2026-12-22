"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import Image from 'next/image';
import {
  Check,
  ChevronDown
} from 'lucide-react';
import { servicePaaFaqs, servicesData } from '@/data/servicesData';
import { Button } from '../ui/Button';
import { ProposalForm } from '../ui/ProposalForm';
import Testimonials from '../sections/Testimonials';
import { cmsContent } from '@/data/cmsContent';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

interface ServicePageTemplateProps {
  slug: string;
}

const ServicePageTemplate: React.FC<ServicePageTemplateProps> = ({ slug }) => {
  const router = useRouter();
  const data = servicesData[slug];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  if (!data) return null;

  const answerSummary = data.heroDescription.split(/\s+/).slice(0, 50).join(' ');
  const faqItems = [...data.faqItems, ...servicePaaFaqs];
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": slug === 'ai-automation'
      ? "How to Implement AI Automation in Your Business"
      : data.processTitle,
    "description": data.processDescription,
    "step": data.processSteps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "name": step.title,
      "text": step.desc,
      "url": `https://www.slingverse.in/services/${slug}#step-${index + 1}`
    }))
  };

  const methodologySections = [
    {
      title: "1. Discovery grounded in business evidence",
      body: `Every ${data.heroTitleAccent.toLowerCase()} engagement begins with the operating reality behind the request. We interview process owners, review existing tools, map handoffs, and identify where delays, duplicate entry, weak visibility, or manual decisions affect the business. The team records current-state workflows and converts them into a prioritized problem map with measurable outcomes. Those outcomes may include cycle-time reduction, fewer support tickets, improved conversion, faster reporting, or lower operational risk. We also identify users, permissions, data sources, edge cases, and dependencies before recommending features. This creates a shared definition of value and prevents assumptions from becoming expensive development work.`,
    },
    {
      title: "2. Solution architecture and delivery planning",
      body: `Once priorities are clear, we design the technical approach around the required scale, security posture, integrations, and ownership model. Architecture work covers application boundaries, database design, API contracts, authentication, hosting, observability, and recovery requirements. Existing CRM, ERP, payment, analytics, or document systems are evaluated for data quality and integration constraints. We then divide the solution into independently testable releases, define acceptance criteria, and document technical risks. The resulting roadmap explains what belongs in the first production release, what can follow later, and which decisions need client approval. Stakeholders receive a practical plan tied to outcomes rather than a feature list with uncertain business impact.`,
    },
    {
      title: "3. Iterative design and engineering",
      body: `Delivery happens in short, reviewable increments. User journeys and interface states are designed alongside the data and API behavior required to support them, keeping the experience aligned with the underlying system. Engineers establish reusable foundations for permissions, validation, error handling, and monitoring before expanding feature depth. At regular demonstrations, stakeholders test real workflows and give feedback against the agreed acceptance criteria. Decisions, changes, and unresolved questions are captured as part of the delivery record. This cadence exposes usability or integration issues early, while they are still inexpensive to correct, and gives decision-makers continuous visibility into progress, scope, and the quality of the working product.`,
    },
    {
      title: "4. Quality, security, accessibility, and performance",
      body: `Quality assurance is built into each release instead of being postponed until launch. We test critical user paths, role permissions, validation rules, API failures, responsive layouts, and supported browsers. Automated checks cover stable business logic where they provide lasting value, while exploratory testing targets unusual inputs and real operational behavior. Security reviews examine authentication, authorization, data exposure, dependency risk, secrets, and auditability. Customer-facing interfaces are checked for keyboard access, focus behavior, readable contrast, semantic structure, and assistive-technology compatibility. Performance work addresses image delivery, rendering, caching, database queries, and third-party scripts. Findings are prioritized by user impact and release risk, then verified after correction.`,
    },
    {
      title: "5. Production launch and continuous improvement",
      body: `Before release, we confirm deployment steps, backups, environment configuration, monitoring, support ownership, and rollback procedures. Production launch is treated as an operational transition, not merely a code deployment. The client receives relevant documentation, administrative guidance, and knowledge transfer for the people responsible for the system. After launch, we monitor errors, performance, adoption signals, and the business measures defined during discovery. Early usage often reveals opportunities to simplify a workflow, improve reporting, or automate an additional decision. Those observations feed a prioritized improvement backlog, allowing the product to evolve from real evidence while preserving reliability, maintainability, and clear ownership of the technology.`,
    },
  ];

  const handleScrollToForm = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-24 bg-transparent min-h-screen text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl -z-10" />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          {
            label: slug
              .split('-')
              .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
              .join(' ')
          }
        ]}
      />

      {/* Hero Banner Section */}
      <section className="relative py-20 border-b border-white/10 bg-transparent overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left Content column */}
            <div className="max-w-3xl text-center lg:text-left flex flex-col items-center lg:items-start">

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white mb-6 leading-tight">
                {data.heroTitlePre} <span className="text-accent">{data.heroTitleAccent}</span>
                {data.heroTitlePost && ` ${data.heroTitlePost}`}
              </h1>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                {data.heroDescription}
              </p>


              {/* Checklist Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 w-full max-w-md lg:max-w-none">
                {data.checklistItems.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-center lg:justify-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-accent" />
                    </div>
                    <span className="text-sm font-semibold text-slate-300">{item}</span>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start">
                <Button
                  onClick={handleScrollToForm}
                  variant="primary"
                  size="lg"
                  className="rounded-2xl shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  {data.heroConsultationCTA}
                </Button>
                <Button
                  onClick={() => router.push('/case-studies')}
                  variant="secondary"
                  size="lg"
                  className="rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  {"View Case Studies"}
                </Button>
              </div>
            </div>

            {/* Right Form column */}
            <div className="w-full max-w-xl mx-auto">
              <ProposalForm id="contact-form" sourcePage={data.heroFormSourcePage} variant="large" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-transparent border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-4">
              {data.whyChooseBadge}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-6">
              {data.whyChooseTitle}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {data.whyChooseDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.whyChooseUsCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className="p-6 md:p-8 rounded-[2.5rem] border border-white/10 bg-slate-950/40 backdrop-blur-md hover:border-accent/30 hover:shadow-[0_0_25px_rgba(14,165,233,0.1)] transition-all duration-300 glow-border flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-slate-900/60 border border-white/10 flex items-center justify-center shadow-md mb-6">
                      <Icon className="w-5 h-5 text-accent" />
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
          <div className="mt-12 flex justify-center">
            <Button
              onClick={() => router.push('/contact')}
              variant="primary"
              size="lg"
              className="rounded-2xl shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {"Work With Us"}
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-transparent border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-4">
              {data.servicesBadge}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-6">
              {data.servicesTitle}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {data.servicesDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {data.servicesList.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-[2rem] border border-white/10 bg-slate-950/40 backdrop-blur-md hover:border-accent/30 hover:shadow-[0_0_20px_rgba(14,165,233,0.1)] transition-all duration-300 glow-border flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-slate-900/60 border border-white/10 flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <h3 className="text-sm font-display font-extrabold text-white mb-2 leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-slate-400 text-[11px] leading-relaxed font-medium">
                      {service.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-12 flex justify-center">
            <Button
              onClick={() => router.push('/contact')}
              variant="primary"
              size="lg"
              className="rounded-2xl shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {"Get Started with Our Services"}
            </Button>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-transparent border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-4">
              {data.processBadge}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-6">
              {data.processTitle}
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              {data.processDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.processSteps.map((step, idx) => (
              <div
                key={idx}
                id={`step-${idx + 1}`}
                className="p-6 md:p-8 rounded-[2.5rem] border border-white/10 bg-slate-950/40 backdrop-blur-md relative overflow-hidden glow-border flex flex-col justify-start h-full hover:border-accent/20 transition-all duration-300"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-2xl -z-10" />
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                      {"Step "}{step.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-display font-extrabold text-white">
                    {step.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Button
              onClick={() => router.push('/contact')}
              variant="primary"
              size="lg"
              className="rounded-2xl shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {"Consult on Our Process"}
            </Button>
          </div>
        </div>
      </section>



      {/* Stats & Capabilities Section */}
      <section className="py-20 bg-transparent border-b border-white/10 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent/5 blur-[120px] rounded-full -z-10 pointer-events-none" />

        {/* Master Capabilities Section Header */}
        <div className="max-w-7xl mx-auto px-6 mb-16 text-center z-10 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-4">
            {data.capabilitiesBadge}
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white mb-6">
            {data.capabilitiesTitle}
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
            {data.capabilitiesDescription}
          </p>
        </div>

        {/* Subsection 1: Trust Stats Banner */}
        <div className="max-w-7xl mx-auto px-6 mb-20 relative z-10">
          <div className="glow-border p-8 md:p-10 rounded-[2.5rem] border border-white/10 bg-slate-950/40 backdrop-blur-md shadow-xl shadow-slate-900/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-accent/5 opacity-30 pointer-events-none" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center items-center lg:divide-x divide-white/10 relative z-10">
              {data.stats.map((stat, idx) => (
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

        {/* Subsection 2 & 3: Industries We Serve & Tools & Technology (Side-by-Side on Desktop) */}
        <div className="py-20 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch lg:divide-x divide-white/10">

              {/* Left Column: Industries We Serve */}
              <div className="space-y-8 lg:pr-6 flex flex-col justify-start">
                <div className="text-center lg:text-left">
                  <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-4">
                    {data.capabilitiesIndustriesTitle}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed font-semibold max-w-xl mx-auto lg:mx-0">
                    {data.capabilitiesIndustriesDescription}
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {data.industries.map((ind, idx) => {
                    const Icon = ind.icon;
                    return (
                      <div
                        key={idx}
                        className="p-4 rounded-xl border border-white/10 bg-slate-950/40 backdrop-blur-md flex flex-col items-center justify-center hover:border-accent/30 transition-all shadow-md group cursor-default h-24"
                      >
                        <div className="w-8 h-8 flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110 text-accent">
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

              {/* Right Column: Tools & Technology */}
              <div className="space-y-8 lg:pl-6 flex flex-col justify-start">
                <div className="text-center lg:text-left">
                  <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-4">
                    {data.capabilitiesTechTitle}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed font-semibold max-w-xl mx-auto lg:mx-0">
                    {data.capabilitiesTechDescription}
                  </p>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                  {data.techTags.map((plat, idx) => {
                    const TechIcon = plat.icon;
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

            {/* CTA Button at the bottom of the entire section */}
            <div className="mt-16 flex justify-center">
              <Button
                onClick={() => router.push('/contact')}
                variant="primary"
                size="lg"
                className="rounded-2xl shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {data.capabilitiesCTA}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-transparent border-b border-white/10 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-6">
            {data.bottomCtaBadge}
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white mb-6 leading-tight">
            {data.bottomCtaTitle}
          </h2>
          <p className="text-slate-300 text-base leading-relaxed max-w-3xl mx-auto mb-10">
            {data.bottomCtaDescription}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleScrollToForm}
              variant="primary"
              size="lg"
              className="rounded-2xl shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {data.bottomCtaPrimaryText}
            </Button>
            <Button
              onClick={handleScrollToForm}
              variant="secondary"
              size="lg"
              className="rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {data.bottomCtaSecondaryText}
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials data={cmsContent.testimonials} />


      {/* FAQ Section */}
      <section className="py-20 bg-transparent">
        <div className="max-w-4xl mx-auto px-6">

          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-slate-900/60 text-slate-400 text-[10px] font-black uppercase tracking-wider mb-4">
              {data.faqBadge}
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold text-white mb-4">
              {data.faqTitle}
            </h2>
            <p className="text-slate-400 text-xs">
              {data.faqDescription}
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
                    aria-controls={`service-faq-answer-${idx}`}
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

                  {/* <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div id={`service-faq-answer-${idx}`} className="p-6 pt-0 border-t border-white/5 text-xs text-slate-300 leading-relaxed font-semibold">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence> */}

<div
  id={`service-faq-answer-${idx}`}
  hidden={!isOpen}
  className="p-6 pt-0 border-t border-white/5 text-xs text-slate-300 leading-relaxed font-semibold"
>
  {item.a}
</div>

                </div>
              );
            })}
          </div>
          <div className="mt-12 flex justify-center">
            <Button
              onClick={() => router.push('/contact')}
              variant="primary"
              size="lg"
              className="rounded-2xl shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {"Still Have Questions? Contact Us"}
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-20 bg-transparent border-b border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="glow-border p-8 md:p-12 rounded-[3rem] border border-white/10 bg-slate-950/40 backdrop-blur-md shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent-blue/10 rounded-full blur-3xl -z-1" />

            <div className="max-w-2xl text-left">
              <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-4">
                {data.finalBannerTitle}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {data.finalBannerDescription}
              </p>
            </div>

            <Button
              onClick={() => router.push('/contact')}
              variant="primary"
              size="lg"
              className="rounded-2xl shadow-lg shadow-accent/20 shrink-0 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {data.finalBannerCTA}
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ServicePageTemplate;
