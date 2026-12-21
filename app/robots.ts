import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/search/', '/search'],
      },
      {
        userAgent: [
          'Pinterestbot',
          'OAI-SearchBot',
          'GPTBot',
          'ClaudeBot',
          'PerplexityBot',
          'Google-Extended',
        ],
        allow: '/',
        disallow: ['/search/', '/search'],
      },
    ],
    sitemap: 'https://growthstackguide.com/sitemap.xml',
  };
}
