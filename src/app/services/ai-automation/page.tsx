import React from 'react';
import { Metadata } from 'next';
import ServicePageTemplate from '../../../components/pages/ServicePageTemplate';
import { generateSeoMetadata } from '@/lib/seo';
import { servicePaaFaqs, servicesData } from '@/data/servicesData';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata(
    "B2B AI Automation Solutions & Workflow Systems | SlingVerse",
    "Partner with expert developers to build custom B2B AI automation services, workflow pipelines, LLM integrations, and cognitive document tools.",
    "/services/ai-automation"
  );
}

export default async function AIAutomationRoute() {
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
        "item": "https://www.slingverse.in/#services"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "AI Automation",
        "item": "https://www.slingverse.in/services/ai-automation"
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "B2B AI Automation Solutions",
    "serviceType": "AI Automation & Integration Services",
    "provider": {
      "@type": "Organization",
      "name": "SlingVerse",
      "url": "https://www.slingverse.in"
    },
    "areaServed": ["India", "United States", "United Kingdom", "Europe", "Australia", "Middle East"],
    "description": "Bespoke B2B AI agents, large language model (LLM) integrations, vector databases, cognitive document parsing, and automated workflow pipelines designed to save operations cost and labor."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is B2B AI automation and how does it save money?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "B2B AI automation replaces manual, repetitive workflow tasks—such as matching invoices, updating CRM databases, or summarizing client contracts—with intelligent software scripts. By executing these tasks instantly and 24/7, businesses reduce labor costs, eliminate administrative errors, and allow senior staff to focus on high-value operations."
        }
      },
      {
        "@type": "Question",
        "name": "Is my corporate data secure when integrating custom LLMs?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We prioritize strict security protocols. By using closed-loop enterprise API accounts, hosting open-source models on private AWS instances, and utilizing local vector databases, we ensure your business data is never used to train public models or exposed to external networks."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to deploy a custom workflow automation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A standard workflow automation or LLM integration typically takes 4 to 8 weeks, depending on the number of systems (CRMs, databases, email client) that need to be connected and the complexity of the data logic."
        }
      },
      {
        "@type": "Question",
        "name": "Can AI automation work with my legacy database or CRM?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. We develop custom API integration bridges and middleware that allow modern AI workflows to securely read and write data to older, legacy database systems, ERPs, or custom CRM portals."
        }
      },
      {
        "@type": "Question",
        "name": "What is the typical ROI on business automation projects?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most clients achieve full ROI within 3 to 6 months of launch. This is driven by cutting manual processing times by over 60%, reducing data entry error rates to zero, and increasing customer lead response times from hours to seconds."
        }
      }
    ]
  };

  faqSchema.mainEntity = [...servicesData['ai-automation'].faqItems, ...servicePaaFaqs].map((item) => ({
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
      <ServicePageTemplate slug="ai-automation" />
    </>
  );
}
