import {
  Search,
  Globe, 
  Settings, 
  ShoppingCart, 
  Award, 
  FileText, 
  Cpu, 
  MousePointer, 
  RefreshCw, 
  Zap, 
  Smartphone, 
  LifeBuoy, 
  ShieldCheck, 
  Home, 
  HeartPulse, 
  GraduationCap, 
  Coins, 
  Factory, 
  Scale, 
  HardHat, 
  Hotel, 
  Plane, 
  Laptop, 
  Briefcase,
  Brain,
  Workflow,
  MessageSquare,
  TrendingUp,
  Users,
  Grid,
  LineChart,
  HardDrive,
  Terminal,
  Layers,
  Cloud,
  Package,
  Link,
  Code,
  Server,
  Database,
  ShoppingBag,
  CheckCircle2,
  CreditCard,
  Gauge,
  LayoutGrid
} from 'lucide-react';
import { ServicePageConfig } from '../types/servicePage';

export const servicePaaFaqs: { q: string; a: string }[] = [];

export const servicesData: Record<string, ServicePageConfig> = {
  "web-development": {
    slug: "web-development",
    
    // Hero Section
    heroBadge: "Future-Ready Websites Built For Modern Businesses",
    heroTitlePre: "Future-Ready Websites",
    heroTitleAccent: "Built For Modern Businesses",
    heroDescription: "Transform your online presence with a professional website built by a leading website development company in Kolkata. We create high-performing business websites, e-commerce stores, WordPress websites, and custom web solutions that help brands attract customers, increase conversions, and grow faster.",
    checklistItems: [
      "Custom Website Development",
      "Mobile-Responsive Design",
      "SEO-Friendly Website Structure",
      "Fast Loading & Secure Websites",
      "Ecommerce & Shopify Development",
      "Ongoing Website Maintenance"
    ],
    heroFormSourcePage: "Web Development",
    heroConsultationCTA: "Get Free Consultation",
    
    // Why Choose Us Section
    whyChooseBadge: "Why Businesses Choose Us",
    whyChooseTitle: "Kolkata's Most Trusted Website Development Company",
    whyChooseDescription: "Your website is often the first interaction customers have with your brand. As an experienced web development company in Kolkata, we combine creative design, technical expertise, and conversion-focused strategies to build websites that deliver measurable business results.",
    whyChooseUsCards: [
      {
        icon: Zap,
        title: "Custom Website Solutions",
        desc: "Every business is unique. We build tailored websites designed around your goals, industry, and target audience."
      },
      {
        icon: Search,
        title: "SEO-Ready Development",
        desc: "Our websites are developed with search engine best practices, helping your business rank higher on Google."
      },
      {
        icon: Smartphone,
        title: "Mobile-First Experience",
        desc: "More than 70% of users browse on mobile devices. We ensure flawless performance across all screens."
      },
      {
        icon: Cpu,
        title: "Fast Loading Performance",
        desc: "Optimized code, lightweight assets, and modern development standards ensure exceptional speed."
      },
      {
        icon: ShieldCheck,
        title: "Secure & Scalable",
        desc: "From SSL integration to scalable architecture, we develop websites built for long-term growth."
      },
      {
        icon: LifeBuoy,
        title: "Dedicated Support",
        desc: "Our team provides ongoing maintenance, updates, and technical assistance whenever you need it."
      }
    ],
    
    // Services List Section
    servicesBadge: "Website Development Services",
    servicesTitle: "Website Development Solutions for Every Business",
    servicesDescription: "Whether you're a startup, local business, ecommerce brand, or enterprise organization, our website development services are designed to help you establish a strong digital presence.",
    servicesList: [
      {
        icon: Globe,
        title: "Website Development",
        desc: "Professional business websites built to showcase your services, generate inquiries, and strengthen your brand."
      },
      {
        icon: Settings,
        title: "WordPress Development",
        desc: "Custom WordPress websites with flexible content management and SEO-friendly architecture."
      },
      {
        icon: ShoppingCart,
        title: "Ecommerce Website Development",
        desc: "Sell online with powerful ecommerce websites built on Shopify, WooCommerce, and custom platforms."
      },
      {
        icon: Award,
        title: "Corporate Website Development",
        desc: "Enterprise-grade websites designed for credibility, performance, and scalability."
      },
      {
        icon: FileText,
        title: "Informative Website Development",
        desc: "Professional websites designed to showcase your business, services, and expertise while building trust and generating inquiries."
      },
      {
        icon: Cpu,
        title: "Functional Website Development",
        desc: "Feature-rich websites with custom functionality, integrations, booking systems, portals, and business automation tools."
      },
      {
        icon: MousePointer,
        title: "Landing Page Development",
        desc: "High-converting landing pages built specifically for Google Ads, Meta Ads, and lead generation campaigns."
      },
      {
        icon: RefreshCw,
        title: "Website Redesign Services",
        desc: "Modernize outdated websites with improved design, performance, user experience, and conversions."
      }
    ],
    
    // Process Section
    processBadge: "Technology Meets Strategy",
    processTitle: "Our Website Development Process",
    processDescription: "We follow a structured development process that ensures transparency, efficiency, and exceptional results.",
    processSteps: [
      {
        step: "01",
        title: "Discovery & Planning",
        desc: "We understand your business goals, competitors, audience, and website requirements."
      },
      {
        step: "02",
        title: "UI/UX Design",
        desc: "Our designers create engaging user experiences that align with your brand identity."
      },
      {
        step: "03",
        title: "Website Development",
        desc: "Our developers build fast, secure, and scalable websites using modern technologies."
      },
      {
        step: "04",
        title: "Testing & Quality Assurance",
        desc: "Every website undergoes rigorous testing across browsers, devices, and screen sizes."
      },
      {
        step: "05",
        title: "Launch & Deployment",
        desc: "We launch your website with complete optimization, security checks, and performance monitoring."
      },
      {
        step: "06",
        title: "Ongoing Support",
        desc: "Continuous maintenance, updates, security monitoring, and performance improvements."
      }
    ],
    
    // Capabilities Section
    stats: [
      { value: "250+", label: "Websites Delivered" },
      { value: "98%", label: "Client Satisfaction Rate" },
      { value: "5+", label: "Years Industry Experience" },
      { value: "24/7", label: "Technical Support" }
    ],
    capabilitiesBadge: "Our Capabilities",
    capabilitiesTitle: "Impact, Industries & Technology Stack",
    capabilitiesDescription: "We combine verified track records, specialized industry focus, and advanced technology stacks to design, develop, and scale premium web solutions for modern businesses.",
    capabilitiesIndustriesTitle: "Industries We Serve",
    capabilitiesIndustriesDescription: "We build customized websites tailored to the unique goals and standards of these industries.",
    industries: [
      { name: "Real Estate", icon: Home },
      { name: "Healthcare", icon: HeartPulse },
      { name: "Education", icon: GraduationCap },
      { name: "Ecommerce", icon: ShoppingCart },
      { name: "Finance", icon: Coins },
      { name: "Manufacturing", icon: Factory },
      { name: "Legal Services", icon: Scale },
      { name: "Construction", icon: HardHat },
      { name: "Hospitality", icon: Hotel },
      { name: "Travel", icon: Plane },
      { name: "Technology", icon: Laptop },
      { name: "Professional Services", icon: Briefcase }
    ],
    capabilitiesTechTitle: "Modern Technology Stack",
    capabilitiesTechDescription: "Our team utilizes modern frameworks, CMS platforms, and databases to create reliable, secure, and scalable websites.",
    techTags: [
      { name: "WordPress", logoUrl: "https://www.vectorlogo.zone/logos/wordpress/wordpress-icon.svg" },
      { name: "Shopify", logoUrl: "https://www.vectorlogo.zone/logos/shopify/shopify-icon.svg" },
      { name: "WooCommerce", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/woocommerce/woocommerce-original.svg" },
      { name: "React", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Next.js", logoUrl: "https://www.vectorlogo.zone/logos/nextjs/nextjs-icon.svg" },
      { name: "Laravel", logoUrl: "https://raw.githubusercontent.com/devicons/devicon/master/icons/laravel/laravel-original.svg" },
      { name: "Node.js", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "PHP", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
      { name: "MySQL", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "PostgreSQL", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
      { name: "AWS", logoUrl: "https://www.vectorlogo.zone/logos/amazon_aws/amazon_aws-icon.svg" },
      { name: "Google Cloud", logoUrl: "https://www.vectorlogo.zone/logos/google_cloud/google_cloud-icon.svg" },
      { name: "Figma", logoUrl: "https://www.vectorlogo.zone/logos/figma/figma-icon.svg" },
      { name: "GitHub", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
      { name: "Cloudflare", logoUrl: "https://www.vectorlogo.zone/logos/cloudflare/cloudflare-icon.svg" },
      { name: "Stripe", logoUrl: "https://www.vectorlogo.zone/logos/stripe/stripe-icon.svg" }
    ],
    capabilitiesCTA: "Hire Our Web Development Experts",
    
    // Bottom Conversion CTA Section
    bottomCtaBadge: "Ready To Grow Online?",
    bottomCtaTitle: "Let's Build A Website That Works For Your Business",
    bottomCtaDescription: "Partner with a results-driven website development company in Kolkata and create a website that attracts visitors, generates leads, and drives revenue. Whether you need a business website, ecommerce store, WordPress website, or custom web application, our team is ready to help.",
    bottomCtaPrimaryText: "Get Free Website Consultation",
    bottomCtaSecondaryText: "Request Proposal",
    
    // FAQ Section
    faqBadge: "FAQ SECTION",
    faqTitle: "Frequently Asked Questions",
    faqDescription: "Find quick answers regarding our website development costs, timelines, platforms, maintenance, and strategies.",
    faqItems: [
      {
        q: "How much does website development cost in Kolkata?",
        a: "Website development costs depend on project complexity, features, and platform requirements. Basic business websites typically start from affordable packages, while custom and ecommerce websites require advanced development."
      },
      {
        q: "How long does website development take?",
        a: "Most business websites take 2–6 weeks, while larger ecommerce and custom web development projects may require additional time."
      },
      {
        q: "Do you provide SEO with website development?",
        a: "Yes. Every website is developed with SEO-friendly architecture, optimized page structure, mobile responsiveness, and performance best practices."
      },
      {
        q: "Can you redesign my existing website?",
        a: "Absolutely. We can redesign outdated websites to improve design, user experience, speed, SEO performance, and conversion rates."
      },
      {
        q: "Which platforms do you work with?",
        a: "We specialize in WordPress, Shopify, WooCommerce, React, Next.js, Laravel, and custom web development solutions."
      },
      {
        q: "Do you provide website maintenance?",
        a: "Yes. We offer ongoing website maintenance, security monitoring, updates, backups, and technical support."
      },
      {
        q: "Can you develop ecommerce websites?",
        a: "Yes. We provide ecommerce website development services using Shopify, WooCommerce, and custom ecommerce solutions."
      },
      {
        q: "Why choose our website development company in Kolkata?",
        a: "We focus on business outcomes, combining design, development, SEO readiness, performance optimization, and conversion-focused strategies to help clients achieve measurable growth."
      }
    ],
    
    // Final Banner
    finalBannerTitle: "Ready to Transform Your Online Presence?",
    finalBannerDescription: "Get a professionally designed, SEO-friendly, and conversion-focused website developed by experts.",
    finalBannerCTA: "Book Your Free Strategy Call Today"
  },

  "ai-automation": {
    slug: "ai-automation",
    
    // Hero Section
    heroBadge: "Strategic AI Automation & Workflow Engineering",
    heroTitlePre: "Automate Operations",
    heroTitleAccent: "With Custom B2B AI Systems",
    heroDescription: "Eliminate operational inefficiencies, manual bottlenecks, and disconnected systems. We build bespoke B2B AI automation software, intelligent agent pipelines, and LLM integrations that streamline workflows, reduce administrative overhead, and scale your business operations.",
    checklistItems: [
      "Workflow & Process Automation",
      "Bespoke AI Agent Systems",
      "LLM & API Integrations",
      "Automated Data Ingestion",
      "Cognitive Document Processing",
      "24/7 Automated Support Agents"
    ],
    heroFormSourcePage: "AI Automation",
    heroConsultationCTA: "Schedule AI Audit",
    
    // Why Choose Us Section
    whyChooseBadge: "Why B2B Leaders Partner With SlingVerse",
    whyChooseTitle: "A Technology Partner Dedicated to Your Business ROI",
    whyChooseDescription: "We don't build hype-driven wrappers. We engineer high-performance, compliant, and secure custom business automation software frameworks that deliver measurable operational upgrades.",
    whyChooseUsCards: [
      {
        icon: Brain,
        title: "Outcome-Driven AI Solutions",
        desc: "We build AI automations focused on clear business metrics—saving hours of labor, accelerating response times, and reducing operational error rates."
      },
      {
        icon: ShieldCheck,
        title: "Data Security & Compliance",
        desc: "Your proprietary data is kept secure. We design private, closed-loop AI systems that prevent telemetry data leaks and protect corporate IP."
      },
      {
        icon: Workflow,
        title: "Frictionless Systems Integration",
        desc: "Our automation layers connect directly into your existing CRMs, ERPs, emails, and database backbones without disrupting daily operations."
      },
      {
        icon: Cpu,
        title: "Enterprise Grade Performance",
        desc: "Utilizing custom embeddings, semantic caching, and strict API logic, we ensure fast response times and high factual accuracy."
      },
      {
        icon: Settings,
        title: "Fully Managed Maintenance",
        desc: "AI models and APIs update constantly. We provide ongoing engineering monitoring, model fine-tuning, and logic updates."
      },
      {
        icon: LifeBuoy,
        title: "Strategic Consulting Group",
        desc: "We help you identify exactly where AI automation yields the highest ROI, avoiding wasteful spending on hype-driven projects."
      }
    ],
    
    // Services List Section
    servicesBadge: "Our Core AI Capabilities",
    servicesTitle: "AI Automation Solutions Designed for Business Transformation",
    servicesDescription: "From cognitive model training to simple database integrations, we deliver custom automation blocks that integrate directly into your operations.",
    servicesList: [
      {
        icon: Workflow,
        title: "Business Process Automation",
        desc: "Automate repetitive manual operations, data sync pipelines, and operational handoffs across your enterprise departments."
      },
      {
        icon: Brain,
        title: "Custom LLM Integrations",
        desc: "Deploy tailored LLMs (GPT-4, Claude, Llama) fine-tuned on your internal knowledge base to answer client queries or draft complex documents."
      },
      {
        icon: FileText,
        title: "Cognitive Document Ingestion",
        desc: "Automatically extract, classify, and input data from PDFs, invoices, emails, and physical records directly into your ERP/CRM systems."
      },
      {
        icon: MessageSquare,
        title: "Intelligent Customer Agents",
        desc: "Build context-aware conversational bots that resolve support tickets, schedule customer calls, and route complex cases to your staff."
      }
    ],
    
    // Process Section
    processBadge: "Process & Execution",
    processTitle: "Our Step-by-Step AI Implementation Process",
    processDescription: "We follow a structured engineering workflow to design, integrate, test, and maintain your custom AI automation systems.",
    processSteps: [
      {
        step: "01",
        title: "Operations Audit & ROI Assessment",
        desc: "We analyze your business processes, isolate manual bottlenecks, and detail exactly where automation delivers maximum ROI."
      },
      {
        step: "02",
        title: "System Design & Architecture",
        desc: "Our senior architects design the schema, select the optimal model stack, and map data flows to keep operations secure."
      },
      {
        step: "03",
        title: "Custom Engineering & Integration",
        desc: "We develop the API layers, integrate with your CRM/databases, and write the semantic scripts to handle prompt logic."
      },
      {
        step: "04",
        title: "Rigorous Evaluation & Testing",
        desc: "We test the automation workflows against real-world edge cases to ensure reliability and avoid system hallucinations."
      },
      {
        step: "05",
        title: "Production Launch & Monitoring",
        desc: "We deploy the automation pipelines globally and activate live telemetry logs to track system speed and performance."
      },
      {
        step: "06",
        title: "Model Fine-Tuning & Updates",
        desc: "Continuous software monitoring, security patching, and logic updates to adapt to newer model APIs over time."
      }
    ],
    
    // Capabilities Section
    stats: [
      { value: "60%+", label: "Process Time Saved" },
      { value: "0%", label: "Manual Data Entry Errors" },
      { value: "24/7", label: "Automated Execution" },
      { value: "3x+", label: "Operational Speed Boost" }
    ],
    capabilitiesBadge: "Our Capabilities",
    capabilitiesTitle: "AI Capabilities, B2B Industries & Technology Stack",
    capabilitiesDescription: "We engineer custom AI automation workflows, private LLM pipelines, and cognitive database integrations for high-growth enterprises.",
    capabilitiesIndustriesTitle: "Industries We Serve",
    capabilitiesIndustriesDescription: "We deploy custom machine learning algorithms and secure data pipelines across key B2B sectors.",
    industries: [
      { name: "Real Estate", icon: Home },
      { name: "Healthcare", icon: HeartPulse },
      { name: "E-commerce", icon: ShoppingCart },
      { name: "Finance & Banking", icon: Coins },
      { name: "Logistics & Supply Chain", icon: Plane },
      { name: "Manufacturing", icon: Factory },
      { name: "Legal Services", icon: Scale },
      { name: "EdTech", icon: GraduationCap }
    ],
    capabilitiesTechTitle: "AI Automation Stack",
    capabilitiesTechDescription: "We engineer secure, production-grade systems using state-of-the-art LLMs, frameworks, and vector databases.",
    techTags: [
      { name: "OpenAI GPT-4", icon: Brain },
      { name: "Anthropic Claude", icon: Cpu },
      { name: "LangChain", icon: Link },
      { name: "LlamaIndex", icon: Database },
      { name: "Python", icon: Code },
      { name: "Node.js", icon: Server },
      { name: "Pinecone DB", icon: Database },
      { name: "pgvector", icon: Layers },
      { name: "FastAPI", icon: Zap },
      { name: "Docker", icon: Package },
      { name: "AWS Cloud", icon: Cloud },
      { name: "Make / Zapier", icon: Workflow }
    ],
    capabilitiesCTA: "Hire Our AI Automation Experts",
    
    // Bottom Conversion CTA Section
    bottomCtaBadge: "Start Automating Operations",
    bottomCtaTitle: "Let's Design A Secure AI Pipeline For Your Enterprise",
    bottomCtaDescription: "Eliminate administrative drag, speed up operations, and maximize B2B lead conversion. Discuss custom workflows, data ingestion engines, and secure LLM platforms with our senior engineering group.",
    bottomCtaPrimaryText: "Request Free AI Audit",
    bottomCtaSecondaryText: "Get System Consultation",
    
    // FAQ Section
    faqBadge: "FAQ SECTION",
    faqTitle: "Frequently Asked Questions",
    faqDescription: "Get answers to common concerns about custom B2B AI software systems, compliance, APIs, and ROI.",
    faqItems: [
      {
        q: "What is AI automation?",
        a: "AI automation uses artificial intelligence to perform repetitive business tasks with limited human intervention. Unlike fixed-rule automation, AI systems can interpret unstructured data, adapt to changing inputs, and improve workflow accuracy through evaluation and feedback."
      },
      {
        q: "Is my corporate data secure when integrating custom LLMs?",
        a: "Yes. We prioritize strict security protocols. By using closed-loop enterprise API accounts, hosting open-source models on private AWS instances, and utilizing local vector databases, we ensure your business data is never used to train public models or exposed to external networks."
      },
      {
        q: "How long does it take to deploy a custom workflow automation?",
        a: "A standard workflow automation or LLM integration typically takes 4 to 8 weeks, depending on the number of systems (CRMs, databases, email client) that need to be connected and the complexity of the data logic."
      },
      {
        q: "Can AI automation work with my legacy database or CRM?",
        a: "Absolutely. We develop custom API integration bridges and middleware that allow modern AI workflows to securely read and write data to older, legacy database systems, ERPs, or custom CRM portals."
      },
      {
        q: "What is the typical ROI on business automation projects?",
        a: "Most clients achieve full ROI within 3 to 6 months of launch. This is driven by cutting manual processing times by over 60%, reducing data entry error rates to zero, and increasing customer lead response times from hours to seconds."
      },
      {
        q: "Which business processes should we automate first?",
        a: "Start with frequent, rules-based tasks that consume staff time or cause avoidable errors, such as lead routing, document classification, invoice checks, support triage, reporting, and CRM updates. We prioritize candidates by volume, risk, implementation effort, and measurable savings."
      },
      {
        q: "What is the difference between AI automation and RPA?",
        a: "RPA follows fixed rules to repeat predictable interface actions, while AI automation can interpret unstructured text, documents, images, and conversations before deciding what happens next. Many enterprise workflows use both: RPA for deterministic steps and AI for judgment-heavy work."
      },
      {
        q: "How do you measure whether an AI automation is successful?",
        a: "Before development, we define baseline metrics such as processing time, error rate, cost per transaction, response time, escalation rate, and employee hours saved. Production dashboards then track those measures so stakeholders can verify business impact."
      }
    ],
    
    // Final Banner
    finalBannerTitle: "Ready to Transform Your B2B Operations?",
    finalBannerDescription: "Design custom workflow automations and context-aware AI agents backed by expert developers.",
    finalBannerCTA: "Book Your Free System Consultation Today"
  },

  "mobile-app-development": {
    slug: "mobile-app-development",
    
    // Hero Section
    heroBadge: "Custom Web & Mobile Product Engineering",
    heroTitlePre: "High-Performance",
    heroTitleAccent: "Web & Mobile Applications",
    heroDescription: "Deliver premium digital experiences. We build lightning-fast web applications, responsive customer portals, and cross-platform iOS & Android mobile apps designed to increase user engagement and convert visitors into B2B leads.",
    checklistItems: [
      "Next.js Web Applications",
      "iOS & Android Mobile Apps",
      "Responsive Mobile-First UI/UX",
      "Custom B2B Client Portals",
      "API & Database Integrations",
      "Fast Page Load Optimizations"
    ],
    heroFormSourcePage: "Mobile App Development",
    heroConsultationCTA: "Consult Our Engineers",
    
    // Why Choose Us Section
    whyChooseBadge: "Why B2B Leaders Choose SlingVerse",
    whyChooseTitle: "A Premium Web & Mobile App Development Partner",
    whyChooseDescription: "We merge clean UI/UX designs with robust front-end and back-end logic, ensuring your business ranks and converts.",
    whyChooseUsCards: [
      {
        icon: Zap,
        title: "Custom Web & App Architectures",
        desc: "Every product is built from scratch. We build optimized web systems and native apps aligned with your B2B goals and audience profile."
      },
      {
        icon: Search,
        title: "SEO-Optimized Codebases",
        desc: "Our web platforms are coded with schema logic, meta tags, and structured headers, helping you rank on Google and AI search engines."
      },
      {
        icon: Smartphone,
        title: "Cross-Platform Competency",
        desc: "We utilize React Native and Flutter to deliver premium Android and iOS applications using a single, cost-effective codebase."
      },
      {
        icon: Cpu,
        title: "Optimized Performance & Speed",
        desc: "Lightweight script bundles, browser caching, and dynamic asset compression ensure your web app loads in under 2 seconds."
      },
      {
        icon: ShieldCheck,
        title: "Secure & Compliant Logic",
        desc: "We secure our endpoints with SSL, OAuth login integrations, and end-to-end encryption frameworks to prevent breach vectors."
      },
      {
        icon: LifeBuoy,
        title: "Ongoing Launch Support",
        desc: "We manage the entire submission pipeline for the Apple App Store, Google Play Store, and deploy web servers using Vercel/AWS."
      }
    ],
    
    // Services List Section
    servicesBadge: "Our Engineering Capabilities",
    servicesTitle: "Responsive Web & Mobile Solutions Tailored for Scale",
    servicesDescription: "We support modern Javascript frameworks and mobile platforms, matching your project parameters.",
    servicesList: [
      {
        icon: Globe,
        title: "Bespoke Web Applications",
        desc: "Interactive web systems designed for user actions, customer self-service portals, and custom SaaS platforms."
      },
      {
        icon: Smartphone,
        title: "iOS & Android Development",
        desc: "Native-feeling mobile apps built with React Native or Flutter, matching app store guidelines and device features."
      },
      {
        icon: ShoppingCart,
        title: "Custom B2B E-commerce",
        desc: "Scale order volumes with custom-tailored checkout flows, inventory synchronization, and CRM database connections."
      },
      {
        icon: RefreshCw,
        title: "Legacy App Re-Engineering",
        desc: "Modernize sluggish corporate sites or outdated portals with fast code, fluid animations, and mobile layout conversions."
      }
    ],
    
    // Process Section
    processBadge: "Process & Execution",
    processTitle: "Our Web & App Development Process",
    processDescription: "From UI/UX mockups to launch approval, we ensure clean code and structured deliveries.",
    processSteps: [
      {
        step: "01",
        title: "UI/UX Strategy & Mockups",
        desc: "We design wireframes and high-fidelity mockups mapping exactly how users will interact with the application."
      },
      {
        step: "02",
        title: "Database & Endpoint Mapping",
        desc: "Our architects map the backend database schema and design APIs to ensure fast data response speeds."
      },
      {
        step: "03",
        title: "Front-End & Mobile Coding",
        desc: "We write clean, semantic code to build responsive layouts and compile iOS/Android app bundles."
      },
      {
        step: "04",
        title: "QA Stress Testing",
        desc: "Rigorous testing across multiple screen sizes, mobile devices, operating systems, and web browsers."
      },
      {
        step: "05",
        title: "App Store & Web Deployment",
        desc: "We handle Apple/Google submission reviews and host your web application on fast global servers."
      },
      {
        step: "06",
        title: "Continuous Maintenance SLAs",
        desc: "Dedicated support for operating system updates, browser version adaptations, and database scaling."
      }
    ],
    
    // Capabilities Section
    stats: [
      { value: "< 2s", label: "Page Load Speeds" },
      { value: "100%", label: "App Store Approval Rate" },
      { value: "70%+", label: "Mobile Traffic Engagement" },
      { value: "24/7", label: "Production Telemetry Monitoring" }
    ],
    capabilitiesBadge: "Our Capabilities",
    capabilitiesTitle: "Product Capabilities, Target Industries & Tech Stack",
    capabilitiesDescription: "We build lightning-fast web applications, responsive customer portals, and cross-platform iOS & Android mobile apps engineered for scale.",
    capabilitiesIndustriesTitle: "Industries We Serve",
    capabilitiesIndustriesDescription: "We deploy tailored user flows and robust mobile/web databases across key commerce & utility sectors.",
    industries: [
      { name: "Real Estate & Listings", icon: Home },
      { name: "Healthcare & Telehealth", icon: HeartPulse },
      { name: "E-commerce & Retail", icon: ShoppingCart },
      { name: "Logistics & Delivery", icon: Plane },
      { name: "EdTech & Learning", icon: GraduationCap },
      { name: "Fintech Applications", icon: Coins },
      { name: "Travel & Hospitality", icon: Globe },
      { name: "Professional Services", icon: Briefcase },
      { name: "SaaS & Technology", icon: Cpu }
    ],
    capabilitiesTechTitle: "Web & Mobile App Stack",
    capabilitiesTechDescription: "We code premium interfaces using modern web frameworks, cross-platform engines, and cloud setups.",
    techTags: [
      { name: "Next.js", icon: Globe },
      { name: "React", icon: Cpu },
      { name: "React Native", icon: Smartphone },
      { name: "Flutter", icon: Layers },
      { name: "Tailwind CSS", icon: Code },
      { name: "TypeScript", icon: Code },
      { name: "Node.js", icon: Server },
      { name: "GraphQL", icon: Database },
      { name: "Redux", icon: Layers },
      { name: "Vercel", icon: Cloud },
      { name: "AWS Cloud", icon: Cloud },
      { name: "Figma UX", icon: MousePointer }
    ],
    capabilitiesCTA: "Hire Our Web & Mobile App Experts",
    
    // Bottom Conversion CTA Section
    bottomCtaBadge: "Build Your Web or Mobile App",
    bottomCtaTitle: "Let's Launch A High-Performing Digital Product",
    bottomCtaDescription: "Establish a responsive viewport layout, connect secure APIs, and improve your lead generation. Contact our software architects today to map out your web or mobile app development structure.",
    bottomCtaPrimaryText: "Request Product Call",
    bottomCtaSecondaryText: "Get Development Estimate",
    
    // FAQ Section
    faqBadge: "FAQ SECTION",
    faqTitle: "Frequently Asked Questions",
    faqDescription: "Find transparent answers regarding cross-platform frameworks, store approvals, speeds, and responsive layouts.",
    faqItems: [
      {
        q: "What is the difference between custom web applications and basic websites?",
        a: "A basic website primarily displays static text and images to showcase services. A custom web application, built with frameworks like Next.js and React, features interactive logic, user logins, secure data manipulation, custom checkout systems, and direct integration with database backends or internal CRMs."
      },
      {
        q: "Why should my business choose cross-platform mobile app development?",
        a: "Cross-platform development platforms like React Native or Flutter allow engineers to build iOS and Android apps using a single codebase. This reduces design and programming costs by up to 40%, accelerates launch timelines, and guarantees feature parity across both platforms."
      },
      {
        q: "How do you ensure my website or mobile app loads quickly?",
        a: "We implement modern optimization best practices: image compression, server-side rendering (SSR), tree-shaking unused code, CDN distribution, and database query indexing. This ensures your portal loads in under 2 seconds, which reduces user bounce rates."
      },
      {
        q: "Will you assist in publishing mobile apps to the App Store and Google Play?",
        a: "Yes. SlingVerse manages the entire submission process, including configuring developer consoles, linking privacy policies, compiling production bundles, and adapting logic to meet Apple and Google store guidelines."
      },
      {
        q: "Do you offer post-launch maintenance packages?",
        a: "Yes. We offer dedicated SLA support programs covering continuous framework updates, security checks, database optimization, and secondary feature updates as your business scales."
      },
      {
        q: "How long does it take to build a mobile app?",
        a: "A focused mobile app commonly takes 8 to 16 weeks from discovery through store submission. Products with complex integrations, offline workflows, regulated data, or separate native applications may require a longer phased delivery plan."
      },
      {
        q: "Should we build a native app or use React Native or Flutter?",
        a: "Native development is useful for products that depend heavily on platform-specific hardware or advanced background processing. React Native and Flutter are often more cost-effective for business apps that need consistent iOS and Android features from one maintained codebase."
      },
      {
        q: "Can the app integrate with our CRM, ERP, or payment system?",
        a: "Yes. We build secure APIs and integration layers for CRMs, ERPs, payment gateways, identity providers, analytics platforms, notification services, and existing business databases."
      },
      {
        q: "How do you protect customer data in a mobile app?",
        a: "We use encrypted network communication, secure authentication, least-privilege permissions, protected token storage, server-side authorization, audit logging, and platform security reviews before release."
      }
    ],
    
    // Final Banner
    finalBannerTitle: "Ready to Build Your Responsive App?",
    finalBannerDescription: "Partner with Next.js, React Native, and Flutter engineers to deliver premium mobile and web platforms.",
    finalBannerCTA: "Book Your Free Strategy Call Today"
  },

  "crm-erp-development": {
    slug: "crm-erp-development",
    
    // Hero Section
    heroBadge: "Custom B2B CRM & ERP Product Engineering",
    heroTitlePre: "Centralize Operations",
    heroTitleAccent: "With Custom CRM & ERP Systems",
    heroDescription: "Unify disconnected databases, manual spreadsheets, and siloed software portals. We design custom CRM dashboards, centralized ERP platforms, and business intelligence panels that connect your workflows, save subscription overhead, and improve operational execution.",
    checklistItems: [
      "Custom B2B CRM Development",
      "Tailored Enterprise ERP Systems",
      "Centralized Business Intelligence",
      "Legacy Integration Bridges",
      "Interactive Reporting Widgets",
      "Automated Inventory Telemetry"
    ],
    heroFormSourcePage: "CRM & ERP Development",
    heroConsultationCTA: "Consult System Architects",
    
    // Why Choose Us Section
    whyChooseBadge: "Why B2B Leaders Choose SlingVerse",
    whyChooseTitle: "Enterprise Systems Engineered to Drive Productive Output",
    whyChooseDescription: "We build secure, compliant, and indexed software systems that eliminate user seats overhead and help decision-makers analyze metrics.",
    whyChooseUsCards: [
      {
        icon: Grid,
        title: "Built Around Your Operations",
        desc: "We design custom CRMs and ERP systems that fit your team's exact workflow patterns, avoiding complex layouts or useless features."
      },
      {
        icon: ShieldCheck,
        title: "Robust Data Privacy & Control",
        desc: "Keep client records secure. We build private systems hosted on your infrastructure, complying with international data safety policies."
      },
      {
        icon: Database,
        title: "Legacy System Synchronization",
        desc: "Connect your current accounting software, inventory databases, and email client nodes into one centralized dashboard."
      },
      {
        icon: LineChart,
        title: "Interactive Analytics & Widgets",
        desc: "Generate executive reporting charts and automated analytics tables, giving operations leaders real-time visibility."
      },
      {
        icon: Users,
        title: "No User Seat Licensing Fees",
        desc: "Pay once for custom engineering and add unlimited team profiles without incurring recurring monthly user license fees."
      },
      {
        icon: LifeBuoy,
        title: "Comprehensive Post-Launch SLA",
        desc: "We provide maintenance, database normalization checks, security upgrades, and functional optimization updates."
      }
    ],
    
    // Services List Section
    servicesBadge: "Systems We Engineer",
    servicesTitle: "Unified CRM & ERP Architectures Optimized for Operations",
    servicesDescription: "From sales pipeline databases to custom telemetry dashboards, we map software to your growth structure.",
    servicesList: [
      {
        icon: Users,
        title: "Bespoke B2B CRM Systems",
        desc: "Lead trackers, customer history profiles, billing portals, and automated notification setups optimized for sales conversion."
      },
      {
        icon: Settings,
        title: "Enterprise ERP Software",
        desc: "Centralized systems to manage inventory queues, logistics logs, employee records, and manufacturing steps."
      },
      {
        icon: LineChart,
        title: "Executive Business Dashboards",
        desc: "Real-time analytics boards with interactive metrics, charts, and automated spreadsheet exporters for decision-makers."
      },
      {
        icon: Layers,
        title: "System Synchronization Middleware",
        desc: "Custom middleware scripts connecting disconnected legacy database nodes and accounting tools securely."
      }
    ],
    
    // Process Section
    processBadge: "Process & Execution",
    processTitle: "Our Custom ERP Development Process",
    processDescription: "We translate operational workflows into secure databases using a modular, tested lifecycle.",
    processSteps: [
      {
        step: "01",
        title: "Operational Flow Mapping",
        desc: "We map your current department actions, spreadsheet templates, and database sync frequencies."
      },
      {
        step: "02",
        title: "Data Schema & Design",
        desc: "Our architects model secure SQL schemas, link user role access variables, and design UI layouts."
      },
      {
        step: "03",
        title: "Custom CRM & ERP Coding",
        desc: "We code the frontend portal dashboards, configure backend servers, and sync legacy data nodes."
      },
      {
        step: "04",
        title: "Security & QA stress Testing",
        desc: "stress testing query execution, checking authorization levels, and scanning API integrations."
      },
      {
        step: "05",
        title: "CI/CD Cloud Deployment",
        desc: "Secure deployment on private cloud clusters with active logging and database backup routines."
      },
      {
        step: "06",
        title: "Maintenance & Logic Updates",
        desc: "Continuous SLA support for schema migrations, metric adaptations, and server speed upgrades."
      }
    ],
    
    // Capabilities Section
    stats: [
      { value: "0", label: "Recurring License Fees" },
      { value: "100%", label: "System Centralization" },
      { value: "3x+", label: "Faster Operations Reporting" },
      { value: "Unlimited", label: "User Seat Profiles Allowed" }
    ],
    capabilitiesBadge: "Our Capabilities",
    capabilitiesTitle: "ERP Capabilities, Core Industries & System Integrations",
    capabilitiesDescription: "We build unified custom CRM dashboards, scalable enterprise ERP platforms, and cloud middleware synchronization tools.",
    capabilitiesIndustriesTitle: "Industries We Serve",
    capabilitiesIndustriesDescription: "We deploy normalized database architectures and secure portals across major service & industrial sectors.",
    industries: [
      { name: "Real Estate & Property", icon: Home },
      { name: "Healthcare & Clinics", icon: HeartPulse },
      { name: "Logistics & Inventory", icon: Plane },
      { name: "Manufacturing & Supply", icon: Factory },
      { name: "Fintech & Portals", icon: Coins },
      { name: "Corporate Operations", icon: Briefcase },
      { name: "E-commerce & Retail", icon: ShoppingCart },
      { name: "EdTech & Learning", icon: GraduationCap },
      { name: "Professional Services", icon: Briefcase }
    ],
    capabilitiesTechTitle: "CRM & ERP Tech Stack",
    capabilitiesTechDescription: "We construct dependable business backbones utilizing relational, non-relational, and cloud tools.",
    techTags: [
      { name: "TypeScript", icon: Code },
      { name: "Node.js", icon: Server },
      { name: "React", icon: Cpu },
      { name: "Next.js", icon: Globe },
      { name: "PostgreSQL", icon: Database },
      { name: "MongoDB", icon: Database },
      { name: "Redis Cache", icon: Zap },
      { name: "Docker", icon: Layers },
      { name: "AWS Cloud", icon: Cloud },
      { name: "Tailwind CSS", icon: Code },
      { name: "REST/GraphQL", icon: Layers },
      { name: "Integrations", icon: Settings }
    ],
    capabilitiesCTA: "Hire Our CRM & ERP Experts",
    
    // Bottom Conversion CTA Section
    bottomCtaBadge: "Design Custom CRM & ERP systems",
    bottomCtaTitle: "Unify Your Databases And Dashboard Metrics Today",
    bottomCtaDescription: "Unify your sales trackers, inventory counts, and client invoices into one fast, secure cloud portal. Contact our systems developers today to design your custom CRM or ERP platform proposal.",
    bottomCtaPrimaryText: "Request Systems Call",
    bottomCtaSecondaryText: "Request CRM/ERP Proposal",
    
    // FAQ Section
    faqBadge: "FAQ SECTION",
    faqTitle: "Frequently Asked Questions",
    faqDescription: "Find direct, transparent answers regarding CRM costs, database migrations, security roles, and deployment timelines.",
    faqItems: [
      {
        q: "What is custom CRM and ERP development and why is it better than off-the-shelf software?",
        a: "Custom CRM and ERP development involves building customer relationship management and enterprise resource planning software tailored to your specific B2B operations. Unlike off-the-shelf software (such as Salesforce or HubSpot) that charge expensive monthly user licensing fees and force you into rigid workflows, custom systems are owned completely by your company, allow unlimited users, and integrate directly with your legacy databases."
      },
      {
        q: "Can you migrate our existing spreadsheets and legacy systems into the new CRM/ERP?",
        a: "Yes. We design custom migration pipelines to map and import data from Excel, legacy Access databases, or older SQL setups directly into a normalized, high-performance PostgreSQL/MySQL database structure without data loss."
      },
      {
        q: "How do you manage security and user role hierarchies?",
        a: "We implement role-based access control (RBAC). Sales headers, finance heads, and executive decision-makers are mapped to custom access profiles, ensuring staff can only view and edit data blocks relevant to their specific clearance level."
      },
      {
        q: "How long does custom ERP development take?",
        a: "A custom ERP system or deep CRM dashboard integration typically takes 8 to 12 weeks from mapping to cloud deployment, depending on the volume of database schemas, legacy platforms, and automated invoice modules."
      },
      {
        q: "Are there any ongoing recurring fees for the CRM or ERP?",
        a: "No. Unlike SaaS systems, there are no seat licensing fees. Once deployed, the only recurring costs are standard cloud hosting fees (e.g. AWS, GCP) which are billed directly to your company infrastructure."
      },
      {
        q: "Can a custom CRM or ERP integrate with accounting and communication tools?",
        a: "Yes. We can connect accounting platforms, payment gateways, email, WhatsApp, telephony, inventory systems, shipping providers, analytics tools, and other services through supported APIs or secure middleware."
      },
      {
        q: "Can we launch the system in phases?",
        a: "Yes. A phased rollout reduces operational risk. We commonly launch a core module first, migrate a controlled user group, validate data and workflows, and then add departments, reports, and automations in later releases."
      },
      {
        q: "Will employees receive training and documentation?",
        a: "Yes. Delivery can include role-specific onboarding, administrator training, process documentation, data dictionaries, and recorded walkthroughs so internal teams can confidently operate the new platform."
      }
    ],
    
    // Final Banner
    finalBannerTitle: "Ready to Unify Your Business Operations?",
    finalBannerDescription: "Build custom-tailored B2B CRM and ERP software dashboards backed by dedicated support engineers.",
    finalBannerCTA: "Book Your Free Strategy Call Today"
  },

  "custom-software": {
    slug: "custom-software",
    
    // Hero Section
    heroTitlePre: "Scalable Custom Software",
    heroTitleAccent: "Engineered for Business Outcomes",
    heroDescription: "Ditch bloated off-the-shelf subscriptions. We build bespoke custom software, high-performance database infrastructures, and cloud-native integrations tailored around your operational processes. Improve data flow, centralize operations, and eliminate software limitations.",
    checklistItems: [
      "Tailored Enterprise Software",
      "Scalable Database Architecture",
      "Private & Secure APIs",
      "Legacy System Migration",
      "Cloud Integration & Devops",
      "Bespoke Dashboard Dashlets"
    ],
    heroFormSourcePage: "Custom Software Development",
    heroConsultationCTA: "Consult Our Architects",
    
    // Why Choose Us Section
    whyChooseBadge: "Why B2B Leaders Choose Us",
    whyChooseTitle: "Tailored Software Engineered for Security and Speed",
    whyChooseDescription: "We combine clear business logic, data compliance, and modern clean code conventions to deliver software systems designed for growth.",
    whyChooseUsCards: [
      {
        icon: Code,
        title: "Clean Code & Scalable Architecture",
        desc: "We build custom software with strictly-typed parameters and modular conventions, ensuring easy maintenance and scalability as your business expands."
      },
      {
        icon: ShieldCheck,
        title: "Enterprise-Grade Security Protocols",
        desc: "From encryption standards and secure session handling to vulnerability testing, we build software that protects sensitive company assets."
      },
      {
        icon: Database,
        title: "Robust Database Engineering",
        desc: "Our databases are designed with indexing, normalization, and semantic query protocols to minimize response latency and database locks."
      },
      {
        icon: Server,
        title: "Cloud Native & DevOps Centric",
        desc: "We deploy applications on highly scalable AWS, Google Cloud, or Azure frameworks to handle sudden surges in traffic seamlessly."
      },
      {
        icon: Terminal,
        title: "Uncompromising Code Ownership",
        desc: "You retain full intellectual property (IP) rights and source code ownership. No licensing fees or vendor lock-in."
      },
      {
        icon: LifeBuoy,
        title: "Ongoing Maintenance & SLAs",
        desc: "We provide comprehensive service level agreements (SLAs) covering bug tracking, security patches, and performance optimizations."
      }
    ],
    
    // Services List Section
    servicesBadge: "Our Software Engineering Capabilities",
    servicesTitle: "Custom Software Services Built for Your Workflows",
    servicesDescription: "From database setup and security scripting to cloud migrations, our tech stack fits your exact goals.",
    servicesList: [
      {
        icon: Settings,
        title: "Enterprise System Engineering",
        desc: "Custom-built software tools that align with your operational processes, eliminating manual workflows and admin lag."
      },
      {
        icon: Database,
        title: "Database Design & Optimization",
        desc: "Design and fine-tuning of PostgreSQL, MongoDB, or MySQL architectures to manage millions of datasets without slow down."
      },
      {
        icon: HardDrive,
        title: "API Development & System Sync",
        desc: "Build private, secure RESTful or GraphQL APIs to connect disconnected business systems and automate sync logic."
      },
      {
        icon: Layers,
        title: "Legacy App Re-Engineering",
        desc: "Refactor old, slow desktop applications or brittle systems into modern, lightning-fast cloud web platforms."
      }
    ],
    
    // Process Section
    processBadge: "Process & Execution",
    processTitle: "Our Software Engineering Process",
    processDescription: "We translate business goals into modular software using a transparent and secure design cycle.",
    processSteps: [
      {
        step: "01",
        title: "Technical Requirements Gathering",
        desc: "We outline all operational parameters, user roles, data schemas, and API integration requirements."
      },
      {
        step: "02",
        title: "System Architecture Design",
        desc: "We design databases, map API interactions, select server stacks, and structure scaling strategies."
      },
      {
        step: "03",
        title: "Agile Coding & Development",
        desc: "Our senior engineers write modular, documented code using strict testing parameters."
      },
      {
        step: "04",
        title: "Comprehensive QA & Testing",
        desc: "Rigorous stress testing, security scans, and database performance testing under load."
      },
      {
        step: "05",
        title: "Seamless Cloud Deployment",
        desc: "Deployment using automated CI/CD pipelines, SSL bindings, and active server logging."
      },
      {
        step: "06",
        title: "Post-Launch Support & Upgrades",
        desc: "Dedicated SLA support for bug fixes, performance monitoring, and secondary upgrades."
      }
    ],
    
    // Capabilities Section
    stats: [
      { value: "100%", label: "Intellectual Property Ownership" },
      { value: "99.99%", label: "System Uptime Guaranteed" },
      { value: "5x+", label: "Faster Database Query Speeds" },
      { value: "4-12 Wks", label: "Typical Deployment Timelines" }
    ],
    capabilitiesBadge: "Our Capabilities",
    capabilitiesTitle: "Custom Software Architecture, Industries & Tech Stack",
    capabilitiesDescription: "We deliver tailored business software systems, normalized database schemas, and private cloud architectures engineered for scale.",
    capabilitiesIndustriesTitle: "Industries We Serve",
    capabilitiesIndustriesDescription: "We design secure database architectures and custom applications for regulatory-heavy environments.",
    industries: [
      { name: "Real Estate & Property", icon: Home },
      { name: "Healthcare & Telemed", icon: HeartPulse },
      { name: "Fintech & Banking", icon: Coins },
      { name: "Logistics & Fleet", icon: Plane },
      { name: "Manufacturing & Supply", icon: Factory },
      { name: "Education & LMS", icon: GraduationCap },
      { name: "Retail & Commerce", icon: ShoppingCart },
      { name: "Corporate Operations", icon: Briefcase },
      { name: "SaaS & Technology", icon: Cpu }
    ],
    capabilitiesTechTitle: "Custom Software Stack",
    capabilitiesTechDescription: "We construct dependable business backbones utilizing relational, non-relational, and cloud tools.",
    techTags: [
      { name: "Node.js", icon: Server },
      { name: "Python", icon: Code },
      { name: "TypeScript", icon: Code },
      { name: "React", icon: Cpu },
      { name: "Next.js", icon: Globe },
      { name: "PostgreSQL", icon: Database },
      { name: "MongoDB", icon: Database },
      { name: "Redis Cache", icon: Zap },
      { name: "Docker", icon: Layers },
      { name: "AWS Cloud", icon: Cloud },
      { name: "GraphQL", icon: Layers },
      { name: "REST APIs", icon: Settings }
    ],
    capabilitiesCTA: "Hire Our Custom Software Experts",
    
    // Bottom Conversion CTA Section
    bottomCtaBadge: "Design Custom Software",
    bottomCtaTitle: "Build A Reliable Digital Backbone For Your Enterprise",
    bottomCtaDescription: "Unify your database layers, automate custom operations, and eliminate user-licensing limitations. Contact our engineering team today to design a secure custom software proposal.",
    bottomCtaPrimaryText: "Schedule Architect Call",
    bottomCtaSecondaryText: "Request Custom Proposal",
    
    // FAQ Section
    faqBadge: "FAQ SECTION",
    faqTitle: "Frequently Asked Questions",
    faqDescription: "Read transparent answers on custom software ownership, timelines, databases, and post-launch SLAs.",
    faqItems: [
      {
        q: "What is custom software development and why does my business need it?",
        a: "Custom software development is the process of designing, building, and deploying software tailored specifically to your unique business operations, goals, and legacy integrations. Unlike generic off-the-shelf software, custom applications eliminate unnecessary monthly licensing fees, fit your exact workflows, scale infinitely, and can be completely modified as your business requirements evolve."
      },
      {
        q: "Who owns the intellectual property and source code of the software?",
        a: "You do. SlingVerse operates on a complete transfer-of-ownership model. Once the software milestones are delivered and contract payments are finalized, you retain 100% intellectual property (IP) rights, source code ownership, and administrative controls."
      },
      {
        q: "How long does custom software development take?",
        a: "A custom software project typically takes anywhere between 6 to 12 weeks from strategy to deployment. The exact timeline is determined by the number of system integrations, user permissions, database logic, and specialized UI components."
      },
      {
        q: "How much does custom software development cost?",
        a: "Custom software cost depends on scope, integrations, user roles, security requirements, and delivery phases. A focused system may begin in the low five figures, while complex enterprise platforms require a detailed discovery estimate and phased budget."
      },
      {
        q: "Do you integrate with third-party APIs and payment processors?",
        a: "Yes. We regularly connect custom applications with external tools, including accounting systems (QuickBooks, Tally), payment channels (Stripe, Razorpay), custom SMS gateways, and public search APIs."
      },
      {
        q: "What programming languages and databases do you use?",
        a: "We choose the technology stack that matches your project goals. Typically, we build using TypeScript, Node.js, Python, React, Next.js, and relational databases like PostgreSQL/MySQL, or NoSQL databases like MongoDB/Redis."
      },
      {
        q: "Can you modernize or extend software built by another vendor?",
        a: "Yes. We begin with a code, architecture, dependency, security, and deployment audit. Based on the findings, we can stabilize the existing application, replace risky modules, add features, or plan a phased rebuild."
      },
      {
        q: "How do you keep custom software secure and reliable?",
        a: "We use architecture reviews, automated testing, code review, role-based access controls, encrypted data transfer, dependency scanning, monitored deployments, backups, and recovery procedures appropriate to the system's risk profile."
      },
      {
        q: "What happens after the software launches?",
        a: "Post-launch support can cover monitoring, incident response, bug fixes, security updates, performance tuning, user feedback, and a prioritized roadmap for new releases."
      }
    ],
    
    // Final Banner
    finalBannerTitle: "Ready to Build Your Custom Software Platform?",
    finalBannerDescription: "Get custom B2B web applications, databases, and secure software engineered by clean-code experts.",
    finalBannerCTA: "Book Your Free Strategy Call Today"
  },

  "digital-marketing": {
    slug: "digital-marketing",
    
    // Hero Section
    heroBadge: "Result-Oriented Digital Marketing Services",
    heroTitlePre: "Drive Growth & Sales With",
    heroTitleAccent: "Performance Digital Marketing",
    heroDescription: "Establish dominance. SlingVerse Technology Pvt Ltd offers SEO, Google Ads, Meta Ads, B2B lead generation, web analytics, tracking, and conversion-focused digital marketing campaigns to help businesses scaling up their online sales.",
    checklistItems: [
      "Search Engine Optimization (SEO)",
      "Pay-Per-Click Advertising (PPC)",
      "B2B Lead Generation",
      "Campaign Analytics & Tracking",
      "Meta Ads (Facebook & Instagram)",
      "Conversion Rate Optimization (CRO)"
    ],
    heroFormSourcePage: "Digital Marketing",
    heroConsultationCTA: "Get Free Marketing Audit",
    
    // Why Choose Us Section
    whyChooseBadge: "Our Performance Approach",
    whyChooseTitle: "A Marketing Partner Focused On Revenue, Not Just Clicks",
    whyChooseDescription: "We combine deep technical marketing setups with creative campaign structures, ensuring you track every dollar and acquire customers efficiently.",
    whyChooseUsCards: [
      {
        icon: TrendingUp,
        title: "Outcome-Focused Campaigns",
        desc: "We focus on metrics that matter to your business: customer acquisition costs (CAC), conversion rates, and overall return on ad spend (ROAS)."
      },
      {
        icon: LineChart,
        title: "Advanced Analytics & Tracking",
        desc: "From server-side Google Tag Manager tagging to custom CRM integration, we make your marketing data verifiable and transparent."
      },
      {
        icon: Users,
        title: "Multi-Channel Expertise",
        desc: "Reach your audience wherever they are—on Google Search, Facebook, Instagram, LinkedIn, YouTube, or via content marketing campaigns."
      },
      {
        icon: Search,
        title: "Technical & On-Page SEO",
        desc: "We optimize your website's crawlability, page speeds, metadata, schema markup, and keywords to rank organically on Google and AI search engines."
      },
      {
        icon: Grid,
        title: "Transparent reporting",
        desc: "Access clean, real-time Looker Studio dashboards that map spends, impressions, click-through rates, and lead quality daily."
      },
      {
        icon: LifeBuoy,
        title: "Continuous Optimizations",
        desc: "We perform weekly A/B testing, keyword bid adjustments, copy refreshes, and landing page designs to keep your cost per lead low."
      }
    ],
    
    // Services List Section
    servicesBadge: "Our Marketing Channels",
    servicesTitle: "Digital Marketing Solutions Built To Convert",
    servicesDescription: "We run professional paid media campaigns, design high-converting landing pages, and configure advanced attribution schemas.",
    servicesList: [
      {
        icon: Search,
        title: "Search Engine Optimization (SEO)",
        desc: "Build long-term organic authority and rank higher on Google search results through keyword targeting, technical SEO, and link profiles."
      },
      {
        icon: Zap,
        title: "Google PPC Search Ads",
        desc: "Acquire high-intent B2B leads instantly by targeting active search queries on the Google Ads search and display networks."
      },
      {
        icon: Smartphone,
        title: "Meta Paid Campaigns",
        desc: "Target demographics, build custom audiences, and generate qualified leads across Facebook and Instagram feeds."
      },
      {
        icon: LineChart,
        title: "Attribution & Analytics Setup",
        desc: "Deploy Google Tag Manager, GA4, pixel servers, and Clarity tracking scripts to monitor and optimize your campaign conversion flows."
      }
    ],
    
    // Process Section
    processBadge: "Process & Strategy",
    processTitle: "Our Structured Campaign Methodology",
    processDescription: "We follow an audited marketing process to setup, test, verify, and scale your digital acquisition ads.",
    processSteps: [
      {
        step: "01",
        title: "Target Audience Discovery",
        desc: "We analyze your buyer personas, audit competitor strategies, find high-value search keywords, and map baseline acquisition costs."
      },
      {
        step: "02",
        title: "Attribution & Tagging Setup",
        desc: "We configure Google Tag Manager containers, verify conversion pixels, and establish custom GA4 tracking structures."
      },
      {
        step: "03",
        title: "Copywriting & Ad Creatives",
        desc: "Our creative team designs high-converting ad visuals and writes persuasive, search-friendly marketing copy."
      },
      {
        step: "04",
        title: "Campaign Setup & Launch",
        desc: "We structure targeting parameters, set bidding parameters, configure location targeting, and push ad campaigns live."
      },
      {
        step: "05",
        title: "Verification & Live Telemetry",
        desc: "We verify that conversion events, tracking parameters, and custom UTM variables are reporting correctly inside dashboards."
      },
      {
        step: "06",
        title: "Ongoing Scaling & Optimization",
        desc: "Weekly budget adjustments, continuous A/B testing of creatives, bid optimizations, and monthly looker performance reviews."
      }
    ],
    
    // Capabilities Section
    stats: [
      { value: "3x+", label: "Average Campaign ROI" },
      { value: "100%", label: "Conversion Tagging Audit" },
      { value: "95%", label: "Attribution Accuracy" },
      { value: "24/7", label: "Telemetry & Logs Tracking" }
    ],
    capabilitiesBadge: "Our Capabilities",
    capabilitiesTitle: "Marketing Tools, Target Markets & Acquisition Funnels",
    capabilitiesDescription: "We run professional paid media campaigns, design conversion landing pages, and configure advanced attribution schemas.",
    capabilitiesIndustriesTitle: "Industries We Scale",
    capabilitiesIndustriesDescription: "We build customized target categories and lead funnels across retail, services, and corporate sectors.",
    industries: [
      { name: "Real Estate & Housing", icon: Home },
      { name: "Healthcare & Wellness", icon: HeartPulse },
      { name: "E-commerce & Retail", icon: ShoppingCart },
      { name: "Logistics & Transport", icon: Plane },
      { name: "EdTech & Education", icon: GraduationCap },
      { name: "Finance & Wealth", icon: Coins },
      { name: "Professional Services", icon: Briefcase },
      { name: "B2B SaaS & Tech", icon: Laptop }
    ],
    capabilitiesTechTitle: "Marketing & Attribution Stack",
    capabilitiesTechDescription: "We manage and track your advertising spends using industry-leading marketing tools and networks.",
    techTags: [
      { name: "Google Ads", icon: Search },
      { name: "Meta Ads", icon: Smartphone },
      { name: "Google Analytics 4", icon: LineChart },
      { name: "Tag Manager", icon: Link },
      { name: "Looker Studio", icon: Grid },
      { name: "Microsoft Clarity", icon: MousePointer },
      { name: "SEMrush", icon: Search },
      { name: "HubSpot CRM", icon: Users }
    ],
    capabilitiesCTA: "Scale Your Ad Campaigns Now",
    
    // Bottom Conversion CTA Section
    bottomCtaBadge: "Ready To Generate Leads?",
    bottomCtaTitle: "Let's Design A Marketing Pipeline That Converts Clicks Into Customers",
    bottomCtaDescription: "Uncover wasted ad spend, identify high-intent target keywords, and configure proper conversion tracking logs. Talk to our digital marketing specialists today.",
    bottomCtaPrimaryText: "Request Free Marketing Audit",
    bottomCtaSecondaryText: "Talk to Marketing Expert",
    
    // FAQ Section
    faqBadge: "Marketing FAQs",
    faqTitle: "Frequently Asked Questions",
    faqDescription: "Find clear answers on spends, budgets, reporting, and conversion attribution.",
    faqItems: [
      {
        q: "What is the difference between SEO and paid advertising?",
        a: "Search Engine Optimization (SEO) focuses on building organic traffic over time by optimizing website code, structure, and content to rank naturally. Paid advertising (like Google Ads and Meta Ads) drives instant traffic to your website by charging a fee per click or impression, making it perfect for rapid lead generation."
      },
      {
        q: "Why is conversion tracking validation so important?",
        a: "Without accurate conversion tracking, it's impossible to know which ads or search terms actually generate revenue. We audit your Google Tag Manager and GA4 structures to guarantee that leads, sales, and phone calls are tracked correctly, saving you from wasted ad spends."
      },
      {
        q: "How much ad budget should a B2B business start with?",
        a: "We recommend starting with a modest testing budget that allows us to collect baseline conversion metrics. Once the high-converting search keywords and target audiences are identified, we can scale the ad spend confidently."
      },
      {
        q: "Do you provide monthly campaign reporting?",
        a: "Yes. We create real-time Looker Studio dashboards that connect directly to your ad accounts and GA4 database. You can inspect spends, click-through rates, lead numbers, and cost-per-lead anytime."
      },
      {
        q: "How long does it take to see results from SEO services?",
        a: "SEO is a long-term investment. While technical hierarchy and speed optimizations yield improvements within weeks, ranking for competitive keywords organically typically takes 3 to 6 months of steady content authority creation."
      },
      {
        q: "Do you manage both Google Ads and Meta Ads?",
        a: "Yes. We can plan, launch, optimize, and report on Google Search, Display, YouTube, Facebook, and Instagram campaigns based on where your audience researches and converts."
      },
      {
        q: "Can you connect marketing leads to our CRM?",
        a: "Yes. We connect forms, ad lead sources, call tracking, and campaign parameters to CRM records so sales teams receive complete attribution data and can automate follow-up."
      },
      {
        q: "How do you improve lead quality instead of only increasing traffic?",
        a: "We align keywords, audiences, landing-page messaging, qualification fields, and conversion events with your ideal customer profile, then optimize campaigns against qualified opportunities rather than superficial click volume."
      }
    ],
    
    // Final Banner
    finalBannerTitle: "Ready to Scale Your B2B & eCommerce Sales?",
    finalBannerDescription: "Partner with performance marketers and technical tracking specialists to optimize customer acquisition costs.",
    finalBannerCTA: "Request Your Free Marketing Audit Today"
  },

  "legacy-system-modernization": {
    slug: "legacy-system-modernization",
    
    // Hero Section
    heroBadge: "Modernize Legacy Code & Transform Systems",
    heroTitlePre: "Legacy System",
    heroTitleAccent: "Revamping & Modernization",
    heroDescription: "Upgrade outdated technology stacks, migrate on-premise infrastructure to scalable cloud architectures, and transform legacy codebases into secure, high-performing systems. Our AEO, GEO, and SEO-driven approach ensures your modernized systems are intelligent, discoverable, and built for future growth.",
    checklistItems: [
      "Legacy Code Refactoring",
      "Cloud Architecture Migration",
      "API & Microservices Transition",
      "Database Optimization & Upgrade",
      "Security & Compliance Hardening",
      "AEO & SEO Friendly Infrastructure"
    ],
    heroFormSourcePage: "Legacy System Modernization",
    heroConsultationCTA: "Consult Modernization Experts",
    
    // Why Choose Us Section
    whyChooseBadge: "Why Choose Our Revamping Services",
    whyChooseTitle: "Transforming Outdated Systems Into Scalable Assets",
    whyChooseDescription: "We don't just rewrite code; we re-engineer it for maximum efficiency, security, and intelligence. Modern systems need to be easily understood by both users and Answer Engine Optimization (AEO) platforms.",
    whyChooseUsCards: [
      {
        icon: Settings,
        title: "Risk-Free Migration",
        desc: "We ensure zero downtime and complete data integrity during the transition from legacy monoliths to modern architectures."
      },
      {
        icon: Cloud,
        title: "Cloud-Native Infrastructure",
        desc: "Migrating localized, on-premise solutions to scalable AWS or Google Cloud servers for improved resilience."
      },
      {
        icon: Search,
        title: "AEO & GEO Optimization",
        desc: "We structure data and APIs to be easily indexable by generative AI search engines and localized search systems."
      },
      {
        icon: ShieldCheck,
        title: "Enhanced Security",
        desc: "Upgrading deprecated libraries and patching vulnerabilities to comply with the latest enterprise security protocols."
      },
      {
        icon: Zap,
        title: "Performance Boost",
        desc: "Refactoring bloated legacy logic to increase execution speed, reduce server costs, and improve user experience."
      },
      {
        icon: Database,
        title: "Data Normalization",
        desc: "Cleaning and restructuring older database schemas to support advanced AI queries and big data analytics."
      }
    ],
    
    // Services List Section
    servicesBadge: "Modernization Services",
    servicesTitle: "End-to-End System Revamping Solutions",
    servicesDescription: "Comprehensive upgrade strategies from code refactoring to complete platform rebuilds, geared towards modern search and AI readiness.",
    servicesList: [
      {
        icon: Code,
        title: "Legacy Code Refactoring",
        desc: "Transforming monolithic, outdated codebases into modular, maintainable, and highly efficient microservices."
      },
      {
        icon: Server,
        title: "Cloud Migration",
        desc: "Moving from expensive, limited on-premise servers to elastic cloud environments like AWS, Azure, or GCP."
      },
      {
        icon: Link,
        title: "API Revamping",
        desc: "Developing modern RESTful and GraphQL APIs that integrate seamlessly with third-party platforms and AEO bots."
      },
      {
        icon: Smartphone,
        title: "UX/UI Modernization",
        desc: "Upgrading clunky, legacy interfaces into intuitive, responsive, and mobile-friendly digital experiences."
      }
    ],
    
    // Process Section
    processBadge: "Process & Execution",
    processTitle: "Our Strategic Revamping Process",
    processDescription: "A structured, phased approach to modernizing your core systems without disrupting daily business operations.",
    processSteps: [
      {
        step: "01",
        title: "System Audit & Code Review",
        desc: "We deeply analyze your existing architecture, identify bottlenecks, and map dependencies."
      },
      {
        step: "02",
        title: "Modernization Strategy",
        desc: "Defining the optimal tech stack, cloud infrastructure, and AEO/SEO restructuring plans."
      },
      {
        step: "03",
        title: "Data & Schema Upgrades",
        desc: "Normalizing databases and structuring data formats for Generative AI (GEO/AEO) compatibility."
      },
      {
        step: "04",
        title: "Iterative Refactoring",
        desc: "Rewriting the codebase in phases (strangler pattern) to ensure continuous operation."
      },
      {
        step: "05",
        title: "Testing & Validation",
        desc: "Rigorous automated testing for security, load balancing, and functional parity."
      },
      {
        step: "06",
        title: "Deployment & Scaling",
        desc: "Final transition to the modern environment, followed by continuous monitoring and optimization."
      }
    ],
    
    // Capabilities Section
    stats: [
      { value: "40%+", label: "Reduced Server Costs" },
      { value: "3x", label: "Faster Execution Speed" },
      { value: "0", label: "Data Loss Incidents" },
      { value: "100%", label: "AEO/SEO Compliant" }
    ],
    capabilitiesBadge: "Our Capabilities",
    capabilitiesTitle: "Tech Stack & Industry Focus",
    capabilitiesDescription: "We leverage modern languages, distributed databases, and generative search compliance strategies to future-proof systems.",
    capabilitiesIndustriesTitle: "Industries We Serve",
    capabilitiesIndustriesDescription: "We safely modernize mission-critical systems for heavily regulated and high-volume sectors.",
    industries: [
      { name: "Finance & Banking", icon: Coins },
      { name: "Healthcare & HIPAA", icon: HeartPulse },
      { name: "Logistics & Supply Chain", icon: Plane },
      { name: "Retail & E-commerce", icon: ShoppingCart },
      { name: "Manufacturing", icon: Factory },
      { name: "Government & Public Sector", icon: ShieldCheck },
      { name: "EdTech & Learning", icon: GraduationCap },
      { name: "Enterprise SaaS", icon: Cloud }
    ],
    capabilitiesTechTitle: "Modernization Tech Stack",
    capabilitiesTechDescription: "We transition legacy platforms to robust, modern frameworks ensuring high security and scalability.",
    techTags: [
      { name: "Next.js", icon: Globe },
      { name: "Node.js", icon: Server },
      { name: "Python", icon: Code },
      { name: "PostgreSQL", icon: Database },
      { name: "AWS", icon: Cloud },
      { name: "Docker", icon: Package },
      { name: "GraphQL", icon: Link },
      { name: "Kubernetes", icon: Layers }
    ],
    capabilitiesCTA: "Hire Our System Architects",
    
    // Bottom Conversion CTA Section
    bottomCtaBadge: "Start Your Transition",
    bottomCtaTitle: "Let's Modernize Your Legacy Systems",
    bottomCtaDescription: "Don't let outdated technology hold back your growth. Partner with our senior engineering team to revamp your software for the AI and GEO/AEO era.",
    bottomCtaPrimaryText: "Request Modernization Audit",
    bottomCtaSecondaryText: "Talk to an Architect",
    
    // FAQ Section
    faqBadge: "Modernization FAQs",
    faqTitle: "Frequently Asked Questions",
    faqDescription: "Clear answers on how we safely migrate and modernize critical enterprise systems.",
    faqItems: [
      {
        q: "Will there be downtime during the legacy system revamp?",
        a: "We minimize risk by using the 'strangler pattern'—iteratively replacing parts of the legacy system with modern microservices while keeping the core running. This ensures near-zero downtime."
      },
      {
        q: "What does AEO and GEO friendly mean for software revamping?",
        a: "Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) mean structuring your web app's data, APIs, and content so that AI bots (like ChatGPT, Gemini, Perplexity) can easily read, understand, and cite your system in their answers."
      },
      {
        q: "Why should we migrate our on-premise system to the cloud?",
        a: "Cloud environments like AWS provide automatic scaling, better disaster recovery, enhanced security compliance, and significantly lower hardware maintenance costs compared to physical servers."
      },
      {
        q: "How do you ensure data is not lost during database upgrades?",
        a: "We perform rigorous schema mapping, create complete backup instances, and run dry-run migrations in staging environments before executing any data transfers on production databases."
      },
      {
        q: "How long does a typical system modernization project take?",
        a: "Timelines vary based on codebase size and technical debt. A small application might take 2-3 months, while replacing a monolithic enterprise ERP can take 6-12 months of phased rollouts."
      },
      {
        q: "How do you decide whether to refactor, replatform, or rebuild?",
        a: "We assess business criticality, code quality, dependency risk, operating cost, performance, security, and future requirements. Refactoring preserves a viable core, replatforming changes infrastructure, and rebuilding is reserved for systems whose architecture blocks safe progress."
      },
      {
        q: "Can modernization preserve existing business rules and integrations?",
        a: "Yes. Discovery includes documenting current rules, data flows, reports, external interfaces, and exception handling. Automated regression tests and parallel validation help confirm that the modern system preserves required behavior."
      },
      {
        q: "What documentation do you provide after modernization?",
        a: "We can deliver architecture diagrams, API specifications, deployment runbooks, data migration records, administrator guides, monitoring plans, and a prioritized technical roadmap."
      }
    ],
    
    // Final Banner
    finalBannerTitle: "Ready to Future-Proof Your Software?",
    finalBannerDescription: "Transform legacy technical debt into a highly secure, AI-ready competitive advantage.",
    finalBannerCTA: "Schedule Your Free Architecture Review"
  },

  "security-and-compliance": {
    slug: "security-and-compliance",
    
    // Hero Section
    heroBadge: "Mitigate Massive Security & Compliance Risks",
    heroTitlePre: "Enterprise Security",
    heroTitleAccent: "& Compliance Engineering",
    heroDescription: "In an era of rising cyber threats and strict regulatory mandates, vulnerable systems pose a massive existential risk. We engineer impenetrable software architectures, conduct deep vulnerability assessments, and ensure absolute compliance with global data protection standards (HIPAA, GDPR, SOC2).",
    checklistItems: [
      "Vulnerability & Threat Assessments",
      "End-to-End Data Encryption",
      "HIPAA, GDPR & SOC2 Compliance",
      "Penetration Testing & Audits",
      "Zero-Trust Network Architecture",
      "Automated Security Monitoring"
    ],
    heroFormSourcePage: "Security & Compliance",
    heroConsultationCTA: "Request Security Audit",
    
    // Why Choose Us Section
    whyChooseBadge: "Why Risk Mitigation Matters",
    whyChooseTitle: "Protecting Your Most Valuable Assets",
    whyChooseDescription: "A single data breach or compliance violation can result in catastrophic financial penalties, operational downtime, and destroyed brand reputation. Our security-first engineering methodology guarantees your digital infrastructure remains resilient against evolving attack vectors.",
    whyChooseUsCards: [
      {
        icon: ShieldCheck,
        title: "Proactive Threat Mitigation",
        desc: "We don't wait for attacks. We implement proactive monitoring and intelligent threat detection to neutralize risks instantly."
      },
      {
        icon: Scale,
        title: "Regulatory Compliance",
        desc: "Deep expertise in mapping software architecture to strict legal frameworks like HIPAA, GDPR, PCI-DSS, and SOC2."
      },
      {
        icon: Database,
        title: "Data Encryption & Privacy",
        desc: "Guaranteeing absolute data privacy through state-of-the-art encryption at rest and in transit."
      },
      {
        icon: Server,
        title: "Secure Infrastructure Design",
        desc: "Building isolated, highly-available cloud environments utilizing Zero-Trust and principle of least privilege models."
      },
      {
        icon: Search,
        title: "Continuous Penetration Testing",
        desc: "Automated and manual ethical hacking to locate and patch vulnerabilities before malicious actors find them."
      },
      {
        icon: LifeBuoy,
        title: "Incident Response Readiness",
        desc: "Establishing rapid response protocols, automated backups, and disaster recovery plans to ensure business continuity."
      }
    ],
    
    // Services List Section
    servicesBadge: "Security & Compliance Services",
    servicesTitle: "End-to-End Enterprise Risk Management",
    servicesDescription: "From foundational code audits to continuous cloud security monitoring, we safeguard every layer of your technology stack.",
    servicesList: [
      {
        icon: ShieldCheck,
        title: "Security Audits & Pen-Testing",
        desc: "Comprehensive evaluation of your codebase, network, and APIs to identify critical vulnerabilities and compliance gaps."
      },
      {
        icon: Scale,
        title: "Compliance Engineering",
        desc: "Restructuring applications and databases to strictly adhere to international data sovereignty and privacy laws."
      },
      {
        icon: Code,
        title: "Secure Software Development (DevSecOps)",
        desc: "Integrating automated security checks, code scanning, and dependency management directly into the deployment pipeline."
      },
      {
        icon: Cloud,
        title: "Cloud Infrastructure Hardening",
        desc: "Configuring AWS/GCP firewalls, IAM roles, and private VPCs to prevent unauthorized access and data leakage."
      }
    ],
    
    // Process Section
    processBadge: "Process & Execution",
    processTitle: "Our Security Hardening Process",
    processDescription: "A systematic, uncompromising approach to securing your digital perimeter and achieving compliance certification readiness.",
    processSteps: [
      {
        step: "01",
        title: "Threat Modeling & Risk Assessment",
        desc: "Mapping your current architecture to identify potential attack vectors and compliance violations."
      },
      {
        step: "02",
        title: "Vulnerability Scanning",
        desc: "Executing automated scans and deep manual penetration tests against your applications and servers."
      },
      {
        step: "03",
        title: "Remediation & Patching",
        desc: "Rapidly patching discovered vulnerabilities, updating deprecated libraries, and securing weak endpoints."
      },
      {
        step: "04",
        title: "Compliance Mapping",
        desc: "Implementing technical controls (encryption, audit logs, access controls) required by relevant regulatory bodies."
      },
      {
        step: "05",
        title: "Zero-Trust Implementation",
        desc: "Reconfiguring network architectures and authentication flows to assume no entity is inherently trusted."
      },
      {
        step: "06",
        title: "Continuous Monitoring",
        desc: "Deploying intelligent SIEM systems and automated alerts for 24/7 threat detection and response."
      }
    ],
    
    // Capabilities Section
    stats: [
      { value: "0", label: "Successful Breaches" },
      { value: "100%", label: "Compliance Pass Rate" },
      { value: "24/7", label: "Threat Monitoring" },
      { value: "99.9%", label: "Uptime & Availability" }
    ],
    capabilitiesBadge: "Our Capabilities",
    capabilitiesTitle: "Security Stack & Protected Industries",
    capabilitiesDescription: "We deploy enterprise-grade security protocols across high-risk, heavily regulated industry sectors.",
    capabilitiesIndustriesTitle: "Industries We Protect",
    capabilitiesIndustriesDescription: "Specialized security engineering for sectors where data privacy and systemic uptime are critical.",
    industries: [
      { name: "Healthcare & Telemedicine", icon: HeartPulse },
      { name: "Finance & Fintech", icon: Coins },
      { name: "Legal Services", icon: Scale },
      { name: "Government Contractors", icon: ShieldCheck },
      { name: "E-commerce & Retail", icon: ShoppingCart },
      { name: "Enterprise SaaS", icon: Cloud },
      { name: "EdTech", icon: GraduationCap },
      { name: "Supply Chain", icon: Plane }
    ],
    capabilitiesTechTitle: "Cybersecurity Tech Stack",
    capabilitiesTechDescription: "We utilize industry-leading security frameworks, scanning tools, and cloud defense mechanisms.",
    techTags: [
      { name: "AWS Shield", icon: Cloud },
      { name: "Cloudflare", icon: ShieldCheck },
      { name: "OAuth 2.0 / OIDC", icon: Link },
      { name: "SonarQube", icon: Search },
      { name: "OWASP Framework", icon: Layers },
      { name: "HashiCorp Vault", icon: Database },
      { name: "Kubernetes Sec", icon: Package },
      { name: "Datadog", icon: LineChart }
    ],
    capabilitiesCTA: "Talk to a Security Architect",
    
    // Bottom Conversion CTA Section
    bottomCtaBadge: "Secure Your Business",
    bottomCtaTitle: "Don't Wait For A Security Breach",
    bottomCtaDescription: "Massive security and compliance risks require immediate, expert intervention. Partner with our security engineers to audit your systems, patch vulnerabilities, and achieve bulletproof compliance.",
    bottomCtaPrimaryText: "Request Vulnerability Audit",
    bottomCtaSecondaryText: "Discuss Compliance Needs",
    
    // FAQ Section
    faqBadge: "Security FAQs",
    faqTitle: "Frequently Asked Questions",
    faqDescription: "Straightforward answers regarding our security audits, penetration testing, and compliance engineering.",
    faqItems: [
      {
        q: "What are the biggest security risks for modern web applications?",
        a: "The most common and critical risks include injection flaws (SQLi), broken authentication, sensitive data exposure, outdated components, and misconfigured cloud servers. We systematically eliminate all of these."
      },
      {
        q: "How do you ensure our software is HIPAA or GDPR compliant?",
        a: "We implement the necessary technical safeguards: data encryption at rest and in transit, strict role-based access control (RBAC), comprehensive audit logging, and secure data anonymization protocols."
      },
      {
        q: "What is DevSecOps?",
        a: "DevSecOps is the practice of integrating security testing and compliance checks directly into the software development lifecycle, ensuring that code is secure by design before it ever reaches production."
      },
      {
        q: "Do you provide emergency incident response?",
        a: "Yes. For our enterprise clients, we offer rapid incident response to contain breaches, identify the root cause, restore data from secure backups, and harden the system against future attacks."
      },
      {
        q: "How often should we perform penetration testing?",
        a: "For high-risk applications (finance, healthcare), we recommend deep manual penetration testing bi-annually, coupled with continuous automated vulnerability scanning every time new code is deployed."
      },
      {
        q: "What is included in a security assessment?",
        a: "Scope can include architecture and access reviews, application and API testing, cloud configuration checks, dependency analysis, data-flow mapping, logging evaluation, risk ratings, and a prioritized remediation plan."
      },
      {
        q: "Can you help remediate vulnerabilities found by another auditor?",
        a: "Yes. We validate each finding, identify the root cause, implement fixes, add regression tests, and prepare evidence for retesting while coordinating changes around production risk."
      },
      {
        q: "Do you provide compliance certification?",
        a: "We provide engineering and evidence support for compliance readiness, but formal certification or legal attestation must come from an appropriately accredited auditor or assessor."
      }
    ],
    
    // Final Banner
    finalBannerTitle: "Ready to Eliminate Security Risks?",
    finalBannerDescription: "Secure your infrastructure, protect customer data, and achieve full regulatory compliance.",
    finalBannerCTA: "Schedule Your Security Assessment Today"
  },

  "shopify-development": {
    slug: "shopify-development",
    
    // Hero Section
    heroBadge: "Future-Ready Shopify Stores Built For Revenue Growth",
    heroTitlePre: "Shopify Stores Built To Sell,",
    heroTitleAccent: "Not Just Launch",
    heroDescription: "We design, build and migrate Shopify stores for retail, D2C and B2B brands. From custom themes and payment integration to Shopify Plus builds — engineered for speed, mobile conversion and revenue growth.",
    checklistItems: [
      "Custom Shopify Store Development",
      "Shopify Theme Design & Coding",
      "Platform Migration to Shopify",
      "Shopify Plus & B2B Builds",
      "Payment & Logistics Integration",
      "Conversion Rate Optimisation"
    ],
    heroFormSourcePage: "Shopify Development",
    heroConsultationCTA: "Consult Our Shopify Experts",
    
    // Why Choose Us Section
    whyChooseBadge: "Why Growing Brands Choose SlingVerse",
    whyChooseTitle: "A Shopify Partner That Thinks Like A Merchant",
    whyChooseDescription: "We build stores that load fast, convert on mobile and connect cleanly to the systems you already run your business on.",
    whyChooseUsCards: [
      {
        icon: LayoutGrid,
        title: "Custom Themes, Not Templates",
        desc: "Every store is coded to your brand and catalogue. No recycled themes, no bloated page builders slowing your checkout down."
      },
      {
        icon: Smartphone,
        title: "Built For Mobile Conversion",
        desc: "Most Indian e-commerce traffic arrives on mobile. We design storefronts mobile-first, with thumb-friendly navigation and a checkout flow tested on real devices."
      },
      {
        icon: Gauge,
        title: "Speed That Protects Revenue",
        desc: "Compressed assets, lean Liquid code and optimised media keep pages loading in under two seconds — because every extra second costs conversions."
      },
      {
        icon: CreditCard,
        title: "Payments & Logistics, Connected",
        desc: "Razorpay, Stripe, PayPal, COD workflows, courier APIs and inventory sync configured and tested before you go live."
      },
      {
        icon: RefreshCw,
        title: "Migration Without Losing Ground",
        desc: "Moving from WooCommerce, Wix, Magento or a custom build? We migrate products, customers, orders and URL structure with redirects that protect your search rankings."
      },
      {
        icon: LifeBuoy,
        title: "Support After Launch",
        desc: "24/7 technical support, monitoring and maintenance. Your store keeps earning while you sleep, and someone is watching it."
      }
    ],
    
    // Services List Section
    servicesBadge: "Our Shopify Capabilities",
    servicesTitle: "Shopify Solutions Matched To Your Stage Of Growth",
    servicesDescription: "Whether you are opening your first store or scaling past your current platform, the build is shaped around where your business actually is.",
    servicesList: [
      {
        icon: ShoppingCart,
        title: "New Store Development",
        desc: "A complete Shopify store from scratch — brand-aligned theme, product architecture, payment setup and launch. Ideal for first-time sellers and D2C launches."
      },
      {
        icon: RefreshCw,
        title: "Platform Migration",
        desc: "Move to Shopify from WooCommerce, Magento, Wix or a custom system with products, customer accounts, order history and SEO equity intact."
      },
      {
        icon: Zap,
        title: "Store Redesign & CRO",
        desc: "Rebuild an underperforming store around speed, mobile usability and checkout flow — keeping your existing catalogue and rankings."
      },
      {
        icon: Award,
        title: "Shopify Plus & B2B",
        desc: "Wholesale portals, tiered pricing, multi-currency, custom checkout logic and ERP connections for higher-volume merchants."
      }
    ],
    
    // Process Section
    processBadge: "Process & Execution",
    processTitle: "Our Shopify Development Process",
    processDescription: "From catalogue planning to launch day, a structured six-step delivery with fixed checkpoints.",
    processSteps: [
      {
        step: "01",
        title: "Store Strategy & Catalogue Planning",
        desc: "Product structure, collections, customer journey and platform decisions mapped before any design work begins."
      },
      {
        step: "02",
        title: "UI/UX Design & Theme Mockups",
        desc: "Brand-aligned storefront design, reviewed and approved on desktop and mobile before build."
      },
      {
        step: "03",
        title: "Theme Development & Configuration",
        desc: "Custom Liquid theme coding, app integration, product upload and store configuration."
      },
      {
        step: "04",
        title: "Payments, Shipping & QA Testing",
        desc: "Payment gateways, shipping rules, tax settings and full checkout testing on real devices."
      },
      {
        step: "05",
        title: "Launch, Migration & Redirects",
        desc: "Domain connection, data migration, 301 redirects and go-live with rollback plan."
      },
      {
        step: "06",
        title: "Post-Launch Support & Optimisation",
        desc: "Ongoing maintenance, performance monitoring and conversion improvements."
      }
    ],
    
    // Capabilities Section
    stats: [
      { value: "250+", label: "Websites Delivered" },
      { value: "98%", label: "Client Satisfaction Rate" },
      { value: "< 2s", label: "Store Load Speeds" },
      { value: "24/7", label: "Post-Launch Support" }
    ],
    capabilitiesBadge: "Our Capabilities",
    capabilitiesTitle: "Store Performance, Target Sectors & Shopify Stack",
    capabilitiesDescription: "We build storefronts engineered for speed, mobile conversion and clean integration with the tools you already use.",
    capabilitiesIndustriesTitle: "Industries We Serve",
    capabilitiesIndustriesDescription: "We deliver tailored e-commerce solutions for a wide array of D2C, retail, and B2B sectors.",
    industries: [
      { name: "Fashion & Apparel", icon: ShoppingBag },
      { name: "Health & Wellness", icon: HeartPulse },
      { name: "Food & Beverage", icon: ShoppingCart },
      { name: "Home & Living", icon: Home },
      { name: "Beauty & Cosmetics", icon: Award },
      { name: "Electronics & Gadgets", icon: Cpu },
      { name: "Jewellery & Accessories", icon: Coins },
      { name: "Sports & Fitness", icon: Zap },
      { name: "B2B Wholesale", icon: Briefcase }
    ],
    capabilitiesTechTitle: "Shopify Tech Stack",
    capabilitiesTechDescription: "Modern technologies and integrations driving high-performance Shopify storefronts.",
    techTags: [
      { name: "Shopify", icon: ShoppingCart },
      { name: "Shopify Plus", icon: Award },
      { name: "Liquid", icon: Code },
      { name: "Hydrogen", icon: Layers },
      { name: "React", icon: Code },
      { name: "Next.js", icon: Globe },
      { name: "Tailwind CSS", icon: LayoutGrid },
      { name: "TypeScript", icon: Code },
      { name: "Node.js", icon: Server },
      { name: "Razorpay", icon: CreditCard },
      { name: "Stripe", icon: CreditCard },
      { name: "Klaviyo", icon: MessageSquare },
      { name: "Google Analytics 4", icon: LineChart },
      { name: "Meta Pixel", icon: MousePointer },
      { name: "Figma", icon: Settings }
    ],
    capabilitiesCTA: "Hire Our Shopify Experts",
    
    // Bottom Conversion CTA Section
    bottomCtaBadge: "Build Your Shopify Store",
    bottomCtaTitle: "Let's Launch A Store That Converts",
    bottomCtaDescription: "Set up a storefront your customers trust, a checkout that does not lose them, and integrations that save your team hours every week. Talk to our Shopify team about your catalogue and goals.",
    bottomCtaPrimaryText: "Request a Store Call",
    bottomCtaSecondaryText: "Get Development Estimate",
    
    // FAQ Section
    faqBadge: "FAQ SECTION",
    faqTitle: "Frequently Asked Questions",
    faqDescription: "Straight answers on Shopify builds, migration, timelines and ongoing support.",
    faqItems: [
      {
        q: "How much does Shopify store development cost in India?",
        a: "Shopify store development costs depend on whether you need a standard setup, custom Liquid theme, complex third-party app integrations, or custom B2B logic. A standard D2C store setup typically starts from ₹25,000–₹50,000, while custom themes, enterprise migrations, and Shopify Plus builds range higher based on catalogue complexity."
      },
      {
        q: "How long does it take to build a Shopify store?",
        a: "Most custom Shopify stores take between 2 to 5 weeks from initial design mockups to domain connection and launch. Platform migrations and Shopify Plus B2B builds with custom ERP integrations may take 6 to 10 weeks."
      },
      {
        q: "Can you migrate my existing store from WooCommerce or Magento to Shopify?",
        a: "Yes. We handle end-to-end migrations from WooCommerce, Magento, Wix, or custom carts to Shopify, preserving product catalogues, customer accounts, order histories, and SEO rankings."
      },
      {
        q: "Will I lose my Google rankings when migrating to Shopify?",
        a: "No. We map and implement 301 redirects for all legacy URLs, maintain meta structure, and preserve clean canonical tags to safeguard your search rankings during migration."
      },
      {
        q: "Do you build custom Shopify themes or use existing ones?",
        a: "We build hand-coded custom themes tailored specifically to your brand identity, as well as customize premium Shopify themes for faster deployment."
      },
      {
        q: "Which payment gateways can you integrate with Shopify in India?",
        a: "We configure and test all major Indian and global payment gateways including Razorpay, PayU, PhonePe, Cashfree, Stripe, PayPal, and Cash on Delivery (COD) verification workflows."
      },
      {
        q: "What is Shopify Plus and does my business need it?",
        a: "Shopify Plus is Shopify's enterprise tier designed for high-volume merchants processing large order volumes. It offers customized checkouts, lower transaction fees, dedicated B2B wholesale portals, and advanced automation."
      },
      {
        q: "Can Shopify handle B2B or wholesale pricing?",
        a: "Yes. We build custom B2B wholesale portals with custom tier pricing, bulk order forms, company profiles, and custom payment terms on Shopify."
      },
      {
        q: "Will my Shopify store work well on mobile?",
        a: "Absolutely. Over 70% of e-commerce traffic is mobile. All our Shopify builds are mobile-first, lightweight, and optimized for fast checkout on smartphones."
      },
      {
        q: "Can you connect Shopify to my ERP, CRM or inventory system?",
        a: "Yes. We build custom API connections and app integrations to sync Shopify with your ERP, CRM, warehouse management, and accounting tools."
      },
      {
        q: "Do you provide support and maintenance after launch?",
        a: "Yes. We offer 24/7 technical monitoring, security management, app updates, theme enhancements, and performance optimization post-launch."
      },
      {
        q: "Who owns the store and the code once the project is complete?",
        a: "You own 100% of your Shopify store, domain, assets, theme code, and data upon project completion and final sign-off."
      }
    ],
    
    // Final Banner
    finalBannerTitle: "Ready To Build Or Rebuild Your Shopify Store?",
    finalBannerDescription: "Partner with a Kolkata-based team delivering custom Shopify storefronts, migrations and Shopify Plus builds.",
    finalBannerCTA: "Book Your Free Strategy Call Today"
  },

  "wordpress-development": {
    slug: "wordpress-development",
    
    // Hero Section
    heroBadge: "Custom WordPress Websites Engineered For Speed & Security",
    heroTitlePre: "Custom WordPress Websites,",
    heroTitleAccent: "Engineered For Speed And Security",
    heroDescription: "We build WordPress sites and WooCommerce stores for businesses that need more than a template. Hand-coded themes, hardened security, sub-two-second load times — and a site you fully own and can edit yourself.",
    checklistItems: [
      "Custom WordPress Theme Development",
      "WooCommerce Store Development",
      "Website Migration to WordPress",
      "Speed & Security Optimisation",
      "Plugin & Integration Development",
      "Headless WordPress with Next.js"
    ],
    heroFormSourcePage: "WordPress Development",
    heroConsultationCTA: "Consult Our WordPress Experts",
    
    // Why Choose Us Section
    whyChooseBadge: "Why Businesses Choose SlingVerse",
    whyChooseTitle: "A WordPress Partner That Codes, Not Just Configures",
    whyChooseDescription: "Most WordPress work in India is template assembly. We write themes, harden security and tune performance — the parts that decide whether a site actually works.",
    whyChooseUsCards: [
      {
        icon: Code,
        title: "Custom Themes, Not Page Builders",
        desc: "We hand-code themes rather than stacking Elementor or Divi on a stock template. Fewer scripts, less bloat, and a site that stays fast as it grows."
      },
      {
        icon: Zap,
        title: "Built For Speed",
        desc: "WordPress is only as slow as its build. Optimised queries, lean asset loading, image compression and caching keep pages under two seconds."
      },
      {
        icon: ShieldCheck,
        title: "Security Hardened From Day One",
        desc: "Locked-down admin access, vetted plugins only, firewall rules, SSL and automated backups. Most WordPress breaches trace back to an abandoned plugin — we do not leave those behind."
      },
      {
        icon: Search,
        title: "SEO-Ready Structure",
        desc: "Clean semantic markup, schema, correct heading hierarchy, XML sitemaps and Core Web Vitals tuning built into the code rather than bolted on afterwards."
      },
      {
        icon: CheckCircle2,
        title: "You Own Everything",
        desc: "Your domain, your hosting, your database, your code. No proprietary lock-in and no dependency on us to make a routine content change."
      },
      {
        icon: LifeBuoy,
        title: "Managed Care After Launch",
        desc: "24/7 monitoring, plugin and core updates, backups and support. WordPress needs ongoing maintenance — we make sure it gets it."
      }
    ],
    
    // Services List Section
    servicesBadge: "Our WordPress Capabilities",
    servicesTitle: "WordPress Solutions For Every Stage Of Your Business",
    servicesDescription: "Whether you are building a first site, fixing an inherited one, or outgrowing your current setup, the approach is shaped around where you actually are.",
    servicesList: [
      {
        icon: Globe,
        title: "Custom Website Development",
        desc: "A complete WordPress site built from scratch — custom theme, content architecture, integrations and launch. Ideal for businesses that have outgrown templates."
      },
      {
        icon: ShoppingCart,
        title: "WooCommerce Store Development",
        desc: "Full e-commerce on WordPress: product catalogues, Indian payment gateways, shipping rules, tax configuration and inventory sync."
      },
      {
        icon: RefreshCw,
        title: "Redesign & Site Rescue",
        desc: "Slow, broken, outdated or compromised WordPress sites rebuilt properly — cleaned, hardened and re-tuned without losing your content or rankings."
      },
      {
        icon: Cpu,
        title: "Headless WordPress with Next.js",
        desc: "Keep WordPress as your content system while serving a React front end. Near-instant page loads with an editing experience your team already knows."
      }
    ],
    
    // Process Section
    processBadge: "Process & Execution",
    processTitle: "Our WordPress Development Process",
    processDescription: "From content planning to post-launch maintenance, a structured six-step delivery with approval checkpoints at each stage.",
    processSteps: [
      {
        step: "01",
        title: "Discovery & Content Architecture",
        desc: "Goals, page structure, content mapping and functionality requirements defined before design begins."
      },
      {
        step: "02",
        title: "UI/UX Design & Page Mockups",
        desc: "Brand-aligned designs reviewed and approved on desktop and mobile before a line of code is written."
      },
      {
        step: "03",
        title: "Custom Theme Development",
        desc: "Hand-coded theme, custom post types and fields, plugin selection and integration work."
      },
      {
        step: "04",
        title: "Content Migration & QA Testing",
        desc: "Content loaded, forms tested, cross-browser and device QA, accessibility and speed checks."
      },
      {
        step: "05",
        title: "Launch, Hardening & Redirects",
        desc: "Server setup, SSL, security hardening, 301 redirects and go-live with a rollback plan."
      },
      {
        step: "06",
        title: "Maintenance, Updates & Support",
        desc: "Core and plugin updates, backups, uptime monitoring and ongoing improvements."
      }
    ],
    
    // Capabilities Section
    stats: [
      { value: "250+", label: "Websites Delivered" },
      { value: "98%", label: "Client Satisfaction Rate" },
      { value: "< 2s", label: "Page Load Speeds" },
      { value: "24/7", label: "Security & Uptime Monitoring" }
    ],
    capabilitiesBadge: "Our Capabilities",
    capabilitiesTitle: "Site Performance, Target Sectors & WordPress Stack",
    capabilitiesDescription: "We build WordPress sites engineered for speed, search visibility and long-term maintainability.",
    capabilitiesIndustriesTitle: "Industries We Serve",
    capabilitiesIndustriesDescription: "Custom WordPress and WooCommerce solutions tailored for diverse business sectors.",
    industries: [
      { name: "Professional Services", icon: Briefcase },
      { name: "Healthcare & Clinics", icon: HeartPulse },
      { name: "Education & Institutes", icon: GraduationCap },
      { name: "Real Estate", icon: Home },
      { name: "Hospitality & Restaurants", icon: Hotel },
      { name: "Manufacturing & Industrial", icon: Factory },
      { name: "Media & Publishing", icon: FileText },
      { name: "Non-Profit & NGO", icon: Award },
      { name: "Local Retail & Services", icon: ShoppingCart }
    ],
    capabilitiesTechTitle: "WordPress Tech Stack",
    capabilitiesTechDescription: "Proven open-source tools, modern frameworks, and cloud security integrations.",
    techTags: [
      { name: "WordPress", icon: Globe },
      { name: "WooCommerce", icon: ShoppingCart },
      { name: "PHP", icon: Code },
      { name: "MySQL", icon: Database },
      { name: "Advanced Custom Fields", icon: Settings },
      { name: "Gutenberg", icon: LayoutGrid },
      { name: "WP REST API", icon: Link },
      { name: "Next.js (headless)", icon: Globe },
      { name: "React", icon: Code },
      { name: "Cloudflare", icon: Cloud },
      { name: "AWS", icon: Server },
      { name: "GitHub", icon: Terminal },
      { name: "Figma", icon: Settings },
      { name: "Yoast SEO", icon: Search },
      { name: "Razorpay", icon: CreditCard }
    ],
    capabilitiesCTA: "Hire Our WordPress Experts",
    
    // Bottom Conversion CTA Section
    bottomCtaBadge: "Build Your WordPress Website",
    bottomCtaTitle: "Let's Build A Site That Works As Hard As You Do",
    bottomCtaDescription: "A website that loads fast, ranks well, stays secure, and that your team can update without calling a developer. Talk to us about what your business actually needs.",
    bottomCtaPrimaryText: "Request a Website Call",
    bottomCtaSecondaryText: "Get Development Estimate",
    
    // FAQ Section
    faqBadge: "FAQ SECTION",
    faqTitle: "Frequently Asked Questions",
    faqDescription: "Straight answers on WordPress builds, security, maintenance, ownership and timelines.",
    faqItems: [
      {
        q: "How much does WordPress website development cost in India?",
        a: "WordPress development costs depend on scope, custom theme complexity, and feature set. Standard business websites start around ₹25,000–₹50,000, while custom themes, WooCommerce stores, and Headless Next.js integrations range higher based on custom requirements."
      },
      {
        q: "How long does it take to build a WordPress website?",
        a: "Most custom WordPress business websites take between 2 to 4 weeks. WooCommerce stores and complex custom applications usually take 4 to 8 weeks depending on content readiness and API requirements."
      },
      {
        q: "Do you build custom themes or use pre-built templates?",
        a: "We prioritize hand-coded custom WordPress themes for speed, security, and unique design. We also customize lightweight theme frameworks when speed to market is critical."
      },
      {
        q: "Is WordPress secure enough for a business website?",
        a: "Yes, when properly built and maintained. We harden WordPress security with custom database prefixes, disabled file editing, firewall integration, SSL, automated daily backups, and strict plugin security auditing."
      },
      {
        q: "Can you migrate my existing website to WordPress?",
        a: "Yes. We migrate websites from any platform (HTML, Wix, Squarespace, Joomla) into WordPress while keeping content, media, URL structures, and SEO authority intact."
      },
      {
        q: "Can you fix or redesign my existing WordPress site?",
        a: "Yes. We offer site rescue and redesign services to clean up slow code, remove malware, replace bloated page builders, and modernize outdated designs."
      },
      {
        q: "Do you build online stores with WooCommerce?",
        a: "Yes. WooCommerce is our primary e-commerce solution on WordPress, equipped with custom checkout flows, inventory management, shipping APIs, and payment gateway integrations."
      },
      {
        q: "What is headless WordPress and does my business need it?",
        a: "Headless WordPress uses WordPress as a backend content system while serving a ultra-fast Next.js/React frontend. It is ideal for high-traffic sites needing sub-second speeds and maximum security."
      },
      {
        q: "Will my WordPress site load quickly?",
        a: "Yes. We target sub-two-second load times by writing lean code, optimizing assets, leveraging server-level caching, and eliminating heavy page builders."
      },
      {
        q: "Do you provide ongoing maintenance and security updates?",
        a: "Yes. We provide comprehensive monthly maintenance packages covering core updates, plugin audits, automated offsite backups, and uptime monitoring."
      },
      {
        q: "Can I update the website content myself after launch?",
        a: "Yes. We build intuitive Gutenberg block structures and custom admin fields so your team can easily edit text, images, blog posts, and pages without code."
      },
      {
        q: "Who owns the website, hosting and code once the project is complete?",
        a: "You own 100% of your website code, database, domain, hosting access, and media assets upon project completion."
      }
    ],
    
    // Final Banner
    finalBannerTitle: "Ready To Build Or Rebuild Your WordPress Site?",
    finalBannerDescription: "Partner with a Kolkata-based team delivering custom WordPress themes, WooCommerce stores and headless builds.",
    finalBannerCTA: "Book Your Free Strategy Call Today"
  }
};
