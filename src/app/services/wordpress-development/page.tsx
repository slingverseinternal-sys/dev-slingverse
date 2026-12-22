import React from 'react';
import { Metadata } from 'next';
import ServicePageTemplate from '../../../components/pages/ServicePageTemplate';
import { generateSeoMetadata } from '@/lib/seo';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata(
    "WordPress Development Company in India | SlingVerse Technology Pvt Ltd",
    "SlingVerse builds custom WordPress websites and WooCommerce stores — fast, secure, SEO-ready and fully owned by you. 5+ years, 250+ sites delivered.",
    "/services/wordpress-development"
  );
}

export default async function WordPressDevelopmentRoute() {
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
        "name": "WordPress Development",
        "item": "https://www.slingverse.in/services/wordpress-development"
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "WordPress Website Development",
    "serviceType": "WordPress & WooCommerce Development Services",
    "provider": {
      "@type": "Organization",
      "name": "SlingVerse Technology Pvt Ltd",
      "url": "https://www.slingverse.in"
    },
    "areaServed": ["India", "United States", "United Kingdom", "Europe", "Australia", "Middle East"],
    "description": "Custom WordPress themes, WooCommerce stores, site rescue, and Headless WordPress builds for growing businesses."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does WordPress website development cost in India?",
        "acceptedAnswer": { "@type": "Answer", "text": "WordPress development costs depend on scope, custom theme complexity, and feature set. Standard business websites start around ₹25,000–₹50,000, while custom themes, WooCommerce stores, and Headless Next.js integrations range higher based on custom requirements." }
      },
      {
        "@type": "Question",
        "name": "How long does it take to build a WordPress website?",
        "acceptedAnswer": { "@type": "Answer", "text": "Most custom WordPress business websites take between 2 to 4 weeks. WooCommerce stores and complex custom applications usually take 4 to 8 weeks depending on content readiness and API requirements." }
      },
      {
        "@type": "Question",
        "name": "Do you build custom themes or use pre-built templates?",
        "acceptedAnswer": { "@type": "Answer", "text": "We prioritize hand-coded custom WordPress themes for speed, security, and unique design. We also customize lightweight theme frameworks when speed to market is critical." }
      },
      {
        "@type": "Question",
        "name": "Is WordPress secure enough for a business website?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes, when properly built and maintained. We harden WordPress security with custom database prefixes, disabled file editing, firewall integration, SSL, automated daily backups, and strict plugin security auditing." }
      },
      {
        "@type": "Question",
        "name": "Can you migrate my existing website to WordPress?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. We migrate websites from any platform (HTML, Wix, Squarespace, Joomla) into WordPress while keeping content, media, URL structures, and SEO authority intact." }
      },
      {
        "@type": "Question",
        "name": "Can you fix or redesign my existing WordPress site?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. We offer site rescue and redesign services to clean up slow code, remove malware, replace bloated page builders, and modernize outdated designs." }
      },
      {
        "@type": "Question",
        "name": "Do you build online stores with WooCommerce?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. WooCommerce is our primary e-commerce solution on WordPress, equipped with custom checkout flows, inventory management, shipping APIs, and payment gateway integrations." }
      },
      {
        "@type": "Question",
        "name": "What is headless WordPress and does my business need it?",
        "acceptedAnswer": { "@type": "Answer", "text": "Headless WordPress uses WordPress as a backend content system while serving a ultra-fast Next.js/React frontend. It is ideal for high-traffic sites needing sub-second speeds and maximum security." }
      },
      {
        "@type": "Question",
        "name": "Will my WordPress site load quickly?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. We target sub-two-second load times by writing lean code, optimizing assets, leveraging server-level caching, and eliminating heavy page builders." }
      },
      {
        "@type": "Question",
        "name": "Do you provide ongoing maintenance and security updates?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. We provide comprehensive monthly maintenance packages covering core updates, plugin audits, automated offsite backups, and uptime monitoring." }
      },
      {
        "@type": "Question",
        "name": "Can I update the website content myself after launch?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. We build intuitive Gutenberg block structures and custom admin fields so your team can easily edit text, images, blog posts, and pages without code." }
      },
      {
        "@type": "Question",
        "name": "Who owns the website, hosting and code once the project is complete?",
        "acceptedAnswer": { "@type": "Answer", "text": "You own 100% of your website code, database, domain, hosting access, and media assets upon project completion." }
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
      <ServicePageTemplate slug="wordpress-development" />
    </>
  );
}
