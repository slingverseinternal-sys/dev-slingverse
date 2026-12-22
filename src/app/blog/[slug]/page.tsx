import React from 'react';
import { notFound } from 'next/navigation';
import { fetchStrapi } from '@/lib/api';
import { generateSeoMetadata } from '@/lib/seo';
import { defaultContent } from '@/data/defaultContent';
import BlogDetailsPage from '@/components/pages/BlogDetailsPage';
import { mergeBlogPosts } from '@/lib/blogPosts';

// Allow Next.js to revalidate the page every 24 hours.
export const revalidate = 86400;

// Only generate pages for existing blog slugs.
export const dynamicParams = false;

export async function generateStaticParams() {
  const globalData = await fetchStrapi('global-data') || {};
  const blogPosts = mergeBlogPosts(
    globalData.blogPosts,
    defaultContent.blogPosts
  );

  return blogPosts
    .filter(
      (post: any) =>
        typeof post.slug === 'string' && post.slug.length > 0
    )
    .map((post: any) => ({ slug: post.slug }));
}

interface BlogPostRouteProps {
  params: Promise<{ slug: string }>;
}

const siteUrl = 'https://www.slingverse.in';

const toAbsoluteUrl = (value?: string) => {
  if (!value) return `${siteUrl}/logo.svg`;

  return value.startsWith('http')
    ? value
    : `${siteUrl}${value.startsWith('/') ? value : `/${value}`}`;
};

const countWords = (content?: string) => {
  if (!content) return 0;

  return content
    .replace(/<[^>]*>/g, ' ')
    .replace(/&[a-z0-9#]+;/gi, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
};

export async function generateMetadata({
  params
}: BlogPostRouteProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const globalData = await fetchStrapi('global-data') || {};
  const blogPosts = mergeBlogPosts(
    globalData.blogPosts,
    defaultContent.blogPosts
  );

  const post = (
    blogPosts.find((p: any) => p.slug === slug) || {}
  ) as any;

  return generateSeoMetadata(
    `${post.title || 'Blog Article'} | SlingVerse Insights`,
    post.excerpt ||
      'Read this article from the engineering and design group at SlingVerse.',
    `/blog/${slug}`,
    post.seo
  );
}

export default async function BlogPostRoute({
  params
}: BlogPostRouteProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const globalData = await fetchStrapi('global-data') || {};
  const blogPosts = mergeBlogPosts(
    globalData.blogPosts,
    defaultContent.blogPosts
  );

  const post = blogPosts.find(
    (p: any) => p.slug === slug
  ) as any;

  if (!post) {
    notFound();
  }

  const canonicalUrl = `${siteUrl}/blog/${post.slug}`;

  const publishedDate = post.publishedDate
    ? `${post.publishedDate}T00:00:00Z`
    : undefined;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonicalUrl}#article`,
    "url": canonicalUrl,
    "headline": post.title,
    "description": post.excerpt,
    "image": {
      "@type": "ImageObject",
      "url": toAbsoluteUrl(post.image)
    },
    ...(publishedDate
      ? {
          "datePublished": publishedDate,
          "dateModified": publishedDate
        }
      : {}),
    "articleSection": post.category,
    "wordCount": countWords(post.content),
    "keywords": [
      post.category,
      "SlingVerse",
      "AI automation",
      "software development"
    ].filter(Boolean),
    "inLanguage": "en-IN",
    "isAccessibleForFree": true,
    "author": {
      "@type": "Person",
      "name": post.author?.name || "SlingVerse Team",
      "jobTitle": post.author?.role || "Technology Contributor",
      ...(post.author?.image
        ? { "image": toAbsoluteUrl(post.author.image) }
        : {}),
      ...(post.author?.bio
        ? { "description": post.author.bio }
        : {}),
      "worksFor": {
        "@id": `${siteUrl}/#organization`
      }
    },
    "publisher": {
      "@id": `${siteUrl}/#organization`,
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/logo.svg`
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonicalUrl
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
        "item": `${siteUrl}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": `${siteUrl}/blog`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": canonicalUrl
      }
    ]
  };

  const howToSchema = post.howToSteps?.length
    ? {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": post.title,
        "description": post.excerpt,
        "step": post.howToSteps.map(
          (
            step: { name: string; text: string },
            index: number
          ) => ({
            "@type": "HowToStep",
            "position": index + 1,
            "name": step.name,
            "text": step.text
          })
        )
      }
    : null;

  const faqSchema = post.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": post.faqs.map(
          (faq: { q: string; a: string }) => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.a
            }
          })
        )
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema)
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema)
        }}
      />

      {howToSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(howToSchema)
          }}
        />
      )}

      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema)
          }}
        />
      )}

      <BlogDetailsPage post={post} />
    </>
  );
}
