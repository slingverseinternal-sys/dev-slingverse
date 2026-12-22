import { CMSCaseStudy } from '../cmsContent';

export const caseStudies: CMSCaseStudy[] = [
  {
    id: 1,
    slug: "ai-automation-for-customer-support",
    status: "solution-blueprint",
    title: "AI Customer Support Automation for E-commerce",
    // updatedAt: "2026-12-08T10:30:00.000Z",
    shortTitle: "AI Support Automation",
    subtitle: "How an e-commerce business can reduce repetitive support queries using an AI chatbot connected to order, product, and policy data.",
    industry: "E-commerce",
    category: "AI Automation",
    serviceTags: [
      "AI Chatbot",
      "Customer Support Automation",
      "RAG",
      "E-commerce Automation",
      "Workflow Automation"
    ],
    image: "/images/case-studies/ecommerce_ai.png",
    iconName: "Bot",

    client: {
      type: "Representative Scenario",
      name: "Confidential E-commerce Brand",
      company: "Online Retail Business",
      location: "India / Global",
      size: "Growth-stage business",
      departments: ["Customer Support", "Sales", "Operations", "Management"]
    },

    hero: {
      headline: "Automating E-commerce Customer Support with AI",
      description: "SlingVerse designed an AI chatbot blueprint to help online retailers handle repetitive customer queries, product questions, return policies, and order-related conversations.",
      ctaText: "Build an AI Support Bot",
      ctaLink: "/contact"
    },

    summary: "An online retail business was receiving a large volume of repetitive customer support queries related to order status, product availability, return policies, delivery timelines, and refunds. SlingVerse proposed an AI-powered support automation system that could answer common questions, retrieve relevant product and policy information, and reduce dependency on manual support agents.",

    challenge: "The business had growing customer support demand, but most queries were repetitive and time-consuming. Support agents were spending valuable time answering the same questions instead of handling complex customer issues.",

    shortChallenge: "High support volume, repetitive queries, slow response time, and manual customer service dependency.",

    fullChallenge: [
      "The support team was receiving repetitive questions about orders, refunds, returns, delivery timelines, and product details.",
      "Customers expected fast responses, especially during peak sale periods.",
      "Support agents had to manually check order systems, product pages, and policy documents before replying.",
      "The company wanted to reduce ticket volume without compromising customer experience.",
      "Existing FAQ pages were not enough because users preferred conversational support."
    ],

    problems: [
      {
        title: "Repetitive Queries",
        description: "Most support tickets were related to common topics such as delivery, refunds, and product availability."
      },
      {
        title: "Slow Response Time",
        description: "Agents needed to manually check multiple systems before responding."
      },
      {
        title: "Support Overload",
        description: "During campaigns and festive sales, ticket volume increased sharply."
      },
      {
        title: "Static FAQ Limitation",
        description: "Customers did not always find answers through traditional FAQ pages."
      },
      {
        title: "Inconsistent Replies",
        description: "Different agents sometimes gave different responses for similar queries."
      }
    ],

    solution: "SlingVerse proposed an AI chatbot powered by retrieval-based knowledge search, product catalog understanding, policy document indexing, and human handover for complex queries.",

    shortSolution: "An AI chatbot connected to product, order, FAQ, and policy data for faster customer support.",

    fullSolution: [
      "SlingVerse designed a chatbot interface that could be added to the website and customer support flow.",
      "The AI system would use a structured knowledge base containing return policies, shipping information, product details, and support FAQs.",
      "A RAG-based architecture was proposed to reduce hallucination and ensure the AI uses approved business content.",
      "For complex or sensitive queries, the chatbot would escalate the conversation to a human support agent.",
      "The platform could be extended later with order tracking, CRM integration, WhatsApp support, and analytics."
    ],

    modules: [
      {
        title: "AI Chatbot Interface",
        description: "Conversational chatbot for website visitors and customers.",
        features: [
          "Natural language conversation",
          "Website chat widget",
          "Mobile-friendly interface",
          "Human handover option"
        ]
      },
      {
        title: "Knowledge Base Engine",
        description: "Centralized content source for FAQs, policies, product information, and support documents.",
        features: [
          "FAQ indexing",
          "Policy document search",
          "Product catalog reference",
          "Content update workflow"
        ]
      },
      {
        title: "RAG Pipeline",
        description: "Retrieval-based system to help the AI answer from approved business data.",
        features: [
          "Vector search",
          "Document retrieval",
          "Context-aware responses",
          "Reduced hallucination risk"
        ]
      },
      {
        title: "Support Escalation",
        description: "Escalates unresolved or sensitive queries to a human agent.",
        features: [
          "Manual takeover",
          "Ticket creation",
          "Conversation history",
          "Priority tagging"
        ]
      }
    ],

    aiAutomationLayer: {
      title: "AI Automation Layer",
      description: "The AI layer helps answer common questions, summarize support issues, and identify repeated customer pain points.",
      examples: [
        "Where is my order?",
        "What is your return policy?",
        "Is this product available in size XL?",
        "Summarize today’s top customer complaints.",
        "Escalate refund-related cases to a human agent."
      ]
    },

    results: [
      {
        metric: "Support Load",
        value: "Projected Reduction",
        description: "Repetitive customer queries can be reduced through automated chatbot responses."
      },
      {
        metric: "Response Time",
        value: "Improved",
        description: "Customers can receive instant answers for common support questions."
      },
      {
        metric: "Agent Productivity",
        value: "Improved",
        description: "Support agents can focus on complex and high-value customer issues."
      },
      {
        metric: "Customer Experience",
        value: "Improved",
        description: "Fast, consistent, and always-available support can improve customer satisfaction."
      }
    ],

    beforeAfter: {
      before: [
        "Manual ticket handling",
        "Repeated customer questions",
        "Slow support response",
        "Static FAQ pages",
        "No chatbot assistance"
      ],
      after: [
        "AI chatbot support",
        "Automated FAQ handling",
        "Instant responses",
        "Human handover",
        "Support analytics"
      ]
    },

    techStack: [
      "Next.js",
      "Node.js",
      "OpenAI / Azure OpenAI",
      "Vector Database",
      "PostgreSQL",
      "CRM Integration",
      "WhatsApp API"
    ],

    roadmap: [
      {
        phase: "Phase 1",
        title: "Support Workflow Discovery",
        duration: "1 week",
        activities: [
          "Review existing support queries",
          "Identify repetitive questions",
          "Collect FAQs and policy documents",
          "Define escalation rules"
        ]
      },
      {
        phase: "Phase 2",
        title: "Chatbot MVP",
        duration: "3-4 weeks",
        activities: [
          "Build chatbot UI",
          "Create knowledge base",
          "Set up RAG pipeline",
          "Test responses"
        ]
      },
      {
        phase: "Phase 3",
        title: "Integration & Optimisation",
        duration: "2-4 weeks",
        activities: [
          "Connect CRM or ticketing system",
          "Add analytics",
          "Train team",
          "Improve chatbot accuracy"
        ]
      }
    ],

    engagementModel: [
      "AI Automation Sprint",
      "MVP Build",
      "Monthly Optimisation Retainer"
    ],

    testimonial: null,

    disclaimer: "This is a representative solution blueprint. Actual scope, features, integrations, timelines, and business outcomes may vary after discovery.",

    cta: {
      title: "Want to automate customer support with AI?",
      description: "SlingVerse helps e-commerce businesses build AI chatbots, support automation workflows, and customer experience systems.",
      buttonText: "Discuss AI Support Automation",
      buttonLink: "/contact",
      email: "contact@slingverse.in",
      phone: "+91 70443 99907"
    },

    seo: {
      metaTitle: "AI Customer Support Automation for E-commerce | SlingVerse",
      metaDescription: "Explore how SlingVerse designs AI chatbot and customer support automation solutions for e-commerce businesses.",
      keywords: [
        "AI chatbot for ecommerce",
        "customer support automation",
        "AI support bot",
        "RAG chatbot",
        "ecommerce automation",
        "SlingVerse AI automation"
      ]
    }
  },

  {
    id: 2,
    slug: "custom-crm-for-real-estate-business",
    status: "solution-blueprint",
    title: "Custom CRM for Real Estate Lead Management",
    // updatedAt: "2026-12-08T10:30:00.000Z",
    shortTitle: "Real Estate CRM",
    subtitle: "How a real estate business can manage leads, site visits, follow-ups, inventory, and sales pipelines through a custom CRM.",
    industry: "Real Estate",
    category: "Custom Software Development",
    serviceTags: [
      "CRM Development",
      "Lead Management",
      "Real Estate Software",
      "Sales Automation",
      "Dashboard Development"
    ],
    image: "/images/case-studies/realestate_crm.png",
    iconName: "Building2",

    client: {
      type: "Representative Scenario",
      name: "Confidential Real Estate Developer",
      company: "Property Development Company",
      location: "India",
      size: "Mid-sized business",
      departments: ["Sales", "Marketing", "Site Team", "Management"]
    },

    hero: {
      headline: "Digitising Real Estate Sales with a Custom CRM",
      description: "SlingVerse designed a CRM blueprint to help real estate companies manage leads, follow-ups, site visits, property inventory, and sales conversion tracking.",
      ctaText: "Build a Real Estate CRM",
      ctaLink: "/contact"
    },

    summary: "A real estate company was generating leads from Meta Ads, Google Ads, property portals, referrals, and walk-ins, but lead tracking was scattered across Excel sheets, WhatsApp groups, and salespeople’s personal follow-up lists. SlingVerse proposed a custom CRM to centralize lead capture, follow-up reminders, site visit tracking, inventory status, and management reporting.",

    challenge: "The company was losing visibility over leads and follow-ups because there was no centralized CRM system. Management could not clearly track which leads were active, which salesperson was following up, and which properties were generating the best interest.",

    shortChallenge: "Scattered leads, missed follow-ups, poor pipeline visibility, and manual real estate sales tracking.",

    fullChallenge: [
      "Leads were coming from multiple online and offline sources.",
      "Salespeople were maintaining their own follow-up lists.",
      "Management did not have a live view of lead status or salesperson performance.",
      "Site visit scheduling was manual and often unstructured.",
      "Available property inventory was not clearly connected with the sales pipeline.",
      "Marketing spend could not be properly connected to actual conversions."
    ],

    problems: [
      {
        title: "Lead Leakage",
        description: "Leads from different channels were not captured into one centralized system."
      },
      {
        title: "Missed Follow-ups",
        description: "Salespeople relied on manual reminders and WhatsApp messages."
      },
      {
        title: "No Pipeline Visibility",
        description: "Management could not track lead stages in real time."
      },
      {
        title: "Unstructured Site Visits",
        description: "Site visit scheduling and completion tracking were handled manually."
      },
      {
        title: "Weak Campaign Attribution",
        description: "The business could not easily identify which campaigns produced qualified leads."
      }
    ],

    solution: "SlingVerse proposed a custom real estate CRM with lead capture, pipeline tracking, follow-up automation, site visit scheduling, property inventory mapping, and sales performance dashboards.",

    shortSolution: "A custom CRM for real estate lead management, follow-ups, site visits, and sales reporting.",

    fullSolution: [
      "The CRM would capture leads from website forms, Meta Ads, Google Ads, landing pages, and manual entry.",
      "Each lead would move through predefined stages such as new lead, contacted, interested, site visit scheduled, negotiation, booked, and lost.",
      "Sales teams would receive follow-up reminders and task notifications.",
      "Management dashboards would show campaign performance, salesperson activity, property interest, and conversion status.",
      "The system could later integrate with WhatsApp, IVR, email marketing, and accounting tools."
    ],

    modules: [
      {
        title: "Lead Capture Module",
        description: "Centralized lead collection from multiple channels.",
        features: [
          "Website form leads",
          "Manual lead entry",
          "Campaign source tracking",
          "Lead assignment",
          "Duplicate lead detection"
        ]
      },
      {
        title: "Sales Pipeline",
        description: "Tracks every lead from inquiry to booking.",
        features: [
          "Custom lead stages",
          "Lead status update",
          "Follow-up history",
          "Lost reason tracking",
          "Priority tagging"
        ]
      },
      {
        title: "Site Visit Management",
        description: "Schedules and tracks site visits for interested prospects.",
        features: [
          "Visit scheduling",
          "Salesperson assignment",
          "Visit status",
          "Customer feedback",
          "Reschedule reminders"
        ]
      },
      {
        title: "Property Inventory",
        description: "Maps leads to available plots, flats, units, or properties.",
        features: [
          "Available property list",
          "Booked property status",
          "Unit-wise details",
          "Price information",
          "Inventory status tracking"
        ]
      },
      {
        title: "Management Dashboard",
        description: "Gives leadership visibility into sales and marketing performance.",
        features: [
          "Lead source analysis",
          "Salesperson performance",
          "Campaign ROI view",
          "Booking pipeline",
          "Follow-up pending list"
        ]
      }
    ],

    aiAutomationLayer: {
      title: "AI Sales Assistant",
      description: "AI can help sales managers summarize leads, identify high-intent prospects, and generate follow-up messages.",
      examples: [
        "Summarize all hot leads from this week.",
        "List leads who missed site visits.",
        "Create a WhatsApp follow-up message for interested buyers.",
        "Show leads from Meta Ads with highest conversion potential.",
        "Summarize salesperson performance this month."
      ]
    },

    results: [
      {
        metric: "Lead Tracking",
        value: "Improved",
        description: "All leads can be captured and tracked from one system."
      },
      {
        metric: "Follow-up Discipline",
        value: "Improved",
        description: "Automated reminders can reduce missed follow-ups."
      },
      {
        metric: "Sales Visibility",
        value: "Improved",
        description: "Management can monitor the active pipeline in real time."
      },
      {
        metric: "Campaign Attribution",
        value: "Enabled",
        description: "Marketing sources can be connected with actual lead and booking data."
      }
    ],

    beforeAfter: {
      before: [
        "Excel-based lead tracking",
        "Manual follow-ups",
        "No live sales dashboard",
        "Scattered lead sources",
        "Unstructured site visit tracking"
      ],
      after: [
        "Centralized CRM",
        "Automated reminders",
        "Live pipeline dashboard",
        "Lead source tracking",
        "Site visit management"
      ]
    },

    techStack: [
      "React / Next.js",
      "Node.js / Laravel",
      "PostgreSQL / MySQL",
      "WhatsApp API",
      "Google Ads Integration",
      "Meta Lead Ads Integration",
      "Role-Based Access"
    ],

    roadmap: [
      {
        phase: "Phase 1",
        title: "CRM Discovery",
        duration: "1 week",
        activities: [
          "Map current lead sources",
          "Define sales pipeline stages",
          "Review reporting needs",
          "Define user roles"
        ]
      },
      {
        phase: "Phase 2",
        title: "CRM MVP",
        duration: "4-6 weeks",
        activities: [
          "Lead capture",
          "Pipeline dashboard",
          "Follow-up reminders",
          "Salesperson assignment"
        ]
      },
      {
        phase: "Phase 3",
        title: "Automation & Integrations",
        duration: "3-5 weeks",
        activities: [
          "WhatsApp integration",
          "Ad platform lead capture",
          "Site visit tracking",
          "Management reports"
        ]
      }
    ],

    engagementModel: [
      "Fixed Scope CRM Build",
      "Monthly Support Retainer",
      "CRM + Marketing Automation Package"
    ],

    testimonial: null,

    disclaimer: "This is a representative solution blueprint for real estate businesses. Actual scope and outcomes may vary after discovery.",

    cta: {
      title: "Need a CRM for your real estate business?",
      description: "SlingVerse builds custom CRM systems for lead management, sales tracking, site visits, and automation.",
      buttonText: "Discuss CRM Development",
      buttonLink: "/contact",
      email: "contact@slingverse.in",
      phone: "+91 70443 99907"
    },

    seo: {
      metaTitle: "Custom Real Estate CRM Development | SlingVerse Case Study",
      metaDescription: "See how SlingVerse designs real estate CRM solutions for lead management, follow-ups, site visits, and sales dashboards.",
      keywords: [
        "real estate CRM development",
        "custom CRM for real estate",
        "property lead management software",
        "real estate sales automation",
        "CRM development India"
      ]
    }
  },

  {
    id: 3,
    slug: "warehouse-hrms-gps-attendance-system",
    status: "solution-blueprint",
    title: "Warehouse HRMS with GPS Attendance & Workforce Tracking",
    // updatedAt: "2026-12-08T10:30:00.000Z",
    shortTitle: "Warehouse HRMS",
    subtitle: "How warehouse and logistics companies can manage field staff attendance, shifts, payroll, routes, and workforce visibility.",
    industry: "Warehouse & Logistics",
    category: "Custom Software Development",
    serviceTags: [
      "HRMS",
      "GPS Attendance",
      "Workforce Tracking",
      "Payroll Automation",
      "Logistics Software"
    ],
    image: "/images/case-studies/warehouse_hrms.png",
    iconName: "MapPin",

    client: {
      type: "Representative Scenario",
      name: "Confidential Logistics Operator",
      company: "Warehouse & Logistics Business",
      location: "India",
      size: "Multi-location workforce",
      departments: ["HR", "Operations", "Payroll", "Field Supervisors", "Management"]
    },

    hero: {
      headline: "Modern Workforce Management for Warehouse & Logistics Teams",
      description: "SlingVerse designed an HRMS blueprint with GPS attendance, geo-fencing, shift tracking, payroll workflows, and live workforce visibility.",
      ctaText: "Build a Workforce HRMS",
      ctaLink: "/contact"
    },

    summary: "A warehouse and logistics company needed better visibility over its distributed workforce. Attendance was manually collected, supervisors used WhatsApp for updates, salary calculations were delayed, and management had limited visibility into field movement. SlingVerse proposed a GPS-enabled HRMS platform to digitize attendance, shifts, payroll, leave, route tracking, and workforce reporting.",

    challenge: "The company was managing field attendance and workforce operations manually across multiple warehouse locations, creating payroll errors, attendance disputes, and limited operational control.",

    shortChallenge: "Manual attendance, payroll delays, limited workforce visibility, and poor field staff tracking.",

    fullChallenge: [
      "Employees and field staff were working across multiple warehouses and routes.",
      "Attendance was marked manually or through supervisor confirmation.",
      "Payroll teams had to validate attendance and shift data manually.",
      "Management could not view real-time workforce presence across locations.",
      "Expense submissions, leave approvals, and salary slips were handled through fragmented processes.",
      "The company wanted a mobile-first system for workers and an admin dashboard for HR and operations."
    ],

    problems: [
      {
        title: "Manual Attendance",
        description: "Attendance depended on supervisors, registers, or manual confirmation."
      },
      {
        title: "Payroll Errors",
        description: "Salary calculation was affected by incomplete attendance and shift records."
      },
      {
        title: "No Location Validation",
        description: "The company could not verify if attendance was marked from the correct location."
      },
      {
        title: "Slow Leave Approvals",
        description: "Leave requests were managed through calls or messages."
      },
      {
        title: "Limited Workforce Visibility",
        description: "Management lacked a real-time view of available staff."
      }
    ],

    solution: "SlingVerse proposed a mobile-first HRMS with GPS attendance, geo-fencing, shift management, leave approval, expense submission, payroll support, live location visibility, and role-based admin dashboards.",

    shortSolution: "A GPS-enabled HRMS for attendance, shifts, payroll, leave, expenses, and workforce visibility.",

    fullSolution: [
      "The mobile application would allow employees to mark attendance only within approved geo-fenced locations.",
      "Supervisors could view attendance, shift status, and field movement.",
      "HR teams could manage leave requests, holidays, salary slips, and employee records.",
      "Operations managers could track workforce availability across warehouses.",
      "Payroll data could be generated based on attendance, shifts, leaves, and approved expenses.",
      "The platform could later integrate biometric devices, payroll software, route tracking, and ERP systems."
    ],

    modules: [
      {
        title: "GPS Attendance",
        description: "Allows employees to mark attendance from approved locations.",
        features: [
          "GPS-based check-in",
          "Geo-fencing",
          "Check-in/check-out logs",
          "Selfie attendance",
          "Late mark tracking"
        ]
      },
      {
        title: "Shift Management",
        description: "Manages shift assignment and attendance mapping.",
        features: [
          "Shift roster",
          "Overtime tracking",
          "Shift change request",
          "Supervisor approval",
          "Shift-wise reports"
        ]
      },
      {
        title: "Payroll Support",
        description: "Generates payroll-ready data based on attendance and leave records.",
        features: [
          "Attendance summary",
          "Leave deduction",
          "Overtime calculation",
          "Salary slip generation",
          "Payroll export"
        ]
      },
      {
        title: "Leave & Holiday Management",
        description: "Digitizes employee leave requests and approval workflows.",
        features: [
          "Leave application",
          "Approval workflow",
          "Holiday calendar",
          "Leave balance",
          "Leave reports"
        ]
      },
      {
        title: "Admin Dashboard",
        description: "Gives HR and management centralized control.",
        features: [
          "Employee database",
          "Location-wise attendance",
          "Payroll reports",
          "Live staff count",
          "Department-wise workforce view"
        ]
      }
    ],

    aiAutomationLayer: {
      title: "AI Workforce Insights",
      description: "AI can summarize attendance issues, identify absentee patterns, and generate payroll exception reports.",
      examples: [
        "Show employees with repeated late attendance.",
        "Summarize attendance exceptions this week.",
        "List workers absent for more than 3 days.",
        "Generate payroll exception summary.",
        "Identify locations with low attendance compliance."
      ]
    },

    results: [
      {
        metric: "Attendance Accuracy",
        value: "Improved",
        description: "GPS and geo-fencing can reduce false attendance and manual disputes."
      },
      {
        metric: "Payroll Processing",
        value: "Faster",
        description: "Payroll teams can use structured attendance and leave data."
      },
      {
        metric: "Workforce Visibility",
        value: "Improved",
        description: "Management can view staff availability across locations."
      },
      {
        metric: "HR Efficiency",
        value: "Improved",
        description: "Leave, salary slip, and employee records become easier to manage."
      }
    ],

    beforeAfter: {
      before: [
        "Manual attendance",
        "Supervisor dependency",
        "Payroll disputes",
        "No GPS validation",
        "Fragmented leave process"
      ],
      after: [
        "GPS attendance",
        "Geo-fenced check-in",
        "Payroll-ready reports",
        "Live workforce dashboard",
        "Digital leave workflow"
      ]
    },

    techStack: [
      "React / Next.js",
      "Flutter / React Native",
      "Node.js / Laravel",
      "PostgreSQL / MySQL",
      "Google Maps API",
      "GPS Tracking",
      "Role-Based Access"
    ],

    roadmap: [
      {
        phase: "Phase 1",
        title: "HR & Operations Discovery",
        duration: "1-2 weeks",
        activities: [
          "Map employee categories",
          "Define attendance rules",
          "Identify warehouse locations",
          "Define payroll logic"
        ]
      },
      {
        phase: "Phase 2",
        title: "MVP Development",
        duration: "6-8 weeks",
        activities: [
          "Employee app",
          "GPS attendance",
          "Admin dashboard",
          "Leave management"
        ]
      },
      {
        phase: "Phase 3",
        title: "Payroll & Tracking Expansion",
        duration: "4-6 weeks",
        activities: [
          "Payroll reports",
          "Expense management",
          "Live location view",
          "Salary slip module"
        ]
      }
    ],

    engagementModel: [
      "MVP Build",
      "Dedicated Development Model",
      "Support & Maintenance Retainer"
    ],

    testimonial: null,

    disclaimer: "This is a representative solution blueprint for warehouse and logistics workforce management.",

    cta: {
      title: "Need GPS attendance and workforce tracking?",
      description: "SlingVerse builds custom HRMS platforms for warehouse, logistics, and field workforce teams.",
      buttonText: "Discuss HRMS Development",
      buttonLink: "/contact",
      email: "contact@slingverse.in",
      phone: "+91 70443 99907"
    },

    seo: {
      metaTitle: "Warehouse HRMS with GPS Attendance | SlingVerse",
      metaDescription: "Explore SlingVerse’s HRMS solution blueprint for GPS attendance, payroll, workforce tracking, and warehouse operations.",
      keywords: [
        "warehouse HRMS",
        "GPS attendance software",
        "geo fencing attendance",
        "logistics workforce management",
        "custom HRMS development"
      ]
    }
  },

  {
    id: 4,
    slug: "ai-lead-qualification-for-b2b-sales",
    status: "solution-blueprint",
    title: "AI Lead Qualification System for B2B Sales Teams",
    // updatedAt: "2026-12-08T10:30:00.000Z",
    shortTitle: "AI Lead Qualification",
    subtitle: "How B2B companies can use AI to qualify leads, score prospects, summarize conversations, and improve sales productivity.",
    industry: "B2B Services",
    category: "AI Automation",
    serviceTags: [
      "AI Lead Scoring",
      "Sales Automation",
      "CRM Automation",
      "B2B Sales",
      "AI Assistant"
    ],
    image: "/images/case-studies/b2b_ai.png",
    iconName: "Target",

    client: {
      type: "Representative Scenario",
      name: "Confidential B2B Services Company",
      company: "B2B Sales Organisation",
      location: "India / International",
      size: "Growth-stage company",
      departments: ["Sales", "Marketing", "Inside Sales", "Management"]
    },

    hero: {
      headline: "Improving B2B Sales Productivity with AI Lead Qualification",
      description: "SlingVerse designed an AI lead qualification system that helps sales teams prioritize high-intent prospects and reduce manual lead review.",
      ctaText: "Automate Lead Qualification",
      ctaLink: "/contact"
    },

    summary: "A B2B company was receiving leads from LinkedIn, website forms, email campaigns, paid ads, and referrals. Sales teams were spending too much time manually reviewing unqualified leads. SlingVerse proposed an AI-powered lead qualification system that could score leads based on BANT signals, summarize prospect intent, and push qualified leads into the CRM.",

    challenge: "The sales team had many leads but limited clarity on which prospects were worth immediate attention. Manual qualification slowed down response time and reduced sales efficiency.",

    shortChallenge: "Too many unqualified leads, manual lead review, slow response, and weak prioritisation.",

    fullChallenge: [
      "Leads were coming from multiple sources with inconsistent data quality.",
      "Sales representatives had to manually read messages, websites, company profiles, and campaign responses.",
      "High-intent leads were sometimes delayed because the team was busy reviewing low-quality inquiries.",
      "There was no automated scoring model based on budget, authority, need, and timeline.",
      "Management wanted better visibility into lead quality and source performance."
    ],

    problems: [
      {
        title: "Manual Lead Review",
        description: "Sales teams had to evaluate each lead manually."
      },
      {
        title: "No Lead Scoring",
        description: "All leads were treated equally regardless of buying intent."
      },
      {
        title: "Slow Response Time",
        description: "Qualified prospects were not always contacted quickly."
      },
      {
        title: "Poor CRM Hygiene",
        description: "Lead data was incomplete, inconsistent, or not properly categorized."
      },
      {
        title: "Weak Sales Prioritisation",
        description: "Sales teams could not easily identify high-value opportunities."
      }
    ],

    solution: "SlingVerse proposed an AI lead qualification engine that enriches lead data, detects intent, scores opportunities, summarizes requirements, and routes qualified leads to the right salesperson.",

    shortSolution: "An AI-powered lead scoring and qualification workflow for B2B sales teams.",

    fullSolution: [
      "The AI system would collect leads from website forms, LinkedIn campaigns, email outreach, and CRM sources.",
      "Each lead would be analyzed based on company profile, inquiry text, service need, urgency, budget indicators, and decision-maker signals.",
      "The system would generate a lead score and qualification summary.",
      "Qualified leads would be pushed into the CRM with recommended next steps.",
      "Sales managers could view lead source quality, conversion trends, and follow-up status."
    ],

    modules: [
      {
        title: "Lead Intake Engine",
        description: "Collects leads from multiple channels into one workflow.",
        features: [
          "Website form capture",
          "LinkedIn lead import",
          "Email campaign leads",
          "Manual lead upload",
          "CRM sync"
        ]
      },
      {
        title: "AI Qualification Engine",
        description: "Analyzes lead quality and intent.",
        features: [
          "BANT-based scoring",
          "Intent detection",
          "Requirement summary",
          "Urgency tagging",
          "Decision-maker signal detection"
        ]
      },
      {
        title: "CRM Routing",
        description: "Pushes qualified leads into CRM workflows.",
        features: [
          "Lead assignment",
          "Priority tagging",
          "Follow-up task creation",
          "Sales notes",
          "Pipeline stage mapping"
        ]
      },
      {
        title: "Sales Dashboard",
        description: "Gives management visibility into lead quality and team performance.",
        features: [
          "Lead score dashboard",
          "Source-wise lead quality",
          "Qualified vs unqualified leads",
          "Response time tracking",
          "Sales conversion insights"
        ]
      }
    ],

    aiAutomationLayer: {
      title: "AI Sales Intelligence Layer",
      description: "AI helps identify better leads, summarize requirements, and recommend sales actions.",
      examples: [
        "Score this lead based on BANT.",
        "Summarize the prospect’s requirement.",
        "Suggest the next follow-up message.",
        "Identify high-intent leads from this week.",
        "List leads with enterprise potential."
      ]
    },

    results: [
      {
        metric: "Sales Productivity",
        value: "Improved",
        description: "Sales teams can focus more time on qualified prospects."
      },
      {
        metric: "Lead Prioritisation",
        value: "Improved",
        description: "High-intent leads can be identified faster."
      },
      {
        metric: "CRM Quality",
        value: "Improved",
        description: "Lead summaries and qualification notes improve CRM hygiene."
      },
      {
        metric: "Response Time",
        value: "Faster",
        description: "Qualified leads can be routed quickly to sales teams."
      }
    ],

    beforeAfter: {
      before: [
        "Manual lead review",
        "No lead score",
        "Slow qualification",
        "Unclear lead priority",
        "Incomplete CRM data"
      ],
      after: [
        "AI lead scoring",
        "BANT qualification",
        "Automated lead summaries",
        "Priority routing",
        "Sales dashboard"
      ]
    },

    techStack: [
      "Next.js",
      "Node.js",
      "OpenAI / Gemini",
      "CRM API",
      "PostgreSQL",
      "Email Parser",
      "Automation Workflow Engine"
    ],

    roadmap: [
      {
        phase: "Phase 1",
        title: "Sales Process Mapping",
        duration: "1 week",
        activities: [
          "Define lead sources",
          "Map qualification criteria",
          "Review CRM process",
          "Define scoring logic"
        ]
      },
      {
        phase: "Phase 2",
        title: "AI Qualification MVP",
        duration: "3-5 weeks",
        activities: [
          "Lead intake setup",
          "AI scoring logic",
          "Lead summary generation",
          "Dashboard MVP"
        ]
      },
      {
        phase: "Phase 3",
        title: "CRM & Automation",
        duration: "2-4 weeks",
        activities: [
          "CRM integration",
          "Lead routing",
          "Follow-up automation",
          "Reporting optimisation"
        ]
      }
    ],

    engagementModel: [
      "AI Automation Sprint",
      "CRM Automation Project",
      "Sales Ops Retainer"
    ],

    testimonial: null,

    disclaimer: "This is a representative B2B sales automation blueprint. Actual scoring models and outcomes depend on business data and sales process maturity.",

    cta: {
      title: "Want AI to qualify your sales leads?",
      description: "SlingVerse helps B2B companies automate lead scoring, CRM updates, and sales follow-up workflows.",
      buttonText: "Discuss Sales Automation",
      buttonLink: "/contact",
      email: "contact@slingverse.in",
      phone: "+91 70443 99907"
    },

    seo: {
      metaTitle: "AI Lead Qualification for B2B Sales | SlingVerse",
      metaDescription: "Learn how SlingVerse designs AI lead scoring and sales automation systems for B2B companies.",
      keywords: [
        "AI lead scoring",
        "B2B lead qualification",
        "sales automation",
        "CRM automation",
        "AI sales assistant",
        "BANT lead scoring"
      ]
    }
  },

  {
    id: 5,
    slug: "mvp-development-for-startup-idea-validation",
    status: "solution-blueprint",
    title: "MVP Development for Startup Idea Validation",
    // updatedAt: "2026-12-08T10:30:00.000Z",
    shortTitle: "Startup MVP Build",
    subtitle: "How startups can convert an idea into a functional MVP for validation, investor conversations, and early customer testing.",
    industry: "Startup",
    category: "MVP Development",
    serviceTags: [
      "MVP Development",
      "Startup Software",
      "Product Strategy",
      "Web App Development",
      "Idea Validation"
    ],
    image: "/images/case-studies/startup_mvp.png",
    iconName: "Rocket",

    client: {
      type: "Representative Scenario",
      name: "Early-stage Founder",
      company: "Startup Venture",
      location: "India / Global",
      size: "Early-stage",
      departments: ["Founder", "Product", "Technology", "Marketing"]
    },

    hero: {
      headline: "Turning a Startup Idea into a Market-Ready MVP",
      description: "SlingVerse designed an MVP development blueprint to help founders validate ideas quickly without overbuilding the first version.",
      ctaText: "Build Your MVP",
      ctaLink: "/contact"
    },

    summary: "A startup founder had a promising business idea but needed a functional MVP to test the concept with users, present to investors, and validate product-market fit. SlingVerse proposed a lean MVP development approach focused on core user journeys, essential features, scalable architecture, and fast launch.",

    challenge: "The founder needed to move fast but avoid spending too much on unnecessary features before market validation.",

    shortChallenge: "Idea stage, unclear feature priorities, limited budget, and need for fast market validation.",

    fullChallenge: [
      "The founder had a concept but no technical product roadmap.",
      "There were many feature ideas, but no clear MVP priority.",
      "The business needed a functional product to test with early users.",
      "The founder wanted investor-friendly product screens and workflows.",
      "The MVP needed to be scalable enough for future phases but lean enough for quick launch."
    ],

    problems: [
      {
        title: "Unclear Product Scope",
        description: "The founder had multiple ideas but needed a focused MVP feature set."
      },
      {
        title: "Budget Limitation",
        description: "Building a full product before validation would increase risk."
      },
      {
        title: "No Technical Roadmap",
        description: "The idea needed to be converted into user flows, modules, and development phases."
      },
      {
        title: "Investor Readiness",
        description: "The product needed to look credible for demos and investor conversations."
      },
      {
        title: "Fast Launch Requirement",
        description: "The founder needed a working version quickly to test market response."
      }
    ],

    solution: "SlingVerse proposed a lean MVP build with discovery, product architecture, clickable prototype, core feature development, analytics setup, and post-launch iteration planning.",

    shortSolution: "A lean MVP development framework for fast startup idea validation.",

    fullSolution: [
      "SlingVerse first converted the idea into clear user personas, user journeys, and product modules.",
      "The feature list was divided into must-have, should-have, and future-phase items.",
      "A clickable prototype was planned to validate UX before development.",
      "The MVP would include only the core workflows required for user testing.",
      "Analytics would be added to track user behavior and support future product decisions."
    ],

    modules: [
      {
        title: "Product Discovery",
        description: "Defines the business model, target users, and core product workflows.",
        features: [
          "User persona mapping",
          "Problem statement definition",
          "Feature prioritisation",
          "MVP scope document",
          "Product roadmap"
        ]
      },
      {
        title: "Prototype Design",
        description: "Creates a clickable interface for review and validation.",
        features: [
          "Wireframes",
          "User flow design",
          "Clickable prototype",
          "UI design system",
          "Stakeholder review"
        ]
      },
      {
        title: "MVP Development",
        description: "Builds the first functional version of the product.",
        features: [
          "User login",
          "Core workflows",
          "Admin panel",
          "Database setup",
          "Basic reporting"
        ]
      },
      {
        title: "Launch & Feedback",
        description: "Supports early launch, user testing, and iteration planning.",
        features: [
          "Beta launch",
          "Analytics setup",
          "Feedback collection",
          "Bug fixing",
          "Phase 2 roadmap"
        ]
      }
    ],

    aiAutomationLayer: {
      title: "AI-Assisted Product Planning",
      description: "AI can help with feature prioritisation, user feedback analysis, and product roadmap planning.",
      examples: [
        "Summarize user feedback from beta testing.",
        "Identify the most requested features.",
        "Generate release notes for the MVP.",
        "Suggest Phase 2 features based on user behavior.",
        "Create investor demo talking points."
      ]
    },

    results: [
      {
        metric: "Launch Speed",
        value: "Faster",
        description: "A focused MVP approach helps founders launch faster."
      },
      {
        metric: "Development Risk",
        value: "Reduced",
        description: "Only essential features are built before market validation."
      },
      {
        metric: "Investor Readiness",
        value: "Improved",
        description: "A working MVP improves credibility during investor discussions."
      },
      {
        metric: "Product Clarity",
        value: "Improved",
        description: "The founder gets a structured roadmap instead of scattered ideas."
      }
    ],

    beforeAfter: {
      before: [
        "Idea only",
        "No product roadmap",
        "Unclear feature list",
        "No prototype",
        "No validation system"
      ],
      after: [
        "Defined MVP scope",
        "Clickable prototype",
        "Functional product",
        "User feedback loop",
        "Phase-wise roadmap"
      ]
    },

    techStack: [
      "Next.js",
      "React Native / Flutter",
      "Node.js / Laravel",
      "PostgreSQL / MySQL",
      "Firebase",
      "Cloud Hosting",
      "Analytics Tools"
    ],

    roadmap: [
      {
        phase: "Phase 1",
        title: "Idea Discovery",
        duration: "1 week",
        activities: [
          "Define product concept",
          "Map user personas",
          "Prioritize features",
          "Finalize MVP scope"
        ]
      },
      {
        phase: "Phase 2",
        title: "Prototype",
        duration: "1-2 weeks",
        activities: [
          "Wireframes",
          "UI design",
          "Clickable prototype",
          "Founder review"
        ]
      },
      {
        phase: "Phase 3",
        title: "MVP Build",
        duration: "4-8 weeks",
        activities: [
          "Frontend development",
          "Backend development",
          "Admin panel",
          "Testing",
          "Deployment"
        ]
      }
    ],

    engagementModel: [
      "MVP Build Model",
      "Startup Product Sprint",
      "Dedicated Development Support"
    ],

    testimonial: null,

    disclaimer: "This is a representative MVP development blueprint. Actual scope, pricing, and timeline depend on product complexity.",

    cta: {
      title: "Have a startup idea to validate?",
      description: "SlingVerse helps founders convert ideas into MVPs, prototypes, and scalable digital products.",
      buttonText: "Discuss Your MVP",
      buttonLink: "/contact",
      email: "contact@slingverse.in",
      phone: "+91 70443 99907"
    },

    seo: {
      metaTitle: "MVP Development for Startups | SlingVerse",
      metaDescription: "Explore SlingVerse’s MVP development approach for startup founders looking to validate product ideas quickly.",
      keywords: [
        "MVP development company",
        "startup MVP development",
        "build MVP India",
        "startup product development",
        "idea validation software"
      ]
    }
  },

  {
    id: 6,
    slug: "legacy-erp-modernisation-for-distribution-business",
    status: "solution-blueprint",
    title: "Legacy ERP Modernisation for Distribution Businesses",
    // updatedAt: "2026-12-08T10:30:00.000Z",
    shortTitle: "ERP Modernisation",
    subtitle: "How distributors can modernise outdated ERP workflows with dashboards, integrations, and custom modules.",
    industry: "Distribution",
    category: "Legacy Modernisation",
    serviceTags: [
      "Legacy ERP Modernisation",
      "Custom Software",
      "System Integration",
      "Dashboard Development",
      "Business Automation"
    ],
    image: "/images/case-studies/legacy_manufacturing.png",
    iconName: "RefreshCcw",

    client: {
      type: "Representative Scenario",
      name: "Confidential Distribution Company",
      company: "B2B Distribution Business",
      location: "India",
      size: "Mid-sized business",
      departments: ["Sales", "Inventory", "Accounts", "Operations", "Management"]
    },

    hero: {
      headline: "Modernising Legacy ERP Workflows Without Full Replacement",
      description: "SlingVerse designed a modernisation approach for businesses using outdated ERP systems that need better dashboards, workflows, and integrations.",
      ctaText: "Modernise Your ERP",
      ctaLink: "/contact"
    },

    summary: "A distribution business was using an old ERP that handled basic billing and inventory but lacked modern dashboards, mobile access, integrations, and automation. SlingVerse proposed a legacy modernisation layer that could sit around the existing ERP and improve usability, reporting, and workflow efficiency without disrupting core operations.",

    challenge: "The business depended on an old ERP, but replacing it completely would be expensive, risky, and disruptive.",

    shortChallenge: "Outdated ERP, poor reporting, limited integrations, and high replacement risk.",

    fullChallenge: [
      "The existing ERP handled basic transactions but lacked modern user experience.",
      "Management reports had to be exported manually.",
      "The system did not integrate well with CRM, WhatsApp, e-commerce, or analytics tools.",
      "Employees found the ERP difficult to use on mobile devices.",
      "The business needed modern capabilities without replacing the full system immediately."
    ],

    problems: [
      {
        title: "Outdated Interface",
        description: "The ERP was difficult for teams to use efficiently."
      },
      {
        title: "Poor Reporting",
        description: "Management relied on manual exports and Excel reports."
      },
      {
        title: "No Mobile Access",
        description: "Field sales and operations teams had limited access outside office systems."
      },
      {
        title: "Integration Gaps",
        description: "The ERP did not easily connect with modern tools."
      },
      {
        title: "High Replacement Risk",
        description: "Full ERP replacement would disrupt ongoing operations."
      }
    ],

    solution: "SlingVerse proposed a modern digital layer around the legacy ERP, including custom dashboards, API integrations, mobile access, workflow automation, and AI-assisted reporting.",

    shortSolution: "A modern software layer to extend and improve legacy ERP systems.",

    fullSolution: [
      "The existing ERP would continue handling core transaction data.",
      "A custom dashboard layer would extract and display important business metrics.",
      "A mobile-friendly interface would be created for sales and operations teams.",
      "API or database-level integrations would connect the ERP with other business tools.",
      "AI reporting could later summarize sales, inventory, and collection data."
    ],

    modules: [
      {
        title: "ERP Data Connector",
        description: "Connects the legacy ERP with a modern software layer.",
        features: [
          "Database integration",
          "API connector",
          "Scheduled data sync",
          "Data validation",
          "Error logs"
        ]
      },
      {
        title: "Management Dashboard",
        description: "Shows key business metrics in a clean interface.",
        features: [
          "Sales summary",
          "Inventory status",
          "Outstanding payments",
          "Order pipeline",
          "Product performance"
        ]
      },
      {
        title: "Mobile Access Layer",
        description: "Gives selected users mobile-friendly access to ERP-related workflows.",
        features: [
          "Sales order view",
          "Customer details",
          "Inventory check",
          "Payment status",
          "Task updates"
        ]
      },
      {
        title: "Workflow Automation",
        description: "Automates repetitive approval and reporting tasks.",
        features: [
          "Pending approval alerts",
          "Stock alerts",
          "Payment reminders",
          "Daily report emails",
          "Task notifications"
        ]
      }
    ],

    aiAutomationLayer: {
      title: "AI Reporting Layer",
      description: "AI can summarize ERP data and generate management-level insights from structured reports.",
      examples: [
        "Summarize today’s sales by region.",
        "List customers with overdue payments.",
        "Identify low-stock products.",
        "Show top-performing product categories.",
        "Generate a weekly management report."
      ]
    },

    results: [
      {
        metric: "ERP Usability",
        value: "Improved",
        description: "Teams get cleaner dashboards and simpler interfaces."
      },
      {
        metric: "Replacement Risk",
        value: "Reduced",
        description: "Modernisation can happen without replacing the ERP immediately."
      },
      {
        metric: "Reporting Speed",
        value: "Improved",
        description: "Dashboards reduce dependency on manual exports."
      },
      {
        metric: "Integration Readiness",
        value: "Enabled",
        description: "The business can connect legacy data with modern tools."
      }
    ],

    beforeAfter: {
      before: [
        "Old ERP interface",
        "Manual reports",
        "No mobile access",
        "Weak integrations",
        "High replacement risk"
      ],
      after: [
        "Modern dashboard",
        "Automated reports",
        "Mobile-friendly workflows",
        "API/data connectors",
        "Phased modernisation"
      ]
    },

    techStack: [
      "React / Next.js",
      "Node.js / Laravel",
      "PostgreSQL / MySQL",
      "ERP Database Connector",
      "REST APIs",
      "AI Reporting API",
      "Cloud Dashboard"
    ],

    roadmap: [
      {
        phase: "Phase 1",
        title: "Legacy System Audit",
        duration: "1-2 weeks",
        activities: [
          "Review ERP architecture",
          "Identify database/API access",
          "Map reporting needs",
          "Define integration feasibility"
        ]
      },
      {
        phase: "Phase 2",
        title: "Dashboard Layer",
        duration: "4-6 weeks",
        activities: [
          "Build data connector",
          "Create dashboard UI",
          "Set up reports",
          "Test data accuracy"
        ]
      },
      {
        phase: "Phase 3",
        title: "Automation & AI",
        duration: "4-6 weeks",
        activities: [
          "Add alerts",
          "Automate reports",
          "Introduce AI summaries",
          "Optimize workflows"
        ]
      }
    ],

    engagementModel: [
      "Legacy System Audit",
      "Modernisation Sprint",
      "Dedicated Integration Support"
    ],

    testimonial: null,

    disclaimer: "This is a representative legacy ERP modernisation blueprint. Actual feasibility depends on the existing ERP’s architecture and data access.",

    cta: {
      title: "Using an outdated ERP?",
      description: "SlingVerse helps businesses modernise legacy systems without disrupting core operations.",
      buttonText: "Discuss ERP Modernisation",
      buttonLink: "/contact",
      email: "contact@slingverse.in",
      phone: "+91 70443 99907"
    },

    seo: {
      metaTitle: "Legacy ERP Modernisation Services | SlingVerse",
      metaDescription: "Explore how SlingVerse helps distribution businesses modernise legacy ERP systems with dashboards, integrations, and AI reporting.",
      keywords: [
        "legacy ERP modernisation",
        "ERP integration",
        "custom dashboard development",
        "legacy software modernisation",
        "ERP automation"
      ]
    }
  },

  {
    id: 7,
    slug: "ai-document-processing-for-finance-operations",
    status: "solution-blueprint",
    title: "AI Document Processing for Finance Operations",
    // updatedAt: "2026-12-08T10:30:00.000Z",
    shortTitle: "AI Document Processing",
    subtitle: "How finance teams can automate invoice reading, document classification, data extraction, and approval workflows.",
    industry: "Finance Operations",
    category: "AI Automation",
    serviceTags: [
      "AI Document Processing",
      "OCR Automation",
      "Invoice Automation",
      "Approval Workflow",
      "Finance Automation"
    ],
    image: "/images/case-studies/finance_ai.png",
    iconName: "FileText",

    client: {
      type: "Representative Scenario",
      name: "Confidential Finance Team",
      company: "Operations-led Business",
      location: "India / Global",
      size: "Mid-sized company",
      departments: ["Finance", "Accounts", "Procurement", "Management"]
    },

    hero: {
      headline: "Automating Finance Document Workflows with AI",
      description: "SlingVerse designed an AI document processing solution for invoice extraction, document classification, validation, and approval automation.",
      ctaText: "Automate Finance Documents",
      ctaLink: "/contact"
    },

    summary: "A finance team was manually processing invoices, purchase documents, receipts, and approval notes. This created delays, data entry errors, and dependency on repetitive manual work. SlingVerse proposed an AI document processing system to extract data, classify documents, validate fields, and route them for approval.",

    challenge: "The finance team spent significant time reading documents, entering invoice data, validating amounts, and chasing approvals manually.",

    shortChallenge: "Manual invoice processing, document data entry, approval delays, and finance workflow inefficiency.",

    fullChallenge: [
      "Invoices and receipts were received through email, WhatsApp, and physical scans.",
      "Finance staff had to manually read and enter vendor, amount, date, tax, and line-item data.",
      "Approvals were tracked through email and messages.",
      "Document search was difficult because files were stored in scattered folders.",
      "The company wanted faster processing with better accuracy and audit trails."
    ],

    problems: [
      {
        title: "Manual Data Entry",
        description: "Finance users had to manually extract details from invoices and receipts."
      },
      {
        title: "Document Scattering",
        description: "Files were received and stored across multiple channels."
      },
      {
        title: "Approval Delays",
        description: "Approvals were managed manually through emails and messages."
      },
      {
        title: "Error Risk",
        description: "Manual typing increased the risk of wrong amounts, GST details, or vendor entries."
      },
      {
        title: "Poor Audit Trail",
        description: "It was difficult to track who reviewed and approved each document."
      }
    ],

    solution: "SlingVerse proposed an AI document processing workflow that uses OCR, document classification, field extraction, validation rules, approval routing, and searchable document storage.",

    shortSolution: "An AI-powered finance document automation system for invoices, receipts, and approvals.",

    fullSolution: [
      "Documents would be uploaded through email, dashboard, or manual upload.",
      "The AI/OCR layer would extract key fields such as vendor name, invoice number, date, amount, GST, and line items.",
      "Documents would be classified into invoices, purchase orders, receipts, agreements, or expense claims.",
      "Validation rules would flag missing fields, duplicate invoices, and mismatched amounts.",
      "Approved data could be exported to accounting software or ERP systems."
    ],

    modules: [
      {
        title: "Document Intake",
        description: "Collects finance documents from multiple sources.",
        features: [
          "Email upload",
          "Manual upload",
          "Bulk document upload",
          "File categorisation",
          "Document queue"
        ]
      },
      {
        title: "AI/OCR Extraction",
        description: "Reads and extracts key document fields.",
        features: [
          "Invoice number extraction",
          "Vendor detection",
          "Amount extraction",
          "GST/tax field extraction",
          "Line-item capture"
        ]
      },
      {
        title: "Validation Engine",
        description: "Checks extracted data against business rules.",
        features: [
          "Duplicate invoice detection",
          "Missing field alerts",
          "Amount mismatch alerts",
          "Vendor verification",
          "Approval flagging"
        ]
      },
      {
        title: "Approval Workflow",
        description: "Routes documents to the correct approver.",
        features: [
          "Department approval",
          "Amount-based approval",
          "Approval history",
          "Reject with reason",
          "Escalation reminders"
        ]
      },
      {
        title: "Document Repository",
        description: "Stores processed documents in a searchable system.",
        features: [
          "Search by vendor",
          "Search by invoice number",
          "Download documents",
          "Audit trail",
          "Export reports"
        ]
      }
    ],

    aiAutomationLayer: {
      title: "AI Finance Assistant",
      description: "AI can summarize pending documents, detect exceptions, and support finance reporting.",
      examples: [
        "List invoices pending approval.",
        "Find duplicate invoice numbers.",
        "Summarize vendor invoices this month.",
        "Show documents missing GST details.",
        "Generate payment approval summary."
      ]
    },

    results: [
      {
        metric: "Manual Data Entry",
        value: "Projected Reduction",
        description: "AI extraction can reduce repetitive invoice data entry."
      },
      {
        metric: "Approval Tracking",
        value: "Improved",
        description: "Digital workflows improve visibility over pending approvals."
      },
      {
        metric: "Error Detection",
        value: "Improved",
        description: "Validation rules can flag missing or mismatched data."
      },
      {
        metric: "Document Search",
        value: "Faster",
        description: "Processed documents become searchable by vendor, amount, date, or invoice number."
      }
    ],

    beforeAfter: {
      before: [
        "Manual invoice entry",
        "Scattered files",
        "Email-based approvals",
        "No duplicate check",
        "Poor document search"
      ],
      after: [
        "AI data extraction",
        "Central document queue",
        "Approval workflow",
        "Validation alerts",
        "Searchable repository"
      ]
    },

    techStack: [
      "Next.js",
      "Node.js",
      "OCR API",
      "OpenAI / Gemini",
      "PostgreSQL",
      "Cloud Storage",
      "Accounting Software Integration"
    ],

    roadmap: [
      {
        phase: "Phase 1",
        title: "Finance Workflow Mapping",
        duration: "1 week",
        activities: [
          "Review document types",
          "Define approval rules",
          "Identify validation checks",
          "Map export requirements"
        ]
      },
      {
        phase: "Phase 2",
        title: "Document Processing MVP",
        duration: "4-6 weeks",
        activities: [
          "Upload module",
          "OCR extraction",
          "Document classification",
          "Basic validation"
        ]
      },
      {
        phase: "Phase 3",
        title: "Approval & Integration",
        duration: "3-5 weeks",
        activities: [
          "Approval workflow",
          "Audit trail",
          "Reports",
          "Accounting export"
        ]
      }
    ],

    engagementModel: [
      "AI Automation Sprint",
      "Finance Workflow Automation",
      "Monthly Optimisation Retainer"
    ],

    testimonial: null,

    disclaimer: "This is a representative finance automation blueprint. Accuracy depends on document quality, formats, and validation rules.",

    cta: {
      title: "Want to automate invoice and document processing?",
      description: "SlingVerse builds AI-powered finance automation systems for invoices, approvals, and document workflows.",
      buttonText: "Discuss Document Automation",
      buttonLink: "/contact",
      email: "contact@slingverse.in",
      phone: "+91 70443 99907"
    },

    seo: {
      metaTitle: "AI Document Processing for Finance Teams | SlingVerse",
      metaDescription: "Explore SlingVerse’s AI document processing solution for invoice automation, OCR extraction, approvals, and finance workflows.",
      keywords: [
        "AI document processing",
        "invoice automation",
        "OCR invoice extraction",
        "finance automation",
        "AI document workflow"
      ]
    }
  },

  {
    id: 8,
    slug: "custom-learning-management-system-with-ai-avatar",
    status: "solution-blueprint",
    title: "Custom LMS with AI Avatar Training Assistant",
    // updatedAt: "2026-12-08T10:30:00.000Z",
    shortTitle: "AI LMS Platform",
    subtitle: "How training companies can create interactive learning platforms with AI avatars, video content, quizzes, and learner progress tracking.",
    industry: "Education & Corporate Training",
    category: "Web Application Development",
    serviceTags: [
      "LMS Development",
      "AI Avatar",
      "E-learning Platform",
      "Corporate Training",
      "Training Automation"
    ],
    image: "/images/case-studies/lms_avatar.png",
    iconName: "GraduationCap",

    client: {
      type: "Representative Scenario",
      name: "Confidential Training Provider",
      company: "Corporate Training Company",
      location: "India",
      size: "Training organisation",
      departments: ["Training", "Content", "HR", "Learners", "Admin"]
    },

    hero: {
      headline: "Building an AI-Enhanced Learning Management System",
      description: "SlingVerse designed an LMS blueprint with AI avatar onboarding, video-based learning, assessments, learner tracking, and admin dashboards.",
      ctaText: "Build an AI LMS",
      ctaLink: "/contact"
    },

    summary: "A corporate training provider wanted to deliver structured online training with engaging learner experiences. SlingVerse proposed a custom LMS with AI avatar welcome flow, training modules, video lessons, quizzes, certificates, learner progress tracking, and admin reporting.",

    challenge: "The training provider needed a digital platform that could make learning more engaging, track learner progress, and support scalable corporate training delivery.",

    shortChallenge: "Static training content, low learner engagement, manual progress tracking, and limited reporting.",

    fullChallenge: [
      "Training content was delivered through videos, PDFs, and manual sessions.",
      "Learner progress was difficult to track centrally.",
      "Admins needed visibility into completion rates, quiz results, and certificate eligibility.",
      "The provider wanted an AI avatar experience to make onboarding more engaging.",
      "The platform needed to support future modules, clients, and training categories."
    ],

    problems: [
      {
        title: "Low Engagement",
        description: "Learners often disengaged from static training material."
      },
      {
        title: "Manual Tracking",
        description: "Progress and completion were difficult to monitor manually."
      },
      {
        title: "No Central LMS",
        description: "Content, quizzes, and certificates were not managed from one platform."
      },
      {
        title: "Weak Reporting",
        description: "Admins lacked structured reports on learner performance."
      },
      {
        title: "Limited Personalisation",
        description: "Training journeys were the same for all learners."
      }
    ],

    solution: "SlingVerse proposed a custom LMS with AI avatar onboarding, course modules, video lessons, quizzes, certificates, learner dashboards, admin reporting, and future AI assistant capabilities.",

    shortSolution: "A custom LMS with AI avatar onboarding, video courses, quizzes, certificates, and learner analytics.",

    fullSolution: [
      "Learners would log in and be welcomed by an AI avatar assistant.",
      "Courses would be divided into structured modules with videos, reading content, and quizzes.",
      "Admins could upload content, assign courses, and track learner progress.",
      "Certificates would be generated after course completion and assessment success.",
      "The platform could later include multilingual training, AI Q&A, scenario simulations, and HRMS integration."
    ],

    modules: [
      {
        title: "Learner Portal",
        description: "Learner-facing platform for accessing courses and tracking progress.",
        features: [
          "Course dashboard",
          "Video lessons",
          "Reading material",
          "Quiz participation",
          "Certificate download"
        ]
      },
      {
        title: "AI Avatar Onboarding",
        description: "Interactive avatar experience to welcome and guide learners.",
        features: [
          "Welcome message",
          "Course introduction",
          "Navigation guidance",
          "Training instructions",
          "Scenario explanation"
        ]
      },
      {
        title: "Admin Dashboard",
        description: "Allows admins to manage courses, learners, and reports.",
        features: [
          "Course upload",
          "Learner management",
          "Progress reports",
          "Quiz reports",
          "Certificate rules"
        ]
      },
      {
        title: "Assessment Engine",
        description: "Supports quizzes, scores, attempts, and completion logic.",
        features: [
          "MCQ quizzes",
          "Pass/fail criteria",
          "Attempt tracking",
          "Score reports",
          "Certificate eligibility"
        ]
      }
    ],

    aiAutomationLayer: {
      title: "AI Learning Assistant",
      description: "AI can help answer learner questions, summarize lessons, and generate training insights.",
      examples: [
        "Explain this module in simple language.",
        "Summarize the key points of this lesson.",
        "Generate quiz questions for this topic.",
        "Show learners who have not completed training.",
        "Create a training completion report."
      ]
    },

    results: [
      {
        metric: "Learner Engagement",
        value: "Improved",
        description: "AI avatar onboarding can make training more interactive."
      },
      {
        metric: "Training Visibility",
        value: "Improved",
        description: "Admins can track progress and completion from one dashboard."
      },
      {
        metric: "Operational Efficiency",
        value: "Improved",
        description: "Digital delivery reduces manual coordination."
      },
      {
        metric: "Scalability",
        value: "Enabled",
        description: "The LMS can support multiple courses, clients, and learner groups."
      }
    ],

    beforeAfter: {
      before: [
        "Manual training delivery",
        "Static content",
        "No learner dashboard",
        "Manual certificates",
        "Weak reporting"
      ],
      after: [
        "Custom LMS",
        "AI avatar onboarding",
        "Learner tracking",
        "Automated certificates",
        "Admin reports"
      ]
    },

    techStack: [
      "Next.js",
      "Node.js / Laravel",
      "PostgreSQL",
      "Video Hosting",
      "AI Avatar API",
      "Authentication",
      "Cloud Deployment"
    ],

    roadmap: [
      {
        phase: "Phase 1",
        title: "Training Workflow Discovery",
        duration: "1 week",
        activities: [
          "Review training content",
          "Define learner journey",
          "Map assessment logic",
          "Define admin reports"
        ]
      },
      {
        phase: "Phase 2",
        title: "LMS MVP",
        duration: "5-7 weeks",
        activities: [
          "Learner portal",
          "Course modules",
          "Quiz engine",
          "Admin dashboard"
        ]
      },
      {
        phase: "Phase 3",
        title: "AI Avatar & Reporting",
        duration: "3-5 weeks",
        activities: [
          "AI avatar integration",
          "Certificate generation",
          "Progress reports",
          "Training analytics"
        ]
      }
    ],

    engagementModel: [
      "LMS MVP Build",
      "AI Avatar Prototype",
      "Training Platform Retainer"
    ],

    testimonial: null,

    disclaimer: "This is a representative LMS solution blueprint. Actual features depend on training content, compliance requirements, and learner volume.",

    cta: {
      title: "Want to build an AI-powered LMS?",
      description: "SlingVerse builds custom LMS platforms with AI avatars, training modules, quizzes, certificates, and learner analytics.",
      buttonText: "Discuss LMS Development",
      buttonLink: "/contact",
      email: "contact@slingverse.in",
      phone: "+91 70443 99907"
    },

    seo: {
      metaTitle: "Custom LMS with AI Avatar | SlingVerse",
      metaDescription: "Explore SlingVerse’s LMS development blueprint with AI avatar onboarding, video lessons, quizzes, certificates, and learner tracking.",
      keywords: [
        "custom LMS development",
        "AI avatar training",
        "corporate LMS platform",
        "e-learning software",
        "training management system"
      ]
    }
  },

  {
    id: 9,
    slug: "whatsapp-commerce-for-retail-distribution",
    status: "solution-blueprint",
    title: "WhatsApp Commerce Platform for Retail Distribution",
    // updatedAt: "2026-12-08T10:30:00.000Z",
    shortTitle: "WhatsApp Commerce",
    subtitle: "How distributors and retailers can enable ordering, catalog browsing, loyalty, and customer engagement through WhatsApp.",
    industry: "Retail & Distribution",
    category: "Business Automation",
    serviceTags: [
      "WhatsApp Commerce",
      "Retail Automation",
      "Order Management",
      "Loyalty Platform",
      "Customer Engagement"
    ],
    image: "/images/case-studies/whatsapp_commerce.png",
    iconName: "MessageCircle",

    client: {
      type: "Representative Scenario",
      name: "Confidential Retail Distributor",
      company: "Retail & Distribution Business",
      location: "India / International",
      size: "Multi-location distributor",
      departments: ["Sales", "Retailers", "Operations", "Customer Support", "Management"]
    },

    hero: {
      headline: "Enabling Retail Ordering and Customer Engagement through WhatsApp",
      description: "SlingVerse designed a WhatsApp commerce blueprint for product catalog, ordering, loyalty points, customer support, and retailer engagement.",
      ctaText: "Build WhatsApp Commerce",
      ctaLink: "/contact"
    },

    summary: "A retail distributor wanted to simplify ordering for dealers, retailers, and customers. Instead of forcing users to install another app, SlingVerse proposed a WhatsApp commerce system where users could browse products, place orders, check loyalty points, request support, and receive updates directly through WhatsApp.",

    challenge: "Retailers and customers preferred WhatsApp communication, but ordering, catalog sharing, and loyalty tracking were handled manually.",

    shortChallenge: "Manual WhatsApp orders, scattered customer communication, no digital catalog, and weak loyalty tracking.",

    fullChallenge: [
      "Retailers were placing orders through calls and WhatsApp messages.",
      "Sales teams had to manually confirm product availability and pricing.",
      "Catalogs were shared as PDFs or images, which became outdated quickly.",
      "Loyalty points were difficult to track transparently.",
      "Customer support and order updates were handled manually.",
      "The business wanted a conversational commerce solution that worked through WhatsApp."
    ],

    problems: [
      {
        title: "Manual Order Capture",
        description: "Orders were received through unstructured WhatsApp chats and calls."
      },
      {
        title: "Outdated Catalogs",
        description: "PDF and image-based catalogs were difficult to keep updated."
      },
      {
        title: "No Loyalty Visibility",
        description: "Customers and retailers could not easily check points or rewards."
      },
      {
        title: "Operational Delay",
        description: "Sales teams spent time confirming products, prices, and order details manually."
      },
      {
        title: "No Unified Customer History",
        description: "Customer conversations and order history were scattered."
      }
    ],

    solution: "SlingVerse proposed a WhatsApp commerce platform with product catalog, conversational ordering, loyalty points, order status, customer support, and admin dashboard.",

    shortSolution: "A WhatsApp-based ordering and engagement system for retailers, distributors, and customers.",

    fullSolution: [
      "Customers and retailers could interact with the business through WhatsApp.",
      "The system would show product categories, prices, offers, and availability.",
      "Users could place orders through guided WhatsApp flows.",
      "The loyalty engine would track points and rewards.",
      "Admins could manage products, orders, customers, and campaign messages.",
      "The system could later integrate with ERP, inventory, delivery tracking, and payment systems."
    ],

    modules: [
      {
        title: "WhatsApp Product Catalog",
        description: "Allows users to browse product categories and details through WhatsApp.",
        features: [
          "Category browsing",
          "Product details",
          "Offer display",
          "Stock indication",
          "Product search"
        ]
      },
      {
        title: "Order Management",
        description: "Converts WhatsApp conversations into structured orders.",
        features: [
          "Cart creation",
          "Order confirmation",
          "Order status",
          "Admin order dashboard",
          "Order history"
        ]
      },
      {
        title: "Loyalty Engine",
        description: "Tracks customer or retailer rewards and points.",
        features: [
          "Point balance",
          "Reward eligibility",
          "Transaction history",
          "Redemption workflow",
          "Campaign rewards"
        ]
      },
      {
        title: "Customer Support Flow",
        description: "Handles common queries and routes complex cases.",
        features: [
          "FAQ automation",
          "Support ticket creation",
          "Complaint tracking",
          "Human handover",
          "Conversation history"
        ]
      },
      {
        title: "Admin Dashboard",
        description: "Central control panel for products, customers, orders, and campaigns.",
        features: [
          "Product management",
          "Order tracking",
          "Customer database",
          "Broadcast campaigns",
          "Analytics reports"
        ]
      }
    ],

    aiAutomationLayer: {
      title: "AI Commerce Assistant",
      description: "AI can help recommend products, answer customer questions, and summarize order trends.",
      examples: [
        "Recommend products based on past orders.",
        "Show today’s pending WhatsApp orders.",
        "Summarize customer complaints this week.",
        "List retailers with low repeat orders.",
        "Create a promotional WhatsApp message."
      ]
    },

    results: [
      {
        metric: "Order Convenience",
        value: "Improved",
        description: "Retailers and customers can place orders through WhatsApp."
      },
      {
        metric: "Sales Team Efficiency",
        value: "Improved",
        description: "Structured order flows reduce manual coordination."
      },
      {
        metric: "Customer Engagement",
        value: "Improved",
        description: "WhatsApp makes communication faster and more familiar."
      },
      {
        metric: "Loyalty Transparency",
        value: "Enabled",
        description: "Customers can check points and rewards easily."
      }
    ],

    beforeAfter: {
      before: [
        "Manual WhatsApp orders",
        "PDF catalogs",
        "No loyalty visibility",
        "Scattered customer history",
        "Manual support"
      ],
      after: [
        "WhatsApp commerce flow",
        "Digital catalog",
        "Loyalty engine",
        "Order dashboard",
        "Automated support"
      ]
    },

    techStack: [
      "WhatsApp Business API",
      "Next.js",
      "Node.js / Laravel",
      "PostgreSQL",
      "Payment Gateway",
      "CRM Integration",
      "AI Assistant"
    ],

    roadmap: [
      {
        phase: "Phase 1",
        title: "Commerce Flow Discovery",
        duration: "1 week",
        activities: [
          "Map ordering process",
          "Define catalog structure",
          "Identify user roles",
          "Define loyalty logic"
        ]
      },
      {
        phase: "Phase 2",
        title: "WhatsApp Commerce MVP",
        duration: "4-6 weeks",
        activities: [
          "Catalog flow",
          "Order capture",
          "Admin dashboard",
          "Customer database"
        ]
      },
      {
        phase: "Phase 3",
        title: "Loyalty & Automation",
        duration: "3-5 weeks",
        activities: [
          "Loyalty points",
          "Support automation",
          "Campaign messaging",
          "Analytics"
        ]
      }
    ],

    engagementModel: [
      "WhatsApp Commerce Build",
      "Retail Automation Package",
      "Monthly Campaign & Support Retainer"
    ],

    testimonial: null,

    disclaimer: "This is a representative WhatsApp commerce blueprint. Actual features depend on WhatsApp API approval, catalog complexity, and integration requirements.",

    cta: {
      title: "Want to sell and support customers through WhatsApp?",
      description: "SlingVerse builds WhatsApp commerce, ordering, loyalty, and customer engagement platforms.",
      buttonText: "Discuss WhatsApp Commerce",
      buttonLink: "/contact",
      email: "contact@slingverse.in",
      phone: "+91 70443 99907"
    },

    seo: {
      metaTitle: "WhatsApp Commerce Platform Development | SlingVerse",
      metaDescription: "Explore SlingVerse’s WhatsApp commerce blueprint for retail ordering, digital catalogs, loyalty, and customer engagement.",
      keywords: [
        "WhatsApp commerce",
        "WhatsApp ordering system",
        "retail automation",
        "loyalty platform",
        "WhatsApp Business API development"
      ]
    }
  },

  {
    id: 10,
    slug: "custom-b2b-website-seo-geo-ai-search",
    status: "solution-blueprint",
    title: "B2B Website Redesign for SEO, GEO & AI Search Visibility",
    // updatedAt: "2026-12-08T10:30:00.000Z",
    shortTitle: "SEO & GEO Website",
    subtitle: "How B2B companies can redesign their website to improve search visibility, AI crawler readability, lead generation, and service positioning.",
    industry: "B2B Services",
    category: "Web & App Development",
    serviceTags: [
      "Website Redesign",
      "SEO",
      "GEO",
      "AI Search Optimisation",
      "Lead Generation"
    ],
    image: "/images/case-studies/seo_ai_web.png",
    iconName: "Search",

    client: {
      type: "Representative Scenario",
      name: "Confidential B2B Company",
      company: "B2B Service Provider",
      location: "India / Global",
      size: "Small to mid-sized business",
      departments: ["Marketing", "Sales", "Leadership", "Technology"]
    },

    hero: {
      headline: "Redesigning a B2B Website for Google, AI Search, and Lead Generation",
      description: "SlingVerse designed a modern B2B website blueprint focused on SEO, GEO, AI crawler readability, service clarity, and conversion-driven user journeys.",
      ctaText: "Improve Your Website Visibility",
      ctaLink: "/contact"
    },

    summary: "A B2B company had a website that looked decent but failed to communicate its services clearly, rank for relevant search queries, or generate qualified leads. SlingVerse proposed a website redesign focused on SEO, GEO, AI-search readability, structured service pages, case studies, and conversion-oriented CTAs.",

    challenge: "The website was not built as a sales asset. It had weak positioning, limited service depth, poor SEO structure, and no clear content architecture for AI search engines.",

    shortChallenge: "Poor SEO visibility, weak service positioning, low lead conversion, and limited AI-search readiness.",

    fullChallenge: [
      "The website had generic content and did not clearly explain business problems solved.",
      "Service pages were too thin to rank for important keywords.",
      "There were no detailed case studies or solution pages.",
      "The website did not have strong internal linking or structured content hierarchy.",
      "CTAs were not placed strategically across the buyer journey.",
      "The business wanted visibility across both traditional search and AI-powered answer engines."
    ],

    problems: [
      {
        title: "Weak Service Positioning",
        description: "The website did not clearly explain what the company solved for clients."
      },
      {
        title: "Thin SEO Content",
        description: "Service pages lacked depth, structure, and keyword targeting."
      },
      {
        title: "No Case Study Framework",
        description: "The company had no scalable format to publish proof-of-work or solution blueprints."
      },
      {
        title: "Poor Conversion Flow",
        description: "Visitors were not guided toward inquiry, consultation, or contact actions."
      },
      {
        title: "Low AI Search Readiness",
        description: "Content was not structured clearly enough for AI crawlers and answer engines."
      }
    ],

    solution: "SlingVerse proposed a complete website redesign with SEO-first information architecture, GEO-friendly content, detailed service pages, reusable case study templates, structured internal linking, and conversion-focused CTAs.",

    shortSolution: "A modern B2B website built for SEO, GEO, AI search visibility, and lead generation.",

    fullSolution: [
      "The website architecture would be redesigned around business services, industries, case studies, and problem-led content.",
      "Each service page would explain the problem, solution, modules, process, technology, benefits, and CTA.",
      "Case study and solution blueprint pages would improve credibility and support sales conversations.",
      "SEO metadata, structured headings, internal links, and crawl-friendly layouts would be implemented.",
      "The content would be written for B2B decision-makers while remaining readable for AI search and answer engines."
    ],

    modules: [
      {
        title: "Website Architecture",
        description: "Defines the structure of pages, navigation, and content hierarchy.",
        features: [
          "Service page structure",
          "Industry pages",
          "Case study pages",
          "Blog architecture",
          "Internal linking"
        ]
      },
      {
        title: "SEO Content Layer",
        description: "Improves organic visibility through structured and keyword-focused content.",
        features: [
          "Meta titles",
          "Meta descriptions",
          "Keyword mapping",
          "Heading hierarchy",
          "Content depth"
        ]
      },
      {
        title: "GEO & AI Search Optimisation",
        description: "Structures content for AI crawlers and generative search engines.",
        features: [
          "Clear answer blocks",
          "Problem-solution sections",
          "FAQ content",
          "Entity-rich copy",
          "Structured service descriptions"
        ]
      },
      {
        title: "Conversion System",
        description: "Improves lead generation from website visitors.",
        features: [
          "CTA sections",
          "Contact forms",
          "WhatsApp links",
          "Consultation prompts",
          "Lead magnets"
        ]
      },
      {
        title: "Case Study Framework",
        description: "Provides reusable templates for detailed solution pages.",
        features: [
          "Challenge section",
          "Solution section",
          "Modules",
          "Results",
          "Technology stack",
          "CTA"
        ]
      }
    ],

    aiAutomationLayer: {
      title: "AI Content & Search Readiness",
      description: "AI can support content expansion, FAQ creation, search intent mapping, and service page optimisation.",
      examples: [
        "Generate FAQs for this service page.",
        "Identify missing buyer questions.",
        "Create a service comparison section.",
        "Summarize this case study for AI search.",
        "Suggest internal links for this page."
      ]
    },

    results: [
      {
        metric: "Search Visibility",
        value: "Improved",
        description: "Better content architecture can improve organic discoverability."
      },
      {
        metric: "AI Search Readiness",
        value: "Improved",
        description: "Structured content can make the website easier for AI systems to interpret."
      },
      {
        metric: "Lead Generation",
        value: "Improved",
        description: "Clear CTAs and service positioning can improve inquiry flow."
      },
      {
        metric: "Sales Enablement",
        value: "Improved",
        description: "Detailed case studies and service pages support sales conversations."
      }
    ],

    beforeAfter: {
      before: [
        "Generic website content",
        "Thin service pages",
        "Weak SEO structure",
        "No case studies",
        "Poor CTA flow"
      ],
      after: [
        "SEO-first architecture",
        "Detailed service pages",
        "GEO-ready content",
        "Case study framework",
        "Conversion-focused CTAs"
      ]
    },

    techStack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "SEO Metadata",
      "Sitemap",
      "Schema Markup",
      "Analytics",
      "Search Console"
    ],

    roadmap: [
      {
        phase: "Phase 1",
        title: "Website & SEO Audit",
        duration: "1 week",
        activities: [
          "Review existing website",
          "Map service keywords",
          "Identify content gaps",
          "Define website architecture"
        ]
      },
      {
        phase: "Phase 2",
        title: "Content & Design",
        duration: "2-4 weeks",
        activities: [
          "Create page content",
          "Design website sections",
          "Build case study templates",
          "Plan CTA flow"
        ]
      },
      {
        phase: "Phase 3",
        title: "Development & Deployment",
        duration: "3-5 weeks",
        activities: [
          "Frontend development",
          "SEO implementation",
          "Analytics setup",
          "Testing",
          "Deployment"
        ]
      }
    ],

    engagementModel: [
      "Website Redesign Project",
      "SEO + GEO Content Retainer",
      "B2B Lead Generation Website Package"
    ],

    testimonial: null,

    disclaimer: "This is a representative B2B website redesign blueprint. SEO and lead results depend on competition, content quality, domain authority, and ongoing optimisation.",

    cta: {
      title: "Need a B2B website that actually generates leads?",
      description: "SlingVerse builds SEO, GEO, and AI-search friendly websites for B2B companies.",
      buttonText: "Discuss Website Redesign",
      buttonLink: "/contact",
      email: "contact@slingverse.in",
      phone: "+91 70443 99907"
    },

    seo: {
      metaTitle: "B2B Website Redesign for SEO, GEO & AI Search | SlingVerse",
      metaDescription: "Explore SlingVerse’s B2B website redesign blueprint for SEO, GEO, AI crawler readability, and lead generation.",
      keywords: [
        "B2B website redesign",
        "SEO website development",
        "GEO optimization",
        "AI search optimization",
        "lead generation website",
        "B2B web development"
      ]
    }
  },

  {
    id: 11,
    slug: "shopify-bracelet-customizer-fix-for-tibead",
    status: "real-case-study",
    title: "Shopify Bracelet Customizer Fix for Tibead",
    // updatedAt: "2026-12-08T10:30:00.000Z",
    shortTitle: "Tibead Customizer Fix",
    subtitle: "How SlingVerse fixed a 3-year-old Shopify custom bracelet issue that multiple development teams could not resolve.",
    industry: "E-commerce",
    category: "Shopify Development",
    serviceTags: [
      "Shopify Development",
      "Custom Code Fix",
      "E-commerce Customizer",
      "Add to Cart Fix",
      "Technical Debugging",
      "Legacy Issue Resolution"
    ],
    image: "/images/case-studies/tibead_customizer.png",
    iconName: "ShoppingCart",

    client: {
      type: "Client Project",
      name: "Tibead",
      company: "Custom Handmade Bracelet E-commerce Brand",
      location: "Germany / Global",
      size: "E-commerce business",
      departments: ["E-commerce", "Operations", "Customer Experience", "Management"]
    },

    hero: {
      headline: "Fixing a 3-Year-Old Shopify Bracelet Customizer Issue",
      description: "SlingVerse helped Tibead resolve a long-standing custom bracelet configurator issue that was blocking customers from adding personalized handmade bracelets to the cart.",
      ctaText: "Fix My E-commerce Issue",
      ctaLink: "/contact"
    },

    summary: "Tibead, a custom handmade bracelet e-commerce brand, was facing a critical issue with its bracelet customizer for almost three years. Customers could customize their bracelets, but the selected customization details were not passing correctly to the cart. The Add to Cart function failed, and the website entered an infinite loading loop. Several development teams and larger software companies had attempted to solve the issue, but the problem remained unresolved. SlingVerse investigated the complete customizer flow, identified the root technical blockage, made custom code-level changes, tested the flow, and deployed the working fix within approximately one week.",

    challenge: "The core e-commerce buying journey was broken because customers could not add their customized handmade bracelets to the cart after personalization.",

    shortChallenge: "A 3-year-old Shopify customizer issue was blocking Add to Cart and preventing customers from purchasing personalized bracelets.",

    fullChallenge: [
      "The bracelet customizer had been stuck for almost three years due to a technical issue.",
      "Multiple development teams and larger software development organizations had attempted to solve the issue but could not deliver a working fix.",
      "Customers were able to customize their bracelet, but the selected customization details were not being passed correctly to the cart.",
      "The Add to Cart function failed after customization.",
      "The website entered an infinite loading loop, stopping the customer from moving forward to checkout.",
      "The issue directly affected customer experience, order conversion, and the brand’s core personalized product journey."
    ],

    problems: [
      {
        title: "Broken Add to Cart Flow",
        description: "After customization, the bracelet details were not being added properly to the Shopify cart."
      },
      {
        title: "Customizer Data Not Passing",
        description: "The selected bracelet customization data was not moving correctly from the customizer to the cart."
      },
      {
        title: "Infinite Loading Loop",
        description: "The website kept loading endlessly when customers tried to proceed after customization."
      },
      {
        title: "Blocked Purchase Journey",
        description: "Customers could not buy the handmade bracelets they had personally customized."
      },
      {
        title: "Long-Unresolved Technical Issue",
        description: "The problem had remained unresolved for nearly three years despite involvement from multiple technical teams."
      },
      {
        title: "Revenue and Trust Impact",
        description: "Because the core buying flow was broken, the brand risked losing customers, orders, and trust."
      }
    ],

    solution: "SlingVerse performed a focused technical investigation of the Shopify customizer flow, identified the actual failure point, developed custom code-level changes, fixed the Add to Cart process, removed the infinite loading issue, and deployed the working solution.",

    shortSolution: "Custom Shopify code changes were implemented to restore the bracelet customizer, Add to Cart function, and purchase journey.",

    fullSolution: [
      "SlingVerse first studied the complete customer journey from bracelet customization to cart.",
      "The team reviewed how customized bracelet details were being captured, processed, and passed to Shopify.",
      "The technical failure point was identified inside the customizer-to-cart flow.",
      "Custom code changes were developed to ensure the selected bracelet details passed correctly to the cart.",
      "The Add to Cart function was restored after customization.",
      "The infinite loading loop was resolved.",
      "The complete customer flow was tested from customization to cart.",
      "The working solution was deployed within approximately one week."
    ],

    modules: [
      {
        title: "Customizer Flow Diagnosis",
        description: "Detailed review of how the bracelet customizer captured and processed customer selections.",
        features: [
          "Customer journey analysis",
          "Customizer logic review",
          "Data flow inspection",
          "Issue reproduction and testing"
        ]
      },
      {
        title: "Add to Cart Fix",
        description: "Custom code-level correction to restore the broken Shopify Add to Cart process.",
        features: [
          "Cart function debugging",
          "Custom data passing fix",
          "Shopify cart flow correction",
          "Variant and customization handling"
        ]
      },
      {
        title: "Infinite Loading Resolution",
        description: "Identification and removal of the technical issue causing the page to remain stuck in a loading loop.",
        features: [
          "Loading behavior debugging",
          "Script conflict review",
          "Error flow identification",
          "Frontend interaction testing"
        ]
      },
      {
        title: "Testing & Deployment",
        description: "End-to-end testing and deployment of the fixed customizer flow.",
        features: [
          "Customizer-to-cart testing",
          "User flow validation",
          "Deployment support",
          "Post-fix verification"
        ]
      }
    ],

    aiAutomationLayer: undefined,

    results: [
      {
        metric: "Issue Duration",
        value: "3 Years",
        description: "The customizer issue had remained unresolved for nearly three years before SlingVerse fixed it."
      },
      {
        metric: "Resolution Timeline",
        value: "Approx. 1 Week",
        description: "SlingVerse identified the root cause, developed the fix, tested it, and deployed the solution within approximately one week."
      },
      {
        metric: "Add to Cart",
        value: "Restored",
        description: "Customers could successfully add their customized bracelet to the cart after the fix."
      },
      {
        metric: "Loading Issue",
        value: "Resolved",
        description: "The infinite loading loop was removed, allowing customers to continue the purchase journey."
      },
      {
        metric: "Customer Journey",
        value: "Improved",
        description: "The complete customization-to-cart flow became functional and smoother for customers."
      },
      {
        metric: "Business Impact",
        value: "Critical Flow Recovered",
        description: "The brand’s core personalized bracelet buying journey was restored."
      }
    ],

    beforeAfter: {
      before: [
        "Bracelet customizer was stuck for almost three years",
        "Customized bracelet details were not passing to the cart",
        "Add to Cart function was failing",
        "Website entered an infinite loading loop",
        "Customers could not buy customized bracelets",
        "Multiple teams had failed to resolve the issue"
      ],
      after: [
        "Customizer flow was technically diagnosed",
        "Customized bracelet details passed correctly to cart",
        "Add to Cart function was restored",
        "Infinite loading issue was resolved",
        "Customers could proceed with purchase",
        "Working fix deployed within approximately one week"
      ]
    },

    techStack: [
      "Shopify",
      "Liquid",
      "JavaScript",
      "Custom Shopify Code",
      "Cart API",
      "Frontend Debugging",
      "Theme Customization"
    ],

    roadmap: [
      {
        phase: "Phase 1",
        title: "Technical Discovery & Issue Diagnosis",
        duration: "1 week",
        activities: [
          "Understand the existing Shopify customizer flow",
          "Reproduce the Add to Cart failure",
          "Inspect how customization data was being passed",
          "Identify the infinite loading trigger",
          "Locate the root technical blockage"
        ]
      },
      {
        phase: "Phase 2",
        title: "Custom Code Fix",
        duration: "Completed within the same sprint",
        activities: [
          "Develop custom code-level corrections",
          "Fix the customizer-to-cart data flow",
          "Restore Add to Cart functionality",
          "Remove infinite loading behavior"
        ]
      },
      {
        phase: "Phase 3",
        title: "Testing & Deployment",
        duration: "Completed within the same sprint",
        activities: [
          "Test the complete customization journey",
          "Verify cart data accuracy",
          "Validate customer purchase flow",
          "Deploy the working solution"
        ]
      }
    ],

    engagementModel: [
      "Technical Audit Sprint",
      "Shopify Custom Code Fix",
      "E-commerce Issue Resolution",
      "Post-Deployment Support"
    ],

    testimonial: null,

    disclaimer: "This case study is based on a completed technical fix for the Tibead bracelet customizer. Specific technical details have been summarized for business communication and confidentiality purposes. Timelines and outcomes may vary depending on project complexity, existing code quality, third-party dependencies, and platform limitations.",

    cta: {
      title: "Is your e-commerce website stuck because of a technical issue?",
      description: "SlingVerse helps e-commerce brands fix broken user journeys, customizer issues, Shopify problems, Add to Cart failures, checkout issues, and complex custom code challenges.",
      buttonText: "Discuss Your E-commerce Issue",
      buttonLink: "/contact",
      email: "contact@slingverse.in",
      phone: "+91 70443 99907"
    },

    seo: {
      metaTitle: "Shopify Bracelet Customizer Fix for Tibead | SlingVerse Case Study",
      metaDescription: "Explore how SlingVerse fixed a 3-year-old Shopify bracelet customizer issue for Tibead by resolving Add to Cart failure, infinite loading, and customizer data passing problems.",
      keywords: [
        "Shopify customizer fix",
        "Shopify Add to Cart issue",
        "bracelet customizer development",
        "Shopify custom code fix",
        "ecommerce customizer issue",
        "Shopify debugging",
        "custom Shopify development",
        "Tibead case study",
        "SlingVerse Shopify development",
        "ecommerce technical issue resolution"
      ]
    }
  }
];

export const caseStudiesPage = {
  hero: {
    badge: 'CASE STUDIES',
    title: 'Real-World Impact',
    desc: 'A ledger of enterprise problems solved through resilient, secure cloud architecture and custom-tailored AI intelligence layers.'
  },
  filters: [
    'All',
    'E-commerce',
    'Real Estate',
    'Warehouse & Logistics',
    'B2B Services',
    'Startup',
    'Distribution',
    'Manufacturing'
  ],
  list: caseStudies
};
