import React from 'react';
import { Metadata } from 'next';
import ServicePageTemplate from '../../../components/pages/ServicePageTemplate';
import { generateSeoMetadata } from '@/lib/seo';
import { servicePaaFaqs, servicesData } from '@/data/servicesData';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata(
    "Enterprise Security & Compliance Engineering | SlingVerse",
    "Mitigate massive security and compliance risks. We architect secure, impenetrable software systems that comply with global data protection standards.",
    "/services/security-and-compliance"
  );
}

export default async function SecurityComplianceRoute() {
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
        "name": "Security & Compliance Engineering",
        "item": "https://www.slingverse.in/services/security-and-compliance"
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Security & Compliance Engineering",
    "serviceType": "Cybersecurity and Regulatory Compliance Services",
    "provider": {
      "@type": "Organization",
      "name": "SlingVerse",
      "url": "https://www.slingverse.in"
    },
    "areaServed": ["India", "United States", "United Kingdom", "Europe", "Australia", "Middle East"],
    "description": "Comprehensive security architectures, vulnerability patching, penetration testing, and regulatory compliance mapping (HIPAA, GDPR, SOC2) for enterprise platforms."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do you protect applications against massive security risks?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We implement multi-layered defense-in-depth strategies, including end-to-end data encryption, strict API rate limiting, OAuth 2.0 authentication, and continuous vulnerability scanning to proactively neutralize threats."
        }
      },
      {
        "@type": "Question",
        "name": "Which compliance standards do your systems support?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our engineering teams build infrastructure tailored to meet strict global and regional compliance mandates, including HIPAA for healthcare, GDPR for European data privacy, and SOC2 for enterprise service organizations."
        }
      },
      {
        "@type": "Question",
        "name": "What is the risk of ignoring security in legacy applications?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Ignoring security leads to massive compliance risks, potential data breaches, heavy regulatory fines, and irreparable damage to brand trust. Outdated systems are highly susceptible to modern ransomware and SQL injection attacks."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer penetration testing and security audits?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we conduct comprehensive system audits, automated vulnerability scanning, and manual penetration testing to identify and patch security loopholes before they can be exploited."
        }
      }
    ]
  };

  faqSchema.mainEntity = [...servicesData['security-and-compliance'].faqItems, ...servicePaaFaqs].map((item) => ({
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
      <ServicePageTemplate slug="security-and-compliance" />
    </>
  );
}
