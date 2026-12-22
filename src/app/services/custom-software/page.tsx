import React from 'react';
import { Metadata } from 'next';
import ServicePageTemplate from '../../../components/pages/ServicePageTemplate';
import { generateSeoMetadata } from '@/lib/seo';
import { servicePaaFaqs, servicesData } from '@/data/servicesData';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata(
    "Custom Software Development Company | Scalable B2B Systems | SlingVerse",
    "Partner with expert developers to build scalable custom software, secure backend systems, database infrastructures, and cloud integrations.",
    "/services/custom-software"
  );
}

export default async function CustomSoftwareRoute() {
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
        "name": "Custom Software Development",
        "item": "https://www.slingverse.in/services/custom-software"
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Custom Software Development",
    "serviceType": "Custom Software Engineering Services",
    "provider": {
      "@type": "Organization",
      "name": "SlingVerse",
      "url": "https://www.slingverse.in"
    },
    "areaServed": ["India", "United States", "United Kingdom", "Europe", "Australia", "Middle East"],
    "description": "Bespoke database architectures, custom APIs, legacy application migration, cloud infrastructure setups, and enterprise software engineered for long-term growth and complete IP ownership."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is custom software development and why does my business need it?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Custom software development is the process of designing, building, and deploying software tailored specifically to your unique business operations, goals, and legacy integrations. Unlike generic off-the-shelf software, custom applications eliminate unnecessary monthly licensing fees, fit your exact workflows, scale infinitely, and can be completely modified as your business requirements evolve."
        }
      },
      {
        "@type": "Question",
        "name": "Who owns the intellectual property and source code of the software?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You do. SlingVerse operates on a complete transfer-of-ownership model. Once the software milestones are delivered and contract payments are finalized, you retain 100% intellectual property (IP) rights, source code ownership, and administrative controls."
        }
      },
      {
        "@type": "Question",
        "name": "How long does custom software development take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A custom software project typically takes anywhere between 6 to 12 weeks from strategy to deployment. The exact timeline is determined by the number of system integrations, user permissions, database logic, and specialized UI components."
        }
      },
      {
        "@type": "Question",
        "name": "Do you integrate with third-party APIs and payment processors?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We regularly connect custom applications with external tools, including accounting systems (QuickBooks, Tally), payment channels (Stripe, Razorpay), custom SMS gateways, and public search APIs."
        }
      },
      {
        "@type": "Question",
        "name": "What programming languages and databases do you use?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We choose the technology stack that matches your project goals. Typically, we build using TypeScript, Node.js, Python, React, Next.js, and relational databases like PostgreSQL/MySQL, or NoSQL databases like MongoDB/Redis."
        }
      }
    ]
  };

  faqSchema.mainEntity = [...servicesData['custom-software'].faqItems, ...servicePaaFaqs].map((item) => ({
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
      <ServicePageTemplate slug="custom-software" />
    </>
  );
}
