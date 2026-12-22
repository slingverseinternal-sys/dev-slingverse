import React from 'react';
import GlossaryPage from '@/components/pages/GlossaryPage';
import { generateSeoMetadata } from '@/lib/seo';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata() {
  return generateSeoMetadata(
    'Industry Glossary | SlingVerse - Custom AI, Software & Web Terms Hub',
    'Explore our verified dictionary of technical software engineering, artificial intelligence, cloud DevOps, and compliance terms defined by SlingVerse.',
    '/glossary'
  );
}

export default function GlossaryRoute() {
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
      "name": "Industry Glossary",
      "item": "https://www.slingverse.in/glossary"
    }]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <GlossaryPage />
    </>
  );
}
