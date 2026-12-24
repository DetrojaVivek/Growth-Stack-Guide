import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/llms.txt', '/llms-full.txt', '/feed.xml'],
        disallow: ['/search/', '/search'],
      },
      {
        userAgent: [
          'Bingbot',
          'DuckDuckBot',
          'Pinterestbot',
          'OAI-SearchBot',
          'GPTBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-User',
          'Claude-SearchBot',
          'PerplexityBot',
          'Google-Extended',
          'Applebot-Extended',
          'Amazonbot',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt', '/feed.xml'],
        disallow: ['/search/', '/search'],
      },
    ],
    sitemap: 'https://growthstackguide.com/sitemap.xml',
  };
}
