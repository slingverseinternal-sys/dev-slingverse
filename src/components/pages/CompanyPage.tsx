"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  Compass,
  Mail,
  Target,
} from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { companyFaqs } from "@/data/companyFaqs";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { ProposalForm } from "@/components/ui/ProposalForm";
import { Button } from "../ui/Button";
import { AboutVideoSection } from "@/components/ui/AboutVideoSection";

interface CoreValue {
  iconName: string;
  title: string;
  color: "accent" | "accent-blue";
  desc: string;
}

interface TeamMember {
  name: string;
  role: string;
  image?: string;
  initials?: string;
  linkedin?: string;
  bio?: string;
  skills?: string[];
}

interface CompanyPageData {
  hero: {
    image: string;
    headlinePrefix: string;
    headlineHighlighted: string;
    headlineSuffix: string;
    description: string;
  };
  vision: { title: string; desc: string };
  mission: { title: string; desc: string };
  valuesSection: {
    badge: string;
    title: string;
    description?: string;
    list: CoreValue[];
  };
  teamSection: {
    badge?: string;
    title: string;
    desc?: string;
    members: TeamMember[];
  };
  bentoGallery: { badge?: string; title: string };
}

interface CompanyPageProps {
  data?: CompanyPageData;
}

const highlightStats = [
  { value: "150+", label: "Systems deployed" },
  { value: "99.99%", label: "Active SLA uptime" },
  { value: "20+", label: "Enterprise partners" },
  { value: "24/7", label: "Operations telemetry" },
];

const certificateCategories = [
  {
    name: "Project management & methodology",
    items: [
      { title: "Certified ScrumMaster (CSM)", issuer: "Scrum Alliance", icon: "/logos/scrumalliance.svg" },
      { title: "Professional Scrum Master (PSM)", issuer: "Scrum.org", icon: "/logos/scrumorg.svg" },
      { title: "Project Management Professional (PMP)", issuer: "Project Management Institute", icon: "/logos/pmi.svg" },
      { title: "SAFe Agilist", issuer: "Scaled Agile Academy", icon: "/logos/safe.svg" },
      { title: "PRINCE2 Practitioner", issuer: "AXELOS / PeopleCert", icon: "/logos/prince2.svg" },
    ],
  },
  {
    name: "Cloud infrastructure & engineering",
    items: [
      { title: "AWS Solutions Architect", issuer: "Amazon Web Services", icon: "/logos/aws.svg" },
      { title: "AWS Certified Developer", issuer: "Amazon Web Services", icon: "/logos/aws.svg" },
      { title: "Azure Developer Associate", issuer: "Microsoft Azure", icon: "/logos/azure.svg" },
      { title: "Azure Solutions Architect Expert", issuer: "Microsoft Azure", icon: "/logos/azure.svg" },
      { title: "Professional Cloud Architect", issuer: "Google Cloud", icon: "/logos/gcp.svg" },
      { title: "Professional Data Engineer", issuer: "Google Cloud", icon: "/logos/gcp.svg" },
    ],
  },
  {
    name: "Software engineering & security",
    items: [
      { title: "Certified Software Development Professional", issuer: "IEEE Computer Society", icon: "/logos/ieee.svg" },
      { title: "CISSP", issuer: "(ISC)²", icon: "/logos/isc2.svg" },
      { title: "Java SE Developer", issuer: "Oracle Corporation", icon: "/logos/oracle.svg" },
    ],
  },
];

const CompanyPage: React.FC<CompanyPageProps> = ({ data }) => {
  if (!data) {
    return (
      <div className="px-6 pt-32 text-center font-sans text-lg text-slate-300">
        Connecting to database/CMS…
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent pt-24 font-sans text-slate-100">
      <div className="pointer-events-none absolute left-1/4 top-24 -z-10 h-[32rem] w-[32rem] rounded-full bg-accent/5 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-[45rem] -z-10 h-[34rem] w-[34rem] rounded-full bg-accent-blue/5 blur-[120px]" />
      <section className="relative overflow-hidden border-b border-white/10 py-16 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="mb-5 text-sm font-semibold text-accent-blue">About SlingVerse Technology</p>
            <h1 className="max-w-4xl text-balance font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              {data.hero.headlinePrefix}
              <span className="text-accent">{data.hero.headlineHighlighted}</span>
              {data.hero.headlineSuffix}
            </h1>
            <p className="mt-6 max-w-[65ch] text-pretty text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              {data.hero.description} We design compliant databases, connect complex APIs, and test every system for reliable day-to-day operation.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button as={Link} href="/contact" variant="primary" size="lg" className="w-full gap-2 rounded-2xl sm:w-auto">
                Schedule consultation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                onClick={() => document.getElementById("principles-section")?.scrollIntoView({ behavior: "smooth" })}
                variant="secondary"
                size="lg"
                className="w-full rounded-2xl sm:w-auto"
              >
                Learn our principles
              </Button>
            </div>
          </div>

          <div className="relative min-h-[21rem] overflow-hidden rounded-2xl lg:col-span-5 lg:min-h-[29rem]">
            <Image
              src={data.hero.image}
              alt="SlingVerse team collaborating on a digital product"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <p className="absolute bottom-5 left-5 rounded-lg bg-white/90 px-3 py-2 text-sm font-semibold text-slate-900">
              Kolkata · India · Worldwide delivery
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Company performance" className="border-b border-white/10 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-6">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {highlightStats.map((stat) => (
              <div key={stat.label} className="border-t border-white/10 pt-4">
                <dt className="text-sm font-medium text-slate-300">{stat.label}</dt>
                <dd className="mt-2 font-display text-3xl font-extrabold tabular-nums text-accent sm:text-4xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-white/10 py-16 sm:py-20 lg:py-24 relative overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 -z-10 h-72 w-72 rounded-full bg-accent-blue/5 blur-[80px]" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-semibold uppercase tracking-widest text-accent-blue">What guides the company</p>
              <h2 className="text-balance font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
                From static CRUD to <span className="text-accent">proactive intelligence</span>
              </h2>
              <p className="text-base leading-7 text-slate-400 max-w-md">
                We structure customized software ecosystems that integrate natural language AI, real-time edge processing, and ultra-scalable applications under absolute security metrics.
              </p>
            </div>
            <div className="lg:col-span-7 space-y-12">
              <div className="relative pl-6 border-l-2 border-accent-blue">
                <div className="flex items-center gap-3 mb-3">
                  <Compass className="h-6 w-6 text-accent-blue" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white">{data.vision.title}</h3>
                </div>
                <p className="text-base leading-7 text-slate-300">{data.vision.desc}</p>
              </div>
              <div className="relative pl-6 border-l-2 border-accent">
                <div className="flex items-center gap-3 mb-3">
                  <Target className="h-6 w-6 text-accent" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white">{data.mission.title}</h3>
                </div>
                <p className="text-base leading-7 text-slate-300">{data.mission.desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="principles-section" className="scroll-mt-28 border-b border-white/10 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-semibold text-accent">{data.valuesSection.badge}</p>
            <h2 className="text-balance font-display text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-5xl">
              {data.valuesSection.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-7 text-slate-300">
              {data.valuesSection.description ?? "The non-negotiables behind every commit, design decision, and partnership at SlingVerse."}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data.valuesSection.list.map((value) => (
              <article key={value.title} className="glow-border group rounded-2xl border border-white/10 bg-slate-950/40 p-7 backdrop-blur-md shadow-2xl shadow-black/60 transition-colors duration-300 hover:border-accent/30 hover:bg-slate-950/60 sm:p-8">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${value.color === "accent" ? "bg-accent/10 text-accent" : "bg-accent-blue/10 text-accent-blue"}`}>
                  <DynamicIcon name={value.iconName} className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-balance font-display text-xl font-bold tracking-tight text-white">{value.title}</h3>
                <p className="mt-3 text-pretty text-base leading-7 text-slate-300">{value.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      

      <AboutVideoSection />

      

      <section className="border-b border-white/10 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-semibold text-accent-blue">Technical credentials</p>
            <h2 className="text-balance font-display text-3xl font-extrabold tracking-[-0.025em] text-white sm:text-4xl lg:text-5xl">
              Verified across delivery, cloud, and security
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300">
              The team maintains practical certifications across the disciplines required to design, ship, and operate production systems.
            </p>
          </div>

          <div className="space-y-12">
            {certificateCategories.map((category) => (
              <div key={category.name} className="glow-border rounded-2xl border border-white/10 bg-slate-950/40 p-6 backdrop-blur-md shadow-2xl shadow-black/60 sm:p-8">
                <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                  <h3 className="font-display text-xl font-bold text-white">{category.name}</h3>
                  <span className="shrink-0 text-sm font-medium text-slate-400">{category.items.length} items</span>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {category.items.map((item) => (
                    <li key={`${item.title}-${item.issuer}`} className="group flex min-h-20 items-center gap-4 rounded-xl border border-white/5 bg-slate-900/40 p-4 transition-all hover:border-accent/20 hover:bg-slate-900/80">
                      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-900/50 p-1.5 shadow-md transition-transform group-hover:scale-105 border border-white/5">
                        {item.icon ? (
                          <div className="h-full w-full rounded bg-white p-0.5 flex items-center justify-center">
                            <img src={item.icon} alt={item.issuer} className="h-full w-full object-contain" />
                          </div>
                        ) : (
                          <span className="font-display text-xl font-bold text-accent">{item.issuer.charAt(0)}</span>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-semibold leading-5 text-slate-100 group-hover:text-white transition-colors">{item.title}</p>
                        <p className="mt-1 text-sm leading-5 text-slate-400">{item.issuer}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="company-contact" className="relative overflow-hidden py-20 md:py-24">
        <div className="absolute left-0 top-1/3 -z-10 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-accent-blue/5 blur-3xl" />

        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
            <h2 className="text-balance font-display text-3xl font-extrabold leading-tight text-white md:text-5xl">
              Start Your Project <span className="text-accent">today</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-slate-300 md:text-lg">
              Review how we work, then share your requirements directly with our engineering team.
            </p>
          </div>

          <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
            <div className="h-full rounded-2xl border border-white/10 bg-slate-950/40 p-6 md:p-8">
              <div className="mb-7">
                <h3 className="font-display text-2xl font-extrabold text-white">
                  Company <span className="text-accent">FAQs</span>
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Clear answers about delivery, ownership, support, and working with SlingVerse.
                </p>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {companyFaqs.slice(0, 6).map((item, index) => (
                  <details key={item.question} className="group" open={index === 0}>
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                      <span className="font-semibold leading-6 text-slate-100">{item.question}</span>
                      <ChevronDown className="h-5 w-5 shrink-0 text-accent transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <p className="pb-5 pr-9 text-sm leading-6 text-slate-300">{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>

            <div className="min-w-0">
              <ProposalForm
                id="company-contact-form"
                sourcePage="About Page"
                variant="large"
                isOneStep
                title={<>Tell us about your <span className="text-accent">project</span></>}
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default CompanyPage;
