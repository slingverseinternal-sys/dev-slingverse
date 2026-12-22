import React from 'react';
import ComparisonPage from '@/components/pages/ComparisonPage';
import { generateSeoMetadata } from '@/lib/seo';
import { comparisonFaqs } from '@/data/content/comparisons';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata() {
  return generateSeoMetadata(
    'Comparison Matrix | SlingVerse vs. Traditional Agencies & Freelancers',
    'Evaluate SlingVerse side-by-side with traditional development agencies and freelancer contracts across technical expertise, speed, and safety parameters.',
    '/comparison'
  );
}

export default function ComparisonRoute() {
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
      "name": "Comparison Matrix",
      "item": "https://www.slingverse.in/comparison"
    }]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": comparisonFaqs.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ComparisonPage />
    </>
  );
}
