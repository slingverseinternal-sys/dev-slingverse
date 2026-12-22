import React from 'react';
import { Metadata } from 'next';
import ServicePageTemplate from '../../../components/pages/ServicePageTemplate';
import { generateSeoMetadata } from '@/lib/seo';
import { servicePaaFaqs, servicesData } from '@/data/servicesData';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata(
    "Legacy System Modernization & Revamping | SlingVerse",
    "Modernize legacy code, migrate to scalable cloud architecture, and build AEO and SEO-friendly enterprise systems. Secure and refactor outdated tech debt.",
    "/services/legacy-system-modernization"
  );
}

export default async function LegacySystemModernizationRoute() {
  const breadcrumb = {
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
        "name": "Services",
        "item": "https://www.slingverse.in/services"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Legacy System Modernization",
        "item": "https://www.slingverse.in/services/legacy-system-modernization"
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Legacy System Modernization",
    "serviceType": "Legacy Code Revamping & Cloud Migration",
    "provider": {
      "@type": "Organization",
      "name": "SlingVerse",
      "url": "https://www.slingverse.in"
    },
    "areaServed": ["India", "United States", "United Kingdom", "Europe", "Australia", "Middle East"],
    "description": "Comprehensive upgrade strategies from legacy code refactoring to complete platform cloud migrations, geared towards modern search (GEO) and AI readiness (AEO)."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Will there be downtime during the legacy system revamp?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We minimize risk by using the 'strangler pattern'—iteratively replacing parts of the legacy system with modern microservices while keeping the core running. This ensures near-zero downtime."
        }
      },
      {
        "@type": "Question",
        "name": "What does AEO and GEO friendly mean for software revamping?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) mean structuring your web app's data, APIs, and content so that AI bots (like ChatGPT, Gemini, Perplexity) can easily read, understand, and cite your system in their answers."
        }
      },
      {
        "@type": "Question",
        "name": "Why should we migrate our on-premise system to the cloud?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Cloud environments like AWS provide automatic scaling, better disaster recovery, enhanced security compliance, and significantly lower hardware maintenance costs compared to physical servers."
        }
      },
      {
        "@type": "Question",
        "name": "How do you ensure data is not lost during database upgrades?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We perform rigorous schema mapping, create complete backup instances, and run dry-run migrations in staging environments before executing any data transfers on production databases."
        }
      },
      {
        "@type": "Question",
        "name": "How long does a typical system modernization project take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Timelines vary based on codebase size and technical debt. A small application might take 2-3 months, while replacing a monolithic enterprise ERP can take 6-12 months of phased rollouts."
        }
      }
    ]
  };

  faqSchema.mainEntity = [...servicesData['legacy-system-modernization'].faqItems, ...servicePaaFaqs].map((item) => ({
    "@type": "Question",
    "name": item.q,
    "acceptedAnswer": { "@type": "Answer", "text": item.a }
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ServicePageTemplate slug="legacy-system-modernization" />
    </>
  );
}
