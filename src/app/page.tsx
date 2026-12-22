import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import Industries from '@/components/sections/Industries';
import TechStack from '@/components/sections/TechStack';
import CaseStudies from '@/components/sections/CaseStudies';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';
import { fetchStrapi } from '@/lib/api';
import { generateSeoMetadata } from '@/lib/seo';
import { cmsContent } from '@/data/cmsContent';
import { industryEntities, peopleAlsoAsk, technologyEntities } from '@/data/content/answerEngine';

// export const dynamic = 'force-dynamic';
export const revalidate = 86400;

export async function generateMetadata() {
  const gd = await fetchStrapi('global-data') || {};
  const title = 'SlingVerse | AI Automation & Software Development';
  const description = 'SlingVerse builds AI automation and custom software for B2B enterprises. Reduce costs by 40%. Book a free discovery call.';

  return generateSeoMetadata(
    title,
    description,
    '/',
    {
      ...gd.homepageSeo,
      metaTitle: title,
      metaDescription: description,
    }
  );
}

export default async function Home() {
  // Single auth-free request returns ALL page data from the CMS database
  const gd = await fetchStrapi('global-data') || {};
  const testimonialList = (gd.testimonials || cmsContent.testimonials).list || [];
  const averageRating = testimonialList.length
    ? testimonialList.reduce((total: number, testimonial: { rating?: number }) => total + (testimonial.rating || 5), 0) / testimonialList.length
    : 0;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "SlingVerse Technology Pvt Ltd",
    "url": "https://www.slingverse.in",
    "telephone": "+91-7044399907",
    "description": "AI automation, software development, web development, app development, and digital marketing company serving businesses in India and global markets.",
    "areaServed": [
      "India",
      "Kolkata",
      "Bangalore",
      "Mumbai",
      "Delhi",
      "Hyderabad",
      "Pune"
    ],
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What does SlingVerse Technology Pvt Ltd do?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "SlingVerse Technology Pvt Ltd provides AI automation, custom software development, website development, mobile app development, CRM automation, ERP automation, and digital marketing services for businesses in India and global markets."
        }
      },
      {
        "@type": "Question",
        "name": "Does SlingVerse provide AI automation services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. SlingVerse provides AI automation services for customer support, lead management, CRM workflows, business operations, reporting, and sales process automation."
        }
      },
      {
        "@type": "Question",
        "name": "Can SlingVerse build custom software for businesses?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. SlingVerse designs and builds scalable custom software, private APIs, database architectures, and tailored business platforms to eliminate subscription overhead and operational bottlenecks."
        }
      },
      {
        "@type": "Question",
        "name": "Does SlingVerse develop websites and mobile apps?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. SlingVerse builds responsive business websites, e-commerce stores, custom WordPress sites, Next.js web applications, and cross-platform mobile apps for iOS and Android using React Native and Flutter."
        }
      },
      {
        "@type": "Question",
        "name": "Does SlingVerse provide digital marketing services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. SlingVerse Technology Pvt Ltd provides SEO, Google Ads, Meta Ads, B2B lead generation, attribution setup, and conversion-focused digital marketing campaigns to scale sales."
        }
      },
      {
        "@type": "Question",
        "name": "Does SlingVerse work with clients outside India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. SlingVerse serves a diverse range of global clients, delivering secure, scalable, and high-performance custom software, AI automation, and digital products to businesses in the US, UK, Australia, Europe, and the Middle East."
        }
      }
    ].concat(peopleAlsoAsk.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    })))
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How SlingVerse delivers custom software and AI automation projects",
    "description": "SlingVerse uses a four-step delivery workflow to discover the business problem, prototype the right solution, build the production system, and deploy it with ongoing support.",
    "totalTime": "P6W",
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": "Discovery",
        "text": "Map business goals, operational workflows, user roles, integrations, data sources, and measurable success criteria."
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": "Prototype",
        "text": "Create high-fidelity interface flows and technical architecture so stakeholders can validate the product before full development."
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": "Develop",
        "text": "Build the web, mobile, automation, CRM, ERP, or backend system with secure APIs, databases, and scalable cloud infrastructure."
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": "Deploy",
        "text": "Launch the product, configure analytics and monitoring, train the team, and support future optimization."
      }
    ]
  };

  const speakableSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.slingverse.in/#webpage",
    "url": "https://www.slingverse.in",
    "name": "SlingVerse Technology Pvt Ltd",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": [
        "#home h1",
        "#home p",
        "#homepage-answer-summary"
      ]
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.slingverse.in/"
      }
    ]
  };

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "SlingVerse client testimonials",
    "itemListElement": (cmsContent.testimonials.list || []).map((testimonial, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": testimonial.name,
          "jobTitle": testimonial.title,
          "worksFor": {
            "@type": "Organization",
            "name": testimonial.company
          }
        },
        "reviewBody": testimonial.quote,
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": testimonial.rating || 5,
          "bestRating": 5,
          "worstRating": 1
        },
        "itemReviewed": {
          "@id": "https://www.slingverse.in/#organization"
        }
      }
    }))
  };

  const aggregateRatingSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.slingverse.in/#organization",
    "name": "SlingVerse",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": Number(averageRating.toFixed(1)),
      "ratingCount": testimonialList.length,
      "reviewCount": testimonialList.length,
      "bestRating": 5,
      "worstRating": 1
    }
  };

  const entityGraphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Thing",
        "@id": "https://www.slingverse.in/#brand-disambiguation",
        "name": "SlingVerse",
        "description": "SlingVerse is a technology company in Kolkata, India. It is distinct from similarly named scheduling, media, or streaming brands that use the word Sling.",
        "sameAs": "https://www.slingverse.in"
      },
      ...technologyEntities.map((entity) => ({
        "@type": "DefinedTerm",
        "name": entity.name,
        "sameAs": entity.sameAs,
        "inDefinedTermSet": "https://www.wikidata.org"
      })),
      ...industryEntities.map((entity) => ({
        "@type": "DefinedTerm",
        "name": entity.name,
        "sameAs": entity.sameAs,
        "inDefinedTermSet": "https://www.wikidata.org"
      }))
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateRatingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(entityGraphSchema) }}
      />
      <Hero heroData={gd.hero || cmsContent.hero} />
      <Services data={gd.services || cmsContent.services} />
      <TechStack data={gd.techStack || cmsContent.techStack} />
      <Industries data={gd.industries || cmsContent.industries} />
      <CaseStudies data={gd.caseStudiesPage || cmsContent.caseStudiesPage} />
      <Testimonials data={gd.testimonials || cmsContent.testimonials} />
      <Contact data={gd.contact || cmsContent.contact} faqData={gd.faq || cmsContent.faq} />
    </>
  );
}
