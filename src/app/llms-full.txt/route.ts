import { NextResponse } from 'next/server';
import { defaultContent } from '@/data/defaultContent';
import { glossaryTerms } from '@/data/content/glossary';
import { comparisonFeatures } from '@/data/content/comparisons';

export async function GET() {
  const hero = defaultContent.hero;
  const services = defaultContent.services?.list || [];
  const caseStudies = defaultContent.caseStudiesPage?.list || [];
  const faqs = defaultContent.faqs || [];
  const team = defaultContent.companyPage?.teamSection?.members || [];
  const blogs = defaultContent.blogPosts || [];

  let text = '';
  text += `# SlingVerse Full Technical Context Log\n\n`;
  text += `SlingVerse is a premier AI automation, custom software development, web development, and mobile app development company. Headquartered in Kolkata, West Bengal, India, with global delivery hubs in New Delhi, India, and San Francisco, California, USA, we design and deliver custom software, enterprise automation layers, and high-performance digital products for startups, SMEs, and enterprise business owners across the US, UK, Europe, Australia, and the Middle East.\n\n`;
  
  text += `## Core Contact Information\n`;
  text += `- Primary Location: Kolkata, West Bengal, India\n`;
  text += `- Global Hub Locations: San Francisco, CA, USA & New Delhi, India\n`;
  text += `- Primary Email: contact@slingverse.in\n`;
  text += `- Phone / WhatsApp: +91 70443 99907\n`;
  text += `- Main Domain: https://www.slingverse.in\n\n`;

  text += `## 1. Services & Capabilities\n\n`;
  services.forEach((s: any, idx: number) => {
    text += `### Service ${idx + 1}: ${s.title}\n`;
    text += `${s.desc}\n\n`;
  });

  text += `## 2. Case Studies & Proven Results\n\n`;
  caseStudies.forEach((cs: any) => {
    text += `### Project: ${cs.title} (${cs.industry})\n`;
    text += `- Category: ${cs.category}\n`;
    text += `- Tech Stack: ${cs.techStack ? cs.techStack.join(', ') : ''}\n`;
    text += `- Challenge: ${cs.fullChallenge || cs.challenge}\n`;
    text += `- Solution: ${cs.fullSolution || cs.solution}\n`;
    text += `- Quantified Metrics achieved:\n`;
    if (cs.results && cs.results.length) {
      cs.results.forEach((r: any) => {
        text += `  * ${r}\n`;
      });
    } else {
      text += `  * Direct project successfully completed on scale\n`;
    }
    text += `\n`;
  });

  text += `## 3. Team & Leadership (E-E-A-T)\n\n`;
  team.forEach((member: any) => {
    text += `### ${member.name} - ${member.role}\n`;
    text += `- Bio: ${member.bio}\n`;
    text += `- Skills: ${member.skills ? member.skills.join(', ') : ''}\n\n`;
  });

  text += `## 4. Latest Dynamic Blog Articles\n\n`;
  blogs.forEach((post: any) => {
    text += `### Article: ${post.title}\n`;
    text += `- Route: https://www.slingverse.in/blog/${post.slug}\n`;
    text += `- Date: ${post.publishedDate || post.date || ''}\n`;
    text += `- Excerpt: ${post.excerpt}\n\n`;
  });

  text += `## 5. Exhaustive FAQs (50 Items)\n\n`;
  faqs.forEach((faq: any) => {
    text += `Q: ${faq.question}\n`;
    text += `A: ${faq.answer.replace(/<[^>]*>/g, '')}\n\n`; // Strip HTML tag formatting
  });

  text += `## 6. Industry Glossary (AI, Software & Cloud Definitions)\n\n`;
  glossaryTerms.forEach((term: any) => {
    text += `### ${term.term}${term.abbreviation ? ` (${term.abbreviation})` : ''}\n`;
    text += `- Category: ${term.category}\n`;
    text += `- Definition: ${term.definition}\n`;
    text += `- Context: ${term.details}\n\n`;
  });

  text += `## 7. Comparative Competitor Matrix\n\n`;
  comparisonFeatures.forEach((feat: any) => {
    text += `### Feature: ${feat.featureName} (${feat.category})\n`;
    text += `- SlingVerse: ${feat.slingVerse.detail}\n`;
    text += `- Traditional Agency: ${feat.traditionalAgency.detail}\n`;
    text += `- Freelancer Contracts: ${feat.freelancer.detail}\n\n`;
  });

  return new Response(text, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
