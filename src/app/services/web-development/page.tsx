import React from 'react';
import { Metadata } from 'next';
import ServicePageTemplate from '../../../components/pages/ServicePageTemplate';
import { generateSeoMetadata } from '@/lib/seo';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata(
    "Website Design and Development Company in Kolkata | SlingVerse",
    "Partner with Kolkata's leading website design and development company. We build custom, responsive, and SEO-optimized business websites, e-commerce stores, and custom platforms.",
    "/services/web-development"
  );
}

export default async function WebDevelopmentRoute() {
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
        "name": "Website Development",
        "item": "https://www.slingverse.in/services/web-development"
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Website Design and Development",
    "serviceType": "Web Development Services",
    "provider": {
      "@type": "Organization",
      "name": "SlingVerse",
      "url": "https://www.slingverse.in"
    },
    "areaServed": ["India", "United States", "United Kingdom", "Europe", "Australia", "Middle East"],
    "description": "Custom business websites, ecommerce stores, WordPress platforms, and custom responsive web architectures optimized for SEO, speed, and conversions."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does website development cost in Kolkata?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Website development costs depend on project complexity, features, and platform requirements. Basic business websites typically start from affordable packages, while custom and ecommerce websites require advanced development."
        }
      },
      {
        "@type": "Question",
        "name": "How long does website development take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most business websites take 2–6 weeks, while larger ecommerce and custom web development projects may require additional time."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide SEO with website development?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Every website is developed with SEO-friendly architecture, optimized page structure, mobile responsiveness, and performance best practices."
        }
      },
      {
        "@type": "Question",
        "name": "Can you redesign my existing website?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. We can redesign outdated websites to improve design, user experience, speed, SEO performance, and conversion rates."
        }
      },
      {
        "@type": "Question",
        "name": "Which platforms do you work with?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We specialize in WordPress, Shopify, WooCommerce, React, Next.js, Laravel, and custom web development solutions."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide website maintenance?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We offer ongoing website maintenance, security monitoring, updates, backups, and technical support."
        }
      },
      {
        "@type": "Question",
        "name": "Can you develop ecommerce websites?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We provide ecommerce website development services using Shopify, WooCommerce, and custom ecommerce solutions."
        }
      },
      {
        "@type": "Question",
        "name": "Why choose our website development company in Kolkata?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We focus on business outcomes, combining design, development, SEO readiness, performance optimization, and conversion-focused strategies to help clients achieve measurable growth."
        }
      }
    ]
  };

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
      <ServicePageTemplate slug="web-development" />
    </>
  );
}
