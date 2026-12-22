import React from 'react';
import { Metadata } from 'next';
import CompanyPage from '../../components/pages/CompanyPage';
import { fetchStrapi } from '@/lib/api';
import { generateSeoMetadata } from '@/lib/seo';
import { cmsContent } from '@/data/cmsContent';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata() {
  const globalData = await fetchStrapi('global-data') || {};
  const companyPage = globalData.companyPage || cmsContent.companyPage;
  return generateSeoMetadata(
    'About Us | SlingVerse Technology Pvt Ltd - AI Automation & Software Engineering',
    'SlingVerse Technology Pvt Ltd is a technology company providing AI automation, custom software, website, and mobile app development company serving Indian and international clients.',
    '/about',
    companyPage?.seo
  );
}

export default async function AboutRoute() {
  const globalData = await fetchStrapi('global-data') || {};
  const companyPage = globalData.companyPage || cmsContent.companyPage;
  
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
      "name": "About Us",
      "item": "https://www.slingverse.in/about"
    }]
  };

  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About SlingVerse Technology Pvt Ltd",
    "description": "SlingVerse Technology Pvt Ltd is a technology company providing AI automation, custom software, website, and mobile app development company serving Indian and international clients.",
    "url": "https://www.slingverse.in/about",
    "mainEntity": {
      "@type": "Organization",
      "name": "SlingVerse Technology Pvt Ltd",
      "url": "https://www.slingverse.in"
    }
  };

  const peopleSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "SlingVerse leadership and engineering team",
    "itemListElement": (companyPage.teamSection?.members || []).map((member: any, index: number) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Person",
        "name": member.name,
        "jobTitle": member.role,
        "description": member.bio,
        "image": member.image,
        "url": "https://www.slingverse.in/about",
        "sameAs": member.linkedin,
        "worksFor": {
          "@type": "Organization",
          "@id": "https://www.slingverse.in/#organization",
          "name": "SlingVerse Technology Pvt Ltd"
        },
        "knowsAbout": member.skills || []
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(peopleSchema) }}
      />
      <CompanyPage data={companyPage} />
    </>
  );
}
