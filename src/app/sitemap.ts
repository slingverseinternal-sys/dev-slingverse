import { existsSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import type { MetadataRoute } from 'next';

import { fetchStrapi } from '@/lib/api';
import { defaultContent } from '@/data/defaultContent';
import { cmsContent } from '@/data/cmsContent';
import { mergeBlogPosts } from '@/lib/blogPosts';
import { getCaseStudySlug } from '@/lib/caseStudyUrls';

const SITE_URL = 'https://www.slingverse.in';

/**
 * Discover static routes inside src/app.
 */
function discoverStaticRoutes(): string[] {
  const appDirectory = path.join(process.cwd(), 'src/app');

  if (!existsSync(appDirectory)) {
    return [];
  }

  const routes: string[] = [];

  function scan(directory: string, segments: string[] = []) {
    const entries = readdirSync(directory, {
      withFileTypes: true,
    });

    if (
      entries.some(
        (entry) =>
          entry.isFile() &&
          /^page\.(tsx|ts|jsx|js)$/.test(entry.name)
      )
    ) {
      routes.push(
        segments.length ? `/${segments.join('/')}` : '/'
      );
    }

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;

      // Ignore private folders and parallel routes.
      if (
        entry.name.startsWith('_') ||
        entry.name.startsWith('@')
      ) {
        continue;
      }

      // Dynamic routes are handled by content collections.
      if (
        entry.name.includes('[') ||
        entry.name.includes(']')
      ) {
        continue;
      }

      // Ignore route groups in the public URL.
      const isRouteGroup =
        entry.name.startsWith('(') &&
        entry.name.endsWith(')');

      scan(
        path.join(directory, entry.name),
        isRouteGroup
          ? segments
          : [...segments, entry.name]
      );
    }
  }

  scan(appDirectory);

  return [...new Set(routes)];
}

/**
 * Find the actual page file for a static route.
 * Its filesystem modification time is used as a fallback.
 */
function getStaticPageDates(): Map<string, Date> {
  const appDirectory = path.join(process.cwd(), 'src/app');
  const dates = new Map<string, Date>();

  if (!existsSync(appDirectory)) {
    return dates;
  }

  function scan(directory: string, segments: string[] = []) {
    const entries = readdirSync(directory, {
      withFileTypes: true,
    });

    const pageFile = entries.find(
      (entry) =>
        entry.isFile() &&
        /^page\.(tsx|ts|jsx|js)$/.test(entry.name)
    );

    if (pageFile) {
      const route = segments.length
        ? `/${segments.join('/')}`
        : '/';

      const filePath = path.join(directory, pageFile.name);
      const modifiedAt = statSync(filePath).mtime;

      dates.set(route, modifiedAt);
    }

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;

      if (
        entry.name.startsWith('_') ||
        entry.name.startsWith('@') ||
        entry.name.includes('[') ||
        entry.name.includes(']')
      ) {
        continue;
      }

      const isRouteGroup =
        entry.name.startsWith('(') &&
        entry.name.endsWith(')');

      scan(
        path.join(directory, entry.name),
        isRouteGroup
          ? segments
          : [...segments, entry.name]
      );
    }
  }

  scan(appDirectory);

  return dates;
}

/**
 * Return a valid content modification date when available.
 * Do not substitute today's date for missing content dates.
 */
function getContentModifiedDate(item: any): Date | undefined {
  const value =
    item?.updatedAt ||
    item?.modifiedAt ||
    item?.lastModified;

  if (!value) {
    return undefined;
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? undefined
    : date;
}

/**
 * Generate the sitemap.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = discoverStaticRoutes();
  const staticPageDates = getStaticPageDates();

  // Get the latest available content.
  let globalData: any = {};

  try {
    globalData = (await fetchStrapi('global-data')) || {};
  } catch (error) {
    console.error('Sitemap: Could not fetch global content:', error);
  }

  const sitemapEntries: MetadataRoute.Sitemap = [];

  // Track URLs to prevent duplicate sitemap entries.
  const addedUrls = new Set<string>();

  function addUrl(
    route: string,
    lastModified?: Date
  ) {
    const normalizedRoute =
      route === '/' ? '/' : `/${route.replace(/^\/+|\/+$/g, '')}`;

    const url = `${SITE_URL}${normalizedRoute}`;

    if (addedUrls.has(url)) {
      return;
    }

    addedUrls.add(url);

    sitemapEntries.push({
      url,
      ...(lastModified ? { lastModified } : {}),
    });
  }

  // 1. Add automatically discovered static pages.
  for (const route of staticRoutes) {
    addUrl(route, staticPageDates.get(route));
  }

  // 2. Add dynamic blog posts.
  try {
    const blogPosts = mergeBlogPosts(
      globalData.blogPosts || [],
      defaultContent.blogPosts || []
    );

    for (const post of blogPosts || []) {
      if (!post?.slug) continue;

      const lastModified = getContentModifiedDate(post);

      addUrl(
        `/blog/${post.slug}`,
        lastModified
      );
    }
  } catch (error) {
    console.error('Sitemap: Could not add blog posts:', error);
  }

  // 3. Add dynamic case studies.
  try {
    const caseStudiesPage =
      globalData.caseStudiesPage ||
      cmsContent.caseStudiesPage;

    const caseStudies = caseStudiesPage?.list || [];

    for (const caseStudy of caseStudies) {
      if (!caseStudy?.title) continue;

      const slug = getCaseStudySlug(caseStudy);

      if (!slug) continue;

      const lastModified = getContentModifiedDate(caseStudy);

      addUrl(
        `/case-study/${slug}`,
        lastModified
      );
    }
  } catch (error) {
    console.error('Sitemap: Could not add case studies:', error);
  }

  return sitemapEntries;
}

