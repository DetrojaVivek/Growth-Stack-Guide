import { Article } from './types';
import { getAllArticles as getAllTsxMetas } from './content-registry';
import { getGuideBySlugFromData } from '@/data/guides';
import { getTopicPillarBySlug } from '@/data/topics';

export function ensureContentDirectoryExists(): void {
  // Maintained for backward compatibility
}

export function getAllArticles(): Article[] {
  // 1. Convert TSX cornerstone articles into Article interface
  const tsxArticles: Article[] = getAllTsxMetas().map((meta) => {
    const pillar = getTopicPillarBySlug(meta.category);
    return {
      slug: meta.slug,
      frontmatter: {
        title: meta.title,
        description: meta.description,
        slug: meta.slug,
        date: meta.date,
        updated: meta.updatedAt,
        verifiedDate: meta.verifiedDate,
        author: meta.author,
        authorSlug: 'about',
        category: pillar?.title || meta.category,
        categorySlug: meta.category,
        tags: meta.tags,
        cover: meta.featuredImage || '/images/guides/freelance-client-onboarding-portal-crm.jpg',
        coverAlt: meta.title,
        featured: meta.depthLevel >= 4,
        readingTime: meta.readingTime,
        difficulty: meta.depthLevel <= 2 ? 'Beginner' : meta.depthLevel <= 4 ? 'Intermediate' : 'Advanced',
        contentFormat: meta.contentFormat,
        pricingStatus: meta.pricingStatus,
        handsOnStatus: meta.handsOnStatus,
      },
      content: meta.description,
    };
  });

  // Return canonical cornerstone blueprints sorted by date descending (newest first)
  return tsxArticles.sort(
    (a, b) => new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
  );
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const all = getAllArticles();
  const found = all.find((a) => a.slug === slug);
  if (found) return found;

  const legacy = getGuideBySlugFromData(slug);
  return legacy || null;
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  const all = getAllArticles();
  return all.filter((a) => a.frontmatter.categorySlug === categorySlug);
}

export function getRelatedArticles(currentSlug: string, categorySlug: string, limit = 3): Article[] {
  const all = getAllArticles();
  const sameCategory = all.filter(
    (a) => a.slug !== currentSlug && a.frontmatter.categorySlug === categorySlug
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = all.filter(
    (a) => a.slug !== currentSlug && a.frontmatter.categorySlug !== categorySlug
  );
  return [...sameCategory, ...others].slice(0, limit);
}
