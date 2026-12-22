import React from 'react';
import { Metadata } from 'next';
import CaseStudiesPage from '../../components/pages/CaseStudiesPage';
import { fetchStrapi } from '@/lib/api';
import { generateSeoMetadata } from '@/lib/seo';
import { cmsContent } from '@/data/cmsContent';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata() {
  const globalData = await fetchStrapi('global-data') || {};
  const caseStudiesPage = globalData.caseStudiesPage || cmsContent.caseStudiesPage;
  return generateSeoMetadata(
    'Case Studies | SlingVerse - Real Client Project Portfolios',
    'Explore our real client case studies delivered across AI automation, software engineering, cloud systems, and website/mobile applications globally.',
    '/case-studies',
    caseStudiesPage?.seo
  );
}

export default async function CaseStudiesRoute() {
  const globalData = await fetchStrapi('global-data') || {};
  const caseStudiesPage = globalData.caseStudiesPage || cmsContent.caseStudiesPage;
  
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
      "name": "Case Studies",
      "item": "https://www.slingverse.in/case-studies"
    }]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <CaseStudiesPage data={caseStudiesPage} />
    </>
  );
}
