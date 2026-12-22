import React from 'react';
import { fetchStrapi } from '@/lib/api';
import { generateSeoMetadata } from '@/lib/seo';
import CompanyFAQPageContent from '@/components/pages/CompanyFAQPageContent';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata() {
  const globalData = await fetchStrapi('global-data') || {};
  return generateSeoMetadata(
    'SlingVerse FAQs | AI Automation & Software Development Company in India',
    'Find answers about SlingVerse Technology Pvt Ltd, an India-based AI automation, custom software, web development, mobile app development, CRM/ERP automation, and digital marketing company.',
    '/faq',
    globalData.companyFaqPage?.seo
  );
}

export default async function FAQRoute() {
  const globalData = await fetchStrapi('global-data') || {};
  const faqs = globalData.faqs || [];

  return (
    <CompanyFAQPageContent faqs={faqs} />
  );
}
