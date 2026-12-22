import React from 'react';
import { notFound } from 'next/navigation';
import CaseStudyDetailsPage from '../../../components/pages/CaseStudyDetailsPage';
import { fetchStrapi } from '@/lib/api';
import { generateSeoMetadata } from '@/lib/seo';
import { cmsContent, type CMSCaseStudy } from '@/data/cmsContent';
import {
  findCaseStudyByParam,
  getCaseStudySlug
} from '@/lib/caseStudyUrls';

// Pre-render case study pages and revalidate every 24 hours.
export const revalidate = 86400;
export const dynamicParams = false;

export async function generateStaticParams() {
  const globalData = await fetchStrapi('global-data') || {};

  const caseStudiesPage =
    globalData.caseStudiesPage || cmsContent.caseStudiesPage;

  const caseStudies = caseStudiesPage?.list || [];

  const routeIds = caseStudies.flatMap((item: CMSCaseStudy) => [
    getCaseStudySlug(item),
    String(item.id)
  ]);

  return [...new Set(routeIds.filter(Boolean))].map((id) => ({
    id
  }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;

  const globalData = await fetchStrapi('global-data') || {};

  const caseStudiesPage =
    globalData.caseStudiesPage || cmsContent.caseStudiesPage;

  const caseStudy =
    findCaseStudyByParam<CMSCaseStudy>(
      caseStudiesPage?.list,
      resolvedParams.id
    ) || ({} as Partial<CMSCaseStudy>);

  const slug = caseStudy.title
    ? getCaseStudySlug(caseStudy as CMSCaseStudy)
    : resolvedParams.id;

  return generateSeoMetadata(
    `${caseStudy.title || 'Case Study Details'} | SlingVerse`,
    caseStudy.challenge ||
      'Read about our tech stacks, problem-solving, and measurable results for real client projects.',
    `/case-study/${slug}`,
    caseStudy.seo
  );
}

export default async function CaseStudyDetailsRoute({
  params
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;

  const globalData = await fetchStrapi('global-data') || {};

  const caseParam = resolvedParams.id;

  const caseStudiesPage =
    globalData.caseStudiesPage || cmsContent.caseStudiesPage;

  const caseStudy = findCaseStudyByParam<CMSCaseStudy>(
    caseStudiesPage?.list,
    caseParam
  );

  if (!caseStudy) {
    notFound();
  }

  const caseStudySlug = getCaseStudySlug(caseStudy);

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
        "name": "Case Studies",
        "item": "https://www.slingverse.in/case-studies"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": caseStudy.title || "Case Study Details",
        "item": `https://www.slingverse.in/case-study/${caseStudySlug}`
      }
    ]
  };

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "Project",
    "name": caseStudy.title || "SlingVerse Case Study",
    "description": caseStudy.challenge || "",
    "provider": {
      "@type": "Organization",
      "name": "SlingVerse",
      "url": "https://www.slingverse.in"
    },
    "result": {
      "@type": "Thing",
      "description": caseStudy.results
        ? caseStudy.results.join(", ")
        : ""
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectSchema)
        }}
      />

      <CaseStudyDetailsPage
        caseId={caseParam}
        data={caseStudiesPage}
      />
    </>
  );
}
