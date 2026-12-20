import type { MetadataRoute } from 'next';
import { getAllArticles } from '@/lib/content';
import { getAllTopicPillars } from '@/lib/topics';
import { getAllProducts } from '@/data/products';
import { getAllResources } from '@/data/resources';
import { getAllTools } from '@/data/tools';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://growthstackguide.com';
  const articles = getAllArticles();

  const latestArticleDate = articles.reduce((latest, article) => {
    const candidate = new Date(article.frontmatter.updated || article.frontmatter.date);
    return candidate > latest ? candidate : latest;
  }, new Date('2026-10-01'));

  const getPillarLastModified = (slug: string): Date => {
    const pillarArticles = articles.filter((a) => a.frontmatter.categorySlug === slug);
    if (pillarArticles.length === 0) return new Date('2026-12-20');
    return pillarArticles.reduce((latest, article) => {
      const candidate = new Date(article.frontmatter.updated || article.frontmatter.date);
      return candidate > latest ? candidate : latest;
    }, new Date('2026-10-01'));
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: latestArticleDate, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/blog/`, lastModified: latestArticleDate, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/topics/`, lastModified: latestArticleDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/resources/`, lastModified: new Date('2026-11-15'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/products/`, lastModified: new Date('2026-11-15'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/tools/`, lastModified: new Date('2026-12-20'), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/about/`, lastModified: new Date('2026-12-20'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/privacy/`, lastModified: new Date('2026-10-01'), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/terms/`, lastModified: new Date('2026-10-01'), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/affiliate-disclosure/`, lastModified: new Date('2026-12-20'), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/editorial-policy/`, lastModified: new Date('2026-12-20'), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact/`, lastModified: new Date('2026-10-01'), changeFrequency: 'monthly', priority: 0.6 },
  ];

  const pillarRoutes: MetadataRoute.Sitemap = getAllTopicPillars().map((p) => ({
    url: `${baseUrl}/topics/${p.slug}/`,
    lastModified: getPillarLastModified(p.slug),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${baseUrl}/blog/${a.slug}/`,
    lastModified: new Date(a.frontmatter.updated || a.frontmatter.date),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = getAllProducts().map((p) => ({
    url: `${baseUrl}/products/${p.slug}/`,
    lastModified: new Date('2026-11-15'),
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  const resourceRoutes: MetadataRoute.Sitemap = getAllResources().map((r) => ({
    url: `${baseUrl}/resources/${r.slug}/`,
    lastModified: new Date('2026-11-15'),
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  const toolRoutes: MetadataRoute.Sitemap = getAllTools().map((t) => ({
    url: `${baseUrl}/tools/${t.slug}/`,
    lastModified: new Date('2026-12-20'),
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...pillarRoutes,
    ...articleRoutes,
    ...productRoutes,
    ...resourceRoutes,
    ...toolRoutes,
  ];
}
