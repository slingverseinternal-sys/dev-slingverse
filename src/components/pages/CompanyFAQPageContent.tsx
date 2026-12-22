"use client";

import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronDown,
  Search,
  ArrowLeft,
  MessageSquare,
  Phone,
  Mail
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { companyFaqs, FAQItem } from '../../data/companyFaqs';
import { Button } from '../ui/Button';

interface CompanyFAQPageContentProps {
  faqs?: FAQItem[];
}

const CompanyFAQPageContent: React.FC<CompanyFAQPageContentProps> = ({
  faqs = []
}) => {
  const navigate = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [openIndexes, setOpenIndexes] = useState<Record<number, boolean>>({
    0: true
  });

  // Use CMS FAQs when available, otherwise use local FAQs.
  const activeFaqs = useMemo(() => {
    return faqs.length ? faqs : companyFaqs;
  }, [faqs]);

  // Search through all FAQs.
  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) return activeFaqs;

    const query = searchQuery.toLowerCase();

    return activeFaqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
    );
  }, [searchQuery, activeFaqs]);

  // Accordion functionality.
  const toggleAccordion = (idx: number) => {
    setOpenIndexes((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  // FAQPage structured data.
  const faqSchema = useMemo(() => {
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": activeFaqs.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer.replace(/<[^>]*>/g, "")
        }
      }))
    };
  }, [activeFaqs]);

  // Breadcrumb structured data.
  const breadcrumbSchema = useMemo(() => {
    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.slingverse.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "FAQs",
          "item": "https://www.slingverse.in/faq"
        }
      ]
    };
  }, []);

  // Organization structured data.
  const organizationSchema = useMemo(() => {
    return {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "SlingVerse Technology Pvt Ltd",
      "url": "https://www.slingverse.in",
      "logo": "https://www.slingverse.in/logo.svg",
      "email": "contact@slingverse.in",
      "telephone": "+91-7044399907",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Kolkata",
        "addressRegion": "West Bengal",
        "addressCountry": "India"
      },
      "description":
        "SlingVerse Technology Pvt Ltd provides AI automation, custom software, website, and mobile app development services for Indian and international clients.",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-7044399907",
        "contactType": "customer support",
        "email": "contact@slingverse.in",
        "availableLanguage": ["English", "Hindi", "Bengali"]
      }
    };
  }, []);

  // Service structured data.
  const serviceSchemas = useMemo(() => {
    return [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "AI Automation",
        "provider": {
          "@type": "Organization",
          "name": "SlingVerse Technology Pvt Ltd",
          "url": "https://www.slingverse.in"
        },
        "description":
          "SlingVerse Technology Pvt Ltd provides premier AI automation services for Indian and international businesses, deploying custom LLM pipelines, AI chatbots, customer support integrations, and workflow optimisations.",
        "areaServed": ["IN", "US", "GB", "AU", "AE"],
        "serviceType": "AI Automation"
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Custom Software Development",
        "provider": {
          "@type": "Organization",
          "name": "SlingVerse Technology Pvt Ltd",
          "url": "https://www.slingverse.in"
        },
        "description":
          "SlingVerse Technology Pvt Ltd provides end-to-end custom software development services in India and globally, including dashboards, admin panels, CRM and ERP software, and custom business tools.",
        "areaServed": ["IN", "US", "GB", "AU", "AE"],
        "serviceType": "Custom Software Development"
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Website Development",
        "provider": {
          "@type": "Organization",
          "name": "SlingVerse Technology Pvt Ltd",
          "url": "https://www.slingverse.in"
        },
        "description":
          "SlingVerse Technology Pvt Ltd provides conversion-focused website development, building high-performance React/Next.js corporate websites, landing pages, and content management systems (CMS) optimized for search engines.",
        "areaServed": ["IN", "US", "GB", "AU", "AE"],
        "serviceType": "Website Development"
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Mobile App Development",
        "provider": {
          "@type": "Organization",
          "name": "SlingVerse Technology Pvt Ltd",
          "url": "https://www.slingverse.in"
        },
        "description":
          "SlingVerse Technology Pvt Ltd provides native-performance cross-platform iOS and Android mobile app development using React Native and Flutter, ensuring seamless integration with secure cloud APIs.",
        "areaServed": ["IN", "US", "GB", "AU", "AE"],
        "serviceType": "Mobile App Development"
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Digital Marketing",
        "provider": {
          "@type": "Organization",
          "name": "SlingVerse Technology Pvt Ltd",
          "url": "https://www.slingverse.in"
        },
        "description":
          "SlingVerse Technology Pvt Ltd provides performance-based digital marketing, SEO, Google Ads, Meta Ads, B2B lead generation, attribution, and analytics configuration services.",
        "areaServed": ["IN", "US", "GB", "AU", "AE"],
        "serviceType": "Digital Marketing"
      },
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "CRM & ERP Development",
        "provider": {
          "@type": "Organization",
          "name": "SlingVerse Technology Pvt Ltd",
          "url": "https://www.slingverse.in"
        },
        "description":
          "SlingVerse Technology Pvt Ltd provides customized CRM and ERP business systems, legacy integration bridges, unified reporting dashboards, and operational databases without user seat licensing fees.",
        "areaServed": ["IN", "US", "GB", "AU", "AE"],
        "serviceType": "CRM & ERP Development"
      }
    ];
  }, []);

  return (
    <div className="pt-28 bg-transparent min-h-screen text-slate-100 pb-24 relative overflow-hidden">

      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema)
        }}
      />

      {serviceSchemas.map((schema, sIdx) => (
        <script
          key={sIdx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema)
          }}
        />
      ))}

      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] -z-10" />

      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-accent-blue/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">

        {/* Navigation & Breadcrumbs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">

          <div className="flex items-center gap-3">

            <button
              onClick={() => navigate.push('/')}
              className="w-10 h-10 rounded-full border border-white/10 bg-slate-900/60 flex items-center justify-center hover:bg-slate-800 hover:text-white transition-colors cursor-pointer group shadow-sm"
              aria-label="Back to Homepage"
            >
              <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
            </button>

            <div className="flex gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
              <span
                onClick={() => navigate.push('/')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Home
              </span>

              <span>/</span>

              <span className="text-accent">
                Company FAQs
              </span>
            </div>

          </div>

          {/* Search FAQs */}
          <div className="flex-1 max-w-sm text-right">

            <div className="relative">

              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />

              <input
                type="text"
                placeholder="Search across all 50 brand FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-900/40 border border-white/10 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-accent w-full rounded-full pl-10 pr-4 py-2 transition-colors"
                aria-label="Search frequently asked questions"
              />

            </div>

            {searchQuery && (
              <div
                className="text-xs text-slate-400 mt-2"
                aria-live="polite"
              >
                Found {filteredFaqs.length} results matching your search
              </div>
            )}

          </div>

        </div>

        {/* FAQs List - All FAQs Rendered Immediately */}
        <div className="space-y-4 max-w-4xl mx-auto mb-20">

          {filteredFaqs.length > 0 ? (

            <>
              {filteredFaqs.map((faq, idx) => {

                const isOpen = !!openIndexes[idx];

                return (
                  <div
                    key={faq.id}
                    className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${
                      isOpen
                        ? 'border-accent/40 bg-slate-900/60 shadow-lg shadow-accent/5'
                        : 'border-white/10 bg-slate-950/40 hover:border-white/20 hover:bg-slate-900/40'
                    }`}
                  >

                    <button
                      onClick={() => toggleAccordion(idx)}
                      className="w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${idx}`}
                    >

                      <h3
                        className={`text-base md:text-lg font-bold pr-8 transition-colors ${
                          isOpen
                            ? 'text-white font-display'
                            : 'text-slate-200'
                        }`}
                      >
                        {faq.id}. {faq.question}
                      </h3>

                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-300 ${
                          isOpen
                            ? 'bg-accent border-accent text-white rotate-180'
                            : 'bg-transparent border-white/20 text-slate-400'
                        }`}
                      >
                        <ChevronDown className="w-5 h-5" />
                      </div>

                    </button>

                    {/* <div
                      id={`faq-answer-${idx}`}
                      className="transition-all duration-300 ease-in-out overflow-hidden"
                      style={{
                        maxHeight: isOpen ? "1000px" : "0px",
                        opacity: isOpen ? 1 : 0,
                        pointerEvents: isOpen ? "auto" : "none"
                      }}
                      aria-hidden={!isOpen}
                    >

                      <div
                        className="px-6 pb-6 text-slate-300 leading-relaxed text-sm md:text-base border-t border-white/5 pt-4"
                        dangerouslySetInnerHTML={{
                          __html: faq.answer
                        }}
                      />

                    </div> */}
                    <div
  id={`faq-answer-${idx}`}
  hidden={!isOpen}
  className="transition-all duration-300 ease-in-out"
>
  <div
    className="px-6 pb-6 text-slate-300 leading-relaxed text-sm md:text-base border-t border-white/5 pt-4"
    dangerouslySetInnerHTML={{
      __html: faq.answer || ""
    }}
  />
</div>

                  </div>
                );
              })}
            </>

          ) : (

            <div className="text-center py-16 rounded-3xl border border-white/5 bg-slate-950/20 text-slate-400">
              No answers matched your query. Please try searching other keywords!
            </div>

          )}

        </div>

        {/* CTA Block */}
        <div className="max-w-4xl mx-auto">

          <div className="relative bg-gradient-to-br from-indigo-950/40 via-slate-950/60 to-blue-950/40 border border-white/10 rounded-[2.5rem] p-8 md:p-12 overflow-hidden text-center glow-border shadow-2xl backdrop-blur-md">

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[80px] -z-10" />

            <h2 className="text-white text-2xl md:text-3xl font-display font-extrabold mb-4 leading-snug">
              Need AI Automation, Custom Software, Web Development,
              <br className="hidden md:inline" />
              or Mobile App Development Support?
            </h2>

            <p className="text-slate-300 text-sm md:text-base mb-8 max-w-2xl mx-auto leading-relaxed">
              Contact SlingVerse at{' '}
              <span className="text-accent font-semibold">
                contact@slingverse.in
              </span>{' '}
              or call/WhatsApp{' '}
              <span className="text-accent-blue font-semibold">
                +91 70443 99907
              </span>{' '}
              to discuss your project parameters with our senior engineers.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">

              <Button
                as="a"
                href="mailto:contact@slingverse.in"
                size="md"
                className="gap-2 shrink-0 hover:scale-105 active:scale-95 transition-transform"
              >
                <Mail className="w-4 h-4" />
                Email Us
              </Button>

              <Button
                as="a"
                href="https://wa.me/917044399907"
                target="_blank"
                rel="noopener noreferrer"
                size="md"
                variant="secondary"
                className="bg-slate-900 border border-white/10 text-white hover:bg-slate-800 gap-2 shrink-0 hover:scale-105 active:scale-95 transition-transform"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                Chat on WhatsApp
              </Button>

              <Button
                as="a"
                href="tel:+917044399907"
                size="md"
                variant="ghost"
                className="text-slate-300 hover:text-white border border-white/5 hover:border-white/20 gap-2 shrink-0 hover:scale-105 active:scale-95 transition-transform"
              >
                <Phone className="w-4 h-4 text-accent-blue" />
                Call Helpline
              </Button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default CompanyFAQPageContent;
