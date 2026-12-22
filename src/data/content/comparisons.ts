export interface ComparisonFeature {
  featureName: string;
  category: string;
  slingVerse: { supported: boolean; detail: string };
  traditionalAgency: { supported: boolean; detail: string };
  freelancer: { supported: boolean; detail: string };
}

export interface ComparisonModel {
  title: string;
  pros: string[];
  cons: string[];
  pricingRange: string;
  suitableFor: string;
}

export interface ComparisonFaq {
  question: string;
  answer: string;
}

export const comparisonFeatures: ComparisonFeature[] = [
  {
    featureName: "AI Automation Integration",
    category: "Technical Capabilities",
    slingVerse: { supported: true, detail: "Native integration of RAG engines, vector search, custom agents, and LLMs." },
    traditionalAgency: { supported: false, detail: "Often treats AI as an add-on or uses third-party templates with limited customization." },
    freelancer: { supported: false, detail: "Varies heavily; typically limited to basic API wrappers without robust system architecture." }
  },
  {
    featureName: "End-to-End Type Safety (tRPC/TS)",
    category: "Code Quality & Architecture",
    slingVerse: { supported: true, detail: "Standardized TypeScript stack ensuring zero API boundary errors between client and server." },
    traditionalAgency: { supported: false, detail: "Depends on project team; legacy agencies frequently default to disjointed stack models." },
    freelancer: { supported: false, detail: "Rarely implemented due to speed compromises and lack of standardized team standards." }
  },
  {
    featureName: "HIPAA & SOC2 Compliance Readiness",
    category: "Compliance & Security",
    slingVerse: { supported: true, detail: "Built-in security audits, HL7/FHIR compliance, data residency protocols, and SOC2 checks." },
    traditionalAgency: { supported: true, detail: "Supported, but comes with high enterprise custom compliance surcharge fees." },
    freelancer: { supported: false, detail: "Not feasible; compliance requires institutional policies and extensive system oversight." }
  },
  {
    featureName: "Launch Speed (MVP in 3-4 Weeks)",
    category: "Agility & Delivery",
    slingVerse: { supported: true, detail: "Rapid boilerplate assets and agile DevOps allow product verification in under a month." },
    traditionalAgency: { supported: false, detail: "Requires lengthy discovery phases, multiple board meetings, and 3-6 months delivery." },
    freelancer: { supported: true, detail: "Can be fast, but frequently suffers from delivery delays and code quality regressions." }
  },
  {
    featureName: "Intellectual Property Sovereignty",
    category: "Legal & Governance",
    slingVerse: { supported: true, detail: "100% IP transfer on final payment with closed-loop cloud containment. No vendor lock-in." },
    traditionalAgency: { supported: true, detail: "Full IP transfer, but sometimes includes vendor software licenses lock-in." },
    freelancer: { supported: true, detail: "Legally transferred, but tracing code lineage and origin can present liability risks." }
  },
  {
    featureName: "Direct Access to Core Engineers",
    category: "Communication & Collaboration",
    slingVerse: { supported: true, detail: "Direct messaging channels with senior architects. No accounts manager gatekeepers." },
    traditionalAgency: { supported: false, detail: "All requests go through Account Managers and Business Analysts, slowing feedback." },
    freelancer: { supported: true, detail: "Direct contact, but communication availability is highly inconsistent." }
  }
];

export const comparisonModels: Record<string, ComparisonModel> = {
  slingVerse: {
    title: "SlingVerse Delivery Model",
    pros: [
      "Senior-only software engineers and AI researchers.",
      "High launch velocity (MVP deployed in 3-4 weeks).",
      "Native AI automation and cloud security compliance structures.",
      "Direct engineer communication with zero manager overhead."
    ],
    cons: [
      "Not suitable for tiny projects under $5k.",
      "Requires active client alignment to maintain high-velocity sprints."
    ],
    pricingRange: "Value-based project pricing or dedicated monthly sprint tiers.",
    suitableFor: "Startups, SMEs, and Enterprise innovation units demanding rapid AI scale and secure custom code."
  },
  traditionalAgency: {
    title: "Traditional Development Agencies",
    pros: [
      "Large teams that handle non-technical marketing and SEO copy.",
      "Extensive offline discovery and design workshops."
    ],
    cons: [
      "High administrative overhead and slow turnaround times.",
      "Senior architects design; junior contractors often write the final code.",
      "Expensive pricing models with hidden change-order fees."
    ],
    pricingRange: "Fixed-cost contracts with long sales cycles and high setup fees.",
    suitableFor: "Legacy corporations seeking high-volume documentation and formal multi-stage agency reviews."
  },
  freelancer: {
    title: "Freelance Contractors",
    pros: [
      "Low hourly rates for basic implementation scripts.",
      "High initial flexibility and direct builder access."
    ],
    cons: [
      "High risk of project abandonment and single-point-of-failure delays.",
      "Lack of cohesive engineering standards or architecture review panels.",
      "Difficult to scale output once complexity increases."
    ],
    pricingRange: "Hourly billing model ($30 - $150/hr).",
    suitableFor: "Simple CRUD apps, bug fixes, or minor maintenance tasks with low security requirements."
  }
};

export const comparisonFaqs: ComparisonFaq[] = [
  {
    question: "When is SlingVerse a better choice than a traditional development agency?",
    answer:
      "SlingVerse is a better fit when the project needs senior engineering judgment, AI automation, custom integrations, fast iteration, and direct access to builders instead of a layered account-management process."
  },
  {
    question: "When should a business choose a freelancer instead of SlingVerse?",
    answer:
      "A freelancer can be the right choice for a small bug fix, simple landing page, or narrow maintenance task. SlingVerse is better suited for systems that need architecture, security, integrations, QA, and long-term product ownership."
  },
  {
    question: "Does SlingVerse replace an internal product team?",
    answer:
      "SlingVerse can work as a product delivery partner, an extension of an internal engineering team, or a specialist AI automation squad. The model is designed to complement internal stakeholders rather than force a one-size-fits-all process."
  },
  {
    question: "How does SlingVerse reduce delivery risk?",
    answer:
      "SlingVerse reduces delivery risk through discovery, prototype validation, senior-led architecture, secure development practices, direct communication, and production deployment support."
  }
];
