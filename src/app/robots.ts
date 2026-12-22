import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const isNonProduction =
    process.env.VERCEL_ENV === 'preview' ||
    process.env.VERCEL_ENV === 'development' ||
    process.env.NEXT_PUBLIC_SITE_URL?.includes('dev.slingverse.in');

  if (isNonProduction) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: [
      // General search engine crawlers
      {
        userAgent: '*',
        allow: '/',
        disallow: '/api/',
      },

      // Explicit OpenAI search crawler permission
      {
        userAgent: 'OAI-SearchBot',
        allow: '/',
      },

      // Existing AI crawler permissions
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'Claude-Web',
          'ClaudeBot',
          'PerplexityBot',
          'Google-Extended',
          'anthropic-ai',
          'Bingbot',
        ],
        allow: '/',
      },
    ],
    sitemap: 'https://www.slingverse.in/sitemap.xml',
  };
}
