// This file contains the complete content system of the website.
// Everything is represented as plain serializable data so it can be seeded directly into a CMS database.

export interface CMSButton {
  label: string;
  href: string;
  variant: 'primary' | 'secondary' | 'outline' | 'ghost';
}

export interface CMSTechnology {
  name: string;
  logo: string;
}

export interface CMSService {
  iconName: string; // Dynamic mapping to React icons
  title: string;
  desc: string;
  href?: string;
}

export interface CMSTechCategory {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  iconName: string;
  accent: string;
  bgAccent: string;
  borderAccent: string;
  image: string;
  logos: CMSTechnology[];
}

export interface CMSIndustry {
  iconName: string;
  title: string;
  color: string;
  bgColor: string;
  desc?: string;
  items: string[];
}

export interface CMSProcessStep {
  id: string;
  title: string;
  desc: string;
  iconName: string;
  color: string;
}

export interface CMSTeamMember {
  name: string;
  role: string;
  bio?: string;
  image?: string;
  initials?: string;
  linkedin?: string;
  skills?: string[];
}

export interface CMSCoreValue {
  iconName: string;
  title: string;
  color: 'accent' | 'accent-blue';
  desc: string;
}

export interface CMSFAQItem {
  question: string;
  answer: string;
}

export interface CMSTestimonial {
  id: number;
  name: string;
  title: string;
  company: string;
  quote: string;
  image: string;
  logo?: string;
  rating?: number;
}

export interface CMSCaseStudy {
  id: number;
  slug?: string;
  status?: "real-case-study" | "solution-blueprint" | "prototype" | "internal-project";
  title: string;
  shortTitle?: string;
  subtitle?: string;
  industry: string;
  category: string;
  serviceTags?: string[];
  image: string;
  iconName: string;
  client?: {
    type: string;
    name: string;
    company: string;
    location: string;
    size: string;
    departments: string[];
  };
  hero?: {
    headline: string;
    description: string;
    ctaText: string;
    ctaLink: string;
  };
  summary?: string;
  challenge: string;
  shortChallenge?: string;
  fullChallenge: string | string[];
  problems?: { title: string; description: string }[];
  solution: string;
  shortSolution?: string;
  fullSolution: string | string[];
  approach?: {
    title: string;
    description: string;
    steps: { step: string; title: string; description: string }[];
  };
  modules?: {
    title: string;
    description: string;
    features: string[];
  }[];
  aiAutomationLayer?: {
    title: string;
    description: string;
    examples: string[];
  };
  results: string[] | { metric: string; value: string; description: string }[];
  beforeAfter?: {
    before: string[];
    after: string[];
  };
  techStack: string[];
  roadmap?: {
    phase: string;
    title: string;
    duration: string;
    activities: string[];
  }[];
  engagementModel?: string[];
  testimonial?: any;
  disclaimer?: string;
  cta?: {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
    email: string;
    phone: string;
  };
  seo?: any;
  clientName?: string;
  clientCompany?: string;
}

export interface CMSContent {
  global: {
    socialLinks: { platform: string; url: string; iconName: string }[];
    seo: {
      targetRegions: string[];
      locations: { locality: string; region: string; country: string }[];
    };
  };
  hero: {
    titlePrefix: string;
    titleHighlighted: string;
    titleSuffix: string;
    description: string;
    brandFormula?: string;
    cta: CMSButton;
    trustedStackLabel: string;
    marqueeLogos: CMSTechnology[];
  };
  services: {
    headerPrefix: string;
    headerHighlighted: string;
    description: string;
    cta: CMSButton & { showArrow: boolean };
    list: CMSService[];
  };
  techStack: {
    headerPrefix: string;
    headerHighlighted: string;
    headerBlueHighlighted: string;
    description: string;
    cta: CMSButton & { showArrow: boolean };
    categories: CMSTechCategory[];
  };
  industries: {
    headerPrefix: string;
    headerHighlighted: string;
    description: string;
    cta: CMSButton;
    list: CMSIndustry[];
  };
  process: {
    headerPrefix: string;
    headerHighlighted: string;
    description: string;
    cta: CMSButton & { showArrow: boolean };
    steps: CMSProcessStep[];
  };
  trustSection: {
    header: string;
    description: string;
    cta: CMSButton & { showArrow: boolean };
    badgeLabel: string;
    quote: string;
    directorName: string;
    directorTitle: string;
    directorImage: string;
    activeStatusLabel: string;
    meetTeamCta: CMSButton & { showArrow: boolean };
  };
  testimonials: {
    headerPrefix: string;
    headerHighlighted: string;
    headerSuffix: string;
    description: string;
    cta: CMSButton;
    list: CMSTestimonial[];
  };
  contact: {
    seo?: any;
    headerPrefix: string;
    headerHighlighted: string;
    headerSuffix: string;
    description: string;
    features: {
      iconName: string;
      title: string;
      desc: string;
      color: 'accent' | 'accent-blue';
    }[];
    formTitlePrefix: string;
    formTitleHighlighted: string;
    fields: {
      name: { label: string; placeholder: string };
      email: { label: string; placeholder: string };
      country: { label: string; placeholder: string };
      phone: { label: string; placeholder: string };
      message: { label: string; placeholder: string };
    };
    submitButtonLabel: string;
    submitButtonSuccess: string;
  };
  faq: {
    headerPrefix: string;
    headerHighlighted: string;
    description: string;
    items: CMSFAQItem[];
  };
  companyPage: {
    seo?: any;
    hero: {
      image: string;
      headlinePrefix: string;
      headlineHighlighted: string;
      headlineSuffix: string;
      description: string;
    };
    vision: {
      title: string;
      desc: string;
      iconName: string;
    };
    mission: {
      title: string;
      desc: string;
      iconName: string;
    };
    valuesSection: {
      badge: string;
      title: string;
      description?: string;
      list: CMSCoreValue[];
    };
    teamSection: {
      badge: string;
      title: string;
      desc: string;
      members: CMSTeamMember[];
    };
    bentoGallery: {
      badge: string;
      title: string;
      images: { src: string; alt: string; className: string }[];
    };
  };
  caseStudiesPage: {
    seo?: any;
    hero: {
      badge: string;
      title: string;
      desc: string;
    };
    filters: string[];
    list: CMSCaseStudy[];
  };
  faqs?: {
    id: number;
    question: string;
    answer: string;
  }[];
  blogPosts?: {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
  }[];
  homepageSeo?: any;
  footer?: any;
  companyFaqPage?: {
    seo?: any;
  };
  blogPage?: {
    seo?: any;
  };
  servicesPage?: {
    seo?: any;
  };
}

import { defaultContent } from './defaultContent';

export const cmsContent: CMSContent = { ...defaultContent };
