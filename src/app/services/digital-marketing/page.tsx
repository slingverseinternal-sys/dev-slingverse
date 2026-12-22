import React from 'react';
import { Metadata } from 'next';
import ServicePageTemplate from '../../../components/pages/ServicePageTemplate';
import { generateSeoMetadata } from '@/lib/seo';
import { servicePaaFaqs, servicesData } from '@/data/servicesData';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  return generateSeoMetadata(
    "Digital Marketing Agency in India | SEO, Ads & Lead Generation | SlingVerse",
    "SlingVerse Technology Pvt Ltd offers SEO, Google Ads, Meta Ads, lead generation, tracking, analytics, and conversion-focused digital marketing services.",
    "/services/digital-marketing"
  );
}

export default async function DigitalMarketingRoute() {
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
        "name": "Digital Marketing Services",
        "item": "https://www.slingverse.in/services/digital-marketing"
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Digital Marketing",
    "serviceType": "Digital Marketing & Performance Ads Services",
    "provider": {
      "@type": "Organization",
      "name": "SlingVerse Technology Pvt Ltd",
      "url": "https://www.slingverse.in"
    },
    "areaServed": ["India", "United States", "United Kingdom", "Europe", "Australia", "Middle East"],
    "description": "SlingVerse Technology Pvt Ltd offers SEO, Google Ads, Meta Ads, lead generation, tracking, analytics, and conversion-focused digital marketing services."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the difference between SEO and paid advertising?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Search Engine Optimization (SEO) focuses on building organic traffic over time by optimizing website code, structure, and content to rank naturally. Paid advertising (like Google Ads and Meta Ads) drives instant traffic to your website by charging a fee per click or impression, making it perfect for rapid lead generation."
        }
      },
      {
        "@type": "Question",
        "name": "Why is conversion tracking validation so important?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Without accurate conversion tracking, it's impossible to know which ads or search terms actually generate revenue. We audit your Google Tag Manager and GA4 structures to guarantee that leads, sales, and phone calls are tracked correctly, saving you from wasted ad spends."
        }
      },
      {
        "@type": "Question",
        "name": "How much ad budget should a B2B business start with?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We recommend starting with a modest testing budget that allows us to collect baseline conversion metrics. Once the high-converting search keywords and target audiences are identified, we can scale the ad spend confidently."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide monthly campaign reporting?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We create real-time Looker Studio dashboards that connect directly to your ad accounts and GA4 database. You can inspect spends, click-through rates, lead numbers, and cost-per-lead anytime."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to see results from SEO services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "SEO is a long-term investment. While technical hierarchy and speed optimizations yield improvements within weeks, ranking for competitive keywords organically typically takes 3 to 6 months of steady content authority creation."
        }
      }
    ]
  };

  faqSchema.mainEntity = [...servicesData['digital-marketing'].faqItems, ...servicePaaFaqs].map((item) => ({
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
      <ServicePageTemplate slug="digital-marketing" />
    </>
  );
}
