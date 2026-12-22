import React from 'react';
import { Metadata } from 'next';
import ServicePageTemplate from '../../../components/pages/ServicePageTemplate';
import { generateSeoMetadata } from '@/lib/seo';
import { servicePaaFaqs, servicesData } from '@/data/servicesData';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata(
    "Custom CRM & ERP Dashboard Development Services | SlingVerse",
    "Partner with expert developers to connect your disconnected systems with custom CRM systems, ERPs, interactive databases, and executive reporting dashboards.",
    "/services/crm-erp-development"
  );
}

export default async function CrmErpDevelopmentRoute() {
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
        "name": "CRM & ERP Development",
        "item": "https://www.slingverse.in/services/crm-erp-development"
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "CRM & ERP Dashboard Development",
    "serviceType": "CRM and ERP Integration Services",
    "provider": {
      "@type": "Organization",
      "name": "SlingVerse",
      "url": "https://www.slingverse.in"
    },
    "areaServed": ["India", "United States", "United Kingdom", "Europe", "Australia", "Middle East"],
    "description": "Bespoke centralized CRM dashboards, custom ERP frameworks, inventory systems, lead trackers, and business reporting tools without recurring user licenses."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is custom CRM and ERP development and why is it better than off-the-shelf software?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Custom CRM and ERP development involves building customer relationship management and enterprise resource planning software tailored to your specific B2B operations. Unlike off-the-shelf software (such as Salesforce or HubSpot) that charge expensive monthly user licensing fees and force you into rigid workflows, custom systems are owned completely by your company, allow unlimited users, and integrate directly with your legacy databases."
        }
      },
      {
        "@type": "Question",
        "name": "Can you migrate our existing spreadsheets and legacy systems into the new CRM/ERP?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We design custom migration pipelines to map and import data from Excel, legacy Access databases, or older SQL setups directly into a normalized, high-performance PostgreSQL/MySQL database structure without data loss."
        }
      },
      {
        "@type": "Question",
        "name": "How do you manage security and user role hierarchies?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We implement role-based access control (RBAC). Sales headers, finance heads, and executive decision-makers are mapped to custom access profiles, ensuring staff can only view and edit data blocks relevant to their specific clearance level."
        }
      },
      {
        "@type": "Question",
        "name": "How long does custom ERP development take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A custom ERP system or deep CRM dashboard integration typically takes 8 to 12 weeks from mapping to cloud deployment, depending on the volume of database schemas, legacy platforms, and automated invoice modules."
        }
      },
      {
        "@type": "Question",
        "name": "Are there any ongoing recurring fees for the CRM or ERP?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Unlike SaaS systems, there are no seat licensing fees. Once deployed, the only recurring costs are standard cloud hosting fees (e.g. AWS, GCP) which are billed directly to your company infrastructure."
        }
      }
    ]
  };

  faqSchema.mainEntity = [...servicesData['crm-erp-development'].faqItems, ...servicePaaFaqs].map((item) => ({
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
      <ServicePageTemplate slug="crm-erp-development" />
    </>
  );
}
