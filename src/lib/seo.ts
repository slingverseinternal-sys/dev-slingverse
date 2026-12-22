import { Metadata } from 'next';

const SITE_URL = 'https://www.slingverse.in';

export interface StrapiSeoData {
  metaTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string | { url: string };
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string | { url: string };
  robotsIndex?: boolean;
  robotsFollow?: boolean;
}

/**
 * Highly optimized SEO & GEO metadata builder for Next.js routes.
 * Supports CMS fields dynamically with robust, semantic fallback policies.
 */
export function generateSeoMetadata(
  fallbackTitle: string,
  fallbackDescription: string,
  slugPath: string,
  cmsSeo?: StrapiSeoData
): Metadata {
  const robotsIndex = cmsSeo?.robotsIndex !== false;
  const robotsFollow = cmsSeo?.robotsFollow !== false;

  const title = cmsSeo?.metaTitle || fallbackTitle;
  const description = cmsSeo?.metaDescription || fallbackDescription;
  // Canonicals must remain self-referencing after route migrations. In
  // particular, do not allow stale CMS canonical values to point a migrated
  // page back at its former URL.
  // const canonical = new URL(slugPath, SITE_URL).toString();
  const normalizedPath =
  slugPath === '/'
    ? '/'
    : `/${slugPath.replace(/^\/+|\/+$/g, '')}`;

const canonical = new URL(normalizedPath, SITE_URL).toString();

  const ogTitle = cmsSeo?.ogTitle || title;
  const ogDescription = cmsSeo?.ogDescription || description;
  const ogImageUrl = typeof cmsSeo?.ogImage === 'string'
    ? cmsSeo.ogImage
    : (cmsSeo?.ogImage as any)?.url || `${SITE_URL}/og-image.jpg`;

  const twitterTitle = cmsSeo?.twitterTitle || ogTitle;
  const twitterDescription = cmsSeo?.twitterDescription || ogDescription;
  const twitterImageUrl = typeof cmsSeo?.twitterImage === 'string'
    ? cmsSeo.twitterImage
    : (cmsSeo?.twitterImage as any)?.url || ogImageUrl;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: {
      index: robotsIndex,
      follow: robotsFollow,
      googleBot: {
        index: robotsIndex,
        follow: robotsFollow,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      siteName: 'SlingVerse',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: twitterTitle,
      description: twitterDescription,
      images: [twitterImageUrl],
    },
  };
}
