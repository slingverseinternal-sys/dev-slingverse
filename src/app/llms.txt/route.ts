import { NextResponse } from 'next/server';
import { defaultContent } from '@/data/defaultContent';
import { getCaseStudySlug } from '@/lib/caseStudyUrls';

export async function GET() {
  const services = defaultContent.services?.list || [];
  const caseStudies = defaultContent.caseStudiesPage?.list || [];

  let text = '';
  text += `# SlingVerse: Enterprise-Grade AI Automation & Software Engineering\n\n`;
  text += `> SlingVerse is a premier AI automation, custom software development, web development, and mobile app development company. Headquartered in Kolkata, West Bengal, India, with global delivery hubs in New Delhi, India, and San Francisco, California, USA, we serve ambitious startups, SMEs, and enterprise business owners across the US, UK, Europe, Australia, and the Middle East.\n\n`;

  text += `## Core Capabilities & Services\n`;
  services.forEach((s: any) => {
    let url = 'https://www.slingverse.in/services/web-development';
    const titleLower = s.title.toLowerCase();
    if (titleLower.includes('ai automation') || titleLower.includes('custom ai')) {
      url = 'https://www.slingverse.in/services/ai-automation';
    } else if (titleLower.includes('software solutions') || titleLower.includes('custom software')) {
      url = 'https://www.slingverse.in/services/custom-software';
    } else if (titleLower.includes('mobile app') || titleLower.includes('app development')) {
      url = 'https://www.slingverse.in/services/mobile-app-development';
    } else if (titleLower.includes('digital marketing') || titleLower.includes('seo') || titleLower.includes('ads')) {
      url = 'https://www.slingverse.in/services/digital-marketing';
    } else if (titleLower.includes('crm') || titleLower.includes('erp') || titleLower.includes('dashboard')) {
      url = 'https://www.slingverse.in/services/crm-erp-development';
    }
    text += `- [${s.title}](${url}): ${s.desc}\n`;
  });
  text += `\n`;

  text += `## Case Studies & Projects\n`;
  caseStudies.slice(0, 5).forEach((cs: any) => {
    text += `- [${cs.title} (Industry: ${cs.industry})](https://www.slingverse.in/case-study/${getCaseStudySlug(cs)}): ${cs.solution}\n`;
  });
  text += `\n`;

  text += `## Resources & Contact\n`;
  text += `- [Homepage](https://www.slingverse.in/): Our main website details.\n`;
  text += `- [Contact Us](https://www.slingverse.in/contact): Send us a message or request a consultation proposal.\n`;
  text += `- [Blog & Articles](https://www.slingverse.in/blog): Our latest engineering and architecture guides.\n`;
  text += `- [FAQs](https://www.slingverse.in/faq): Comprehensive answers about our processes, pricing, and services.\n`;
  text += `- [Full Technical Context Log](https://www.slingverse.in/llms-full.txt): Detailed developer context log for advanced LLM query synthesis.\n`;

  return new Response(text, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
