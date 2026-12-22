import React from 'react';
import { Metadata } from 'next';
import ServicePageTemplate from '../../../components/pages/ServicePageTemplate';
import { generateSeoMetadata } from '@/lib/seo';
import { servicePaaFaqs, servicesData } from '@/data/servicesData';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata(
    "Mobile App Development Company in India | SlingVerse Technology Pvt Ltd",
    "SlingVerse Technology Pvt Ltd builds Android, iOS, and cross-platform mobile apps for startups, enterprises, service businesses, and digital platforms.",
    "/services/mobile-app-development"
  );
}

export default async function MobileAppDevelopmentRoute() {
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
        "name": "Mobile App Development Services",
        "item": "https://www.slingverse.in/services/mobile-app-development"
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Mobile App Development",
    "serviceType": "Application Development Services",
    "provider": {
      "@type": "Organization",
      "name": "SlingVerse Technology Pvt Ltd",
      "url": "https://www.slingverse.in"
    },
    "areaServed": ["India", "United States", "United Kingdom", "Europe", "Australia", "Middle East"],
    "description": "Android, iOS, and cross-platform mobile apps for startups, enterprises, service businesses, and digital platforms."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the difference between custom web applications and basic websites?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A basic website primarily displays static text and images to showcase services. A custom web application, built with frameworks like Next.js and React, features interactive logic, user logins, secure data manipulation, custom checkout systems, and direct integration with database backends or internal CRMs."
        }
      },
      {
        "@type": "Question",
        "name": "Why should my business choose cross-platform mobile app development?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Cross-platform development platforms like React Native or Flutter allow engineers to build iOS and Android apps using a single codebase. This reduces design and programming costs by up to 40%, accelerates launch timelines, and guarantees feature parity across both platforms."
        }
      },
      {
        "@type": "Question",
        "name": "How do you ensure my website or mobile app loads quickly?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We implement modern optimization best practices: image compression, server-side rendering (SSR), tree-shaking unused code, CDN distribution, and database query indexing. This ensures your portal loads in under 2 seconds, which reduces user bounce rates."
        }
      },
      {
        "@type": "Question",
        "name": "Will you assist in publishing mobile apps to the App Store and Google Play?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. SlingVerse manages the entire submission process, including configuring developer consoles, linking privacy policies, compiling production bundles, and adapting logic to meet Apple and Google store guidelines."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer post-launch maintenance packages?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We offer dedicated SLA support programs covering continuous framework updates, security checks, database optimization, and secondary feature updates as your business scales."
        }
      }
    ]
  };

  faqSchema.mainEntity = [...servicesData['mobile-app-development'].faqItems, ...servicePaaFaqs].map((item) => ({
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
      <ServicePageTemplate slug="mobile-app-development" />
    </>
  );
}
