import React from 'react';
import { Metadata } from 'next';
import ServicesIndexPage from '../../components/pages/ServicesIndexPage';
import { fetchStrapi } from '@/lib/api';
import { generateSeoMetadata } from '@/lib/seo';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata() {
  const globalData = await fetchStrapi('global-data') || {};
  return generateSeoMetadata(
    'Enterprise Technology & B2B AI Automation Services | SlingVerse',
    'Explore custom B2B software engineering, AI automation agent workflows, cloud integrations, and mobile/web development services from SlingVerse Technology.',
    '/services',
    globalData.servicesPage?.seo
  );
}

export default async function ServicesRoute() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [{
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.slingverse.in/"
    },{
      "@type": "ListItem",
      "position": 2,
      "name": "Services",
      "item": "https://www.slingverse.in/services"
    }]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <ServicesIndexPage />
    </>
  );
}
