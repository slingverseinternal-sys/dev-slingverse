import { LucideIcon } from 'lucide-react';

export interface ServicePageCard {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface ServicePageProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface ServicePageStat {
  value: string;
  label: string;
}

export interface ServicePageIndustry {
  name: string;
  icon: LucideIcon;
}

export interface ServicePageTech {
  name: string;
  logoUrl?: string;
  icon?: LucideIcon;
}

export interface ServicePageFaq {
  q: string;
  a: string;
}

export interface ServicePageConfig {
  slug: string;
  
  // Hero Section
  heroBadge?: string;
  heroTitlePre: string;
  heroTitleAccent: string;
  heroTitlePost?: string;
  heroDescription: string;
  checklistItems: string[];
  heroFormSourcePage: string;
  heroConsultationCTA: string;
  
  // Why Choose Us Section
  whyChooseBadge: string;
  whyChooseTitle: string;
  whyChooseDescription: string;
  whyChooseUsCards: ServicePageCard[];
  
  // Services List Section
  servicesBadge: string;
  servicesTitle: string;
  servicesDescription: string;
  servicesList: ServicePageCard[];
  
  // Process Section
  processBadge: string;
  processTitle: string;
  processDescription: string;
  processSteps: ServicePageProcessStep[];
  
  // Capabilities Section
  stats: ServicePageStat[];
  capabilitiesBadge: string;
  capabilitiesTitle: string;
  capabilitiesDescription: string;
  capabilitiesIndustriesTitle: string;
  capabilitiesIndustriesDescription: string;
  industries: ServicePageIndustry[];
  capabilitiesTechTitle: string;
  capabilitiesTechDescription: string;
  techTags: ServicePageTech[];
  capabilitiesCTA: string;
  
  // Bottom Conversion CTA Section
  bottomCtaBadge: string;
  bottomCtaTitle: string;
  bottomCtaDescription: string;
  bottomCtaPrimaryText: string;
  bottomCtaSecondaryText: string;
  
  // FAQ Section
  faqBadge: string;
  faqTitle: string;
  faqDescription: string;
  faqItems: ServicePageFaq[];
  
  // Final Banner
  finalBannerTitle: string;
  finalBannerDescription: string;
  finalBannerCTA: string;
}
