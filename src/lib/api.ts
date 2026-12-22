import { defaultContent } from '@/data/defaultContent';

const PUBLIC_URL = 'https://www.slingverse.in';

/**
 * Gets the active public website URL.
 */
export function getPublicCmsUrl(): string {
  return PUBLIC_URL;
}

/**
 * Returns content from the local content store.
 * Maintains compatibility with the previous Strapi API contract.
 */
export async function fetchStrapi(
  endpoint: string,
  _query: Record<string, string> = {},
  _options: RequestInit = {}
) {
  switch (endpoint) {
    case 'global-data':
      return defaultContent;

    default:
      return defaultContent;
  }
}

/**
 * Resolves image and media URLs.
 */
export function getStrapiMediaUrl(
  url: string | null
): string | null {
  if (!url) return null;

  // Preserve absolute URLs and data URLs.
  if (/^(https?:\/\/|data:|blob:)/i.test(url)) {
    return url;
  }

  // Preserve root-relative paths.
  if (url.startsWith('/')) {
    return url;
  }

  // Resolve relative media paths.
  return `${PUBLIC_URL}/${url.replace(/^\/+/, '')}`;
}
