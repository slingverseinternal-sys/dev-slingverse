import React from 'react';
import { Metadata } from 'next';
import ContactPage from '../../components/pages/ContactPage';
import { fetchStrapi } from '@/lib/api';
import { generateSeoMetadata } from '@/lib/seo';
import { cmsContent } from '@/data/cmsContent';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata() {
  const globalData = await fetchStrapi('global-data') || {};
  const contact = globalData.contact || cmsContent.contact;
  return generateSeoMetadata(
    'Contact Us | SlingVerse - Custom AI & Software Development Services',
    'Get in touch with SlingVerse. Headquartered in India, we deliver AI automation, website development, mobile apps, and custom software development services worldwide.',
    '/contact',
    contact?.seo
  );
}

export default async function ContactRoute() {
  const globalData = await fetchStrapi('global-data') || {};
  const contact = globalData.contact || cmsContent.contact;
  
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
      "name": "Contact Us",
      "item": "https://www.slingverse.in/contact"
    }]
  };

  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact SlingVerse",
    "description": "Get in touch with SlingVerse. Headquartered in India, we deliver AI automation, website development, mobile apps, and custom software development services worldwide.",
    "url": "https://www.slingverse.in/contact",
    "mainEntity": {
      "@type": "Organization",
      "name": "SlingVerse",
      "email": "contact@slingverse.in",
      "telephone": "+91 70443 99907",
      "url": "https://www.slingverse.in"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <ContactPage data={contact} />
    </>
  );
}
