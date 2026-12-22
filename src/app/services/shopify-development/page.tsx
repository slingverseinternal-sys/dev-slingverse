import React from 'react';
import { Metadata } from 'next';
import ServicePageTemplate from '../../../components/pages/ServicePageTemplate';
import { generateSeoMetadata } from '@/lib/seo';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata(
    "Shopify Development Company in India | SlingVerse Technology Pvt Ltd",
    "SlingVerse builds, migrates and scales Shopify stores for retail, D2C and B2B brands. Custom themes, payment integration and 24/7 support.",
    "/services/shopify-development"
  );
}

export default async function ShopifyDevelopmentRoute() {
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
        "name": "Shopify Development",
        "item": "https://www.slingverse.in/services/shopify-development"
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Shopify Store Development",
    "serviceType": "Shopify Website & E-commerce Development Services",
    "provider": {
      "@type": "Organization",
      "name": "SlingVerse Technology Pvt Ltd",
      "url": "https://www.slingverse.in"
    },
    "areaServed": ["India", "United States", "United Kingdom", "Europe", "Australia", "Middle East"],
    "description": "Custom Shopify stores, Liquid theme development, platform migration, and Shopify Plus builds for growing brands."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does Shopify store development cost in India?",
        "acceptedAnswer": { "@type": "Answer", "text": "Shopify store development costs depend on whether you need a standard setup, custom Liquid theme, complex third-party app integrations, or custom B2B logic. A standard D2C store setup typically starts from ₹25,000–₹50,000, while custom themes, enterprise migrations, and Shopify Plus builds range higher based on catalogue complexity." }
      },
      {
        "@type": "Question",
        "name": "How long does it take to build a Shopify store?",
        "acceptedAnswer": { "@type": "Answer", "text": "Most custom Shopify stores take between 2 to 5 weeks from initial design mockups to domain connection and launch. Platform migrations and Shopify Plus B2B builds with custom ERP integrations may take 6 to 10 weeks." }
      },
      {
        "@type": "Question",
        "name": "Can you migrate my existing store from WooCommerce or Magento to Shopify?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. We handle end-to-end migrations from WooCommerce, Magento, Wix, or custom carts to Shopify, preserving product catalogues, customer accounts, order histories, and SEO rankings." }
      },
      {
        "@type": "Question",
        "name": "Will I lose my Google rankings when migrating to Shopify?",
        "acceptedAnswer": { "@type": "Answer", "text": "No. We map and implement 301 redirects for all legacy URLs, maintain meta structure, and preserve clean canonical tags to safeguard your search rankings during migration." }
      },
      {
        "@type": "Question",
        "name": "Do you build custom Shopify themes or use existing ones?",
        "acceptedAnswer": { "@type": "Answer", "text": "We build hand-coded custom themes tailored specifically to your brand identity, as well as customize premium Shopify themes for faster deployment." }
      },
      {
        "@type": "Question",
        "name": "Which payment gateways can you integrate with Shopify in India?",
        "acceptedAnswer": { "@type": "Answer", "text": "We configure and test all major Indian and global payment gateways including Razorpay, PayU, PhonePe, Cashfree, Stripe, PayPal, and Cash on Delivery (COD) verification workflows." }
      },
      {
        "@type": "Question",
        "name": "What is Shopify Plus and does my business need it?",
        "acceptedAnswer": { "@type": "Answer", "text": "Shopify Plus is Shopify's enterprise tier designed for high-volume merchants processing large order volumes. It offers customized checkouts, lower transaction fees, dedicated B2B wholesale portals, and advanced automation." }
      },
      {
        "@type": "Question",
        "name": "Can Shopify handle B2B or wholesale pricing?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. We build custom B2B wholesale portals with custom tier pricing, bulk order forms, company profiles, and custom payment terms on Shopify." }
      },
      {
        "@type": "Question",
        "name": "Will my Shopify store work well on mobile?",
        "acceptedAnswer": { "@type": "Answer", "text": "Absolutely. Over 70% of e-commerce traffic is mobile. All our Shopify builds are mobile-first, lightweight, and optimized for fast checkout on smartphones." }
      },
      {
        "@type": "Question",
        "name": "Can you connect Shopify to my ERP, CRM or inventory system?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. We build custom API connections and app integrations to sync Shopify with your ERP, CRM, warehouse management, and accounting tools." }
      },
      {
        "@type": "Question",
        "name": "Do you provide support and maintenance after launch?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. We offer 24/7 technical monitoring, security management, app updates, theme enhancements, and performance optimization post-launch." }
      },
      {
        "@type": "Question",
        "name": "Who owns the store and the code once the project is complete?",
        "acceptedAnswer": { "@type": "Answer", "text": "You own 100% of your Shopify store, domain, assets, theme code, and data upon project completion and final sign-off." }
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
      <ServicePageTemplate slug="shopify-development" />
    </>
  );
}
