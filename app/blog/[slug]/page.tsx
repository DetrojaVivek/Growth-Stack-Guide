import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getArticleBySlug as getTsxArticleBySlug,
  getAllRegisteredSlugs,
  getRelatedArticles as getTsxRelatedArticles,
} from '@/lib/content-registry';
import {
  getAllArticles as getAllLegacyArticles,
  getArticleBySlug as getLegacyArticleBySlug,
  getRelatedArticles as getLegacyRelatedArticles,
} from '@/lib/content';
import ArticleHeader from '@/components/ArticleHeader';
import JsonLd from '@/components/JsonLd';
import BlogCard from '@/components/BlogCard';
import Callout from '@/components/Callout';
import GuideRenderer from '@/components/guides/GuideRenderer';
import { getTopicPillarBySlug } from '@/data/topics';
import type { TopicPillarSlug } from '@/lib/types';
import { Clock, Calendar, ShieldCheck, ArrowRight, Info } from 'lucide-react';

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const tsxSlugs = getAllRegisteredSlugs();
  const legacyArticles = getAllLegacyArticles();
  const legacySlugs = legacyArticles.map((a) => a.slug);
  const allSlugs = Array.from(new Set([...tsxSlugs, ...legacySlugs]));

  return allSlugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const tsxArticle = getTsxArticleBySlug(params.slug);
  if (tsxArticle) {
    const { meta } = tsxArticle;
    const imageUrl = meta.featuredImage
      ? (meta.featuredImage.startsWith('http') ? meta.featuredImage : `https://growthstackguide.com${meta.featuredImage}`)
      : 'https://growthstackguide.com/images/guides/freelance-client-onboarding-portal-crm.jpg';

    return {
      title: meta.title,
      description: meta.description,
      keywords: meta.tags,
      alternates: {
        canonical: `/blog/${params.slug}/`,
      },
      openGraph: {
        title: meta.title,
        description: meta.description,
        url: `https://growthstackguide.com/blog/${params.slug}/`,
        siteName: 'Growth Stack Guide',
        type: 'article',
        publishedTime: meta.date,
        modifiedTime: meta.updatedAt,
        authors: [meta.author],
        images: [
          {
            url: imageUrl,
            alt: meta.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: meta.title,
        description: meta.description,
        images: [imageUrl],
      },
    };
  }

  const legacyArticle = await getLegacyArticleBySlug(params.slug);
  if (legacyArticle) {
    const imageUrl = legacyArticle.frontmatter.cover
      ? (legacyArticle.frontmatter.cover.startsWith('http') ? legacyArticle.frontmatter.cover : `https://growthstackguide.com${legacyArticle.frontmatter.cover}`)
      : 'https://growthstackguide.com/images/guides/freelance-client-onboarding-portal-crm.jpg';

    return {
      title: legacyArticle.frontmatter.title,
      description: legacyArticle.frontmatter.description,
      alternates: {
        canonical: `/blog/${params.slug}/`,
      },
      openGraph: {
        title: legacyArticle.frontmatter.title,
        description: legacyArticle.frontmatter.description,
        url: `https://growthstackguide.com/blog/${params.slug}/`,
        siteName: 'Growth Stack Guide',
        type: 'article',
        publishedTime: legacyArticle.frontmatter.date,
        modifiedTime: legacyArticle.frontmatter.updated,
        authors: [legacyArticle.frontmatter.author],
        images: [
          {
            url: imageUrl,
            alt: legacyArticle.frontmatter.coverAlt || legacyArticle.frontmatter.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: legacyArticle.frontmatter.title,
        description: legacyArticle.frontmatter.description,
        images: [imageUrl],
      },
    };
  }

  return {
    title: 'Article Not Found',
  };
}

export default async function BlogPostPage({ params }: ArticlePageProps) {
  // 1. Check Static Typed TSX Content Engine (ADR-007 & architecture.md Section 3)
  const tsxArticle = getTsxArticleBySlug(params.slug);

  if (tsxArticle) {
    const { Component, meta } = tsxArticle;
    const related = getTsxRelatedArticles(meta.slug, meta.category, 3);

    return (
      <article className="w-full min-h-screen py-10 sm:py-16 bg-[var(--bg-main)] min-w-0 max-w-full">
        <div className="max-w-[760px] mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10 min-w-0">
          <JsonLd article={meta} />
          <ArticleHeader meta={meta} />
          <Component />

          {/* Related Articles Section */}
          {related.length > 0 && (
            <section className="space-y-6 text-left border-t border-[var(--border-color)] pt-8 mt-12">
              <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
                Related Master Blueprints
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {related.map((rel) => {
                  const relPillar = getTopicPillarBySlug(rel.category);
                  return (
                    <Link
                      key={rel.slug}
                      href={`/blog/${rel.slug}/`}
                      className="p-5 rounded-2xl bg-white border border-[var(--border-color)] hover:border-[var(--purple-main)] shadow-xs transition-all space-y-2 group"
                    >
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--purple-main)] block">
                        {relPillar?.categoryName || rel.category}
                      </span>
                      <h3 className="font-heading font-bold text-sm sm:text-base text-[var(--text-dark)] group-hover:text-[var(--purple-main)] transition-colors leading-snug">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                        {rel.description}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </article>
    );
  }

  // 2. Fallback to Legacy Structured Guides (data/guides/)
  const legacyArticle = await getLegacyArticleBySlug(params.slug);
  if (!legacyArticle) {
    notFound();
  }

  const relatedLegacy = getLegacyRelatedArticles(
    legacyArticle.slug,
    legacyArticle.frontmatter.categorySlug,
    3
  );

  return (
    <article className="w-full py-10 sm:py-16 bg-[var(--bg-main)] min-w-0 max-w-full">
      <div className="max-w-[760px] mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10 min-w-0 max-w-full">
        <JsonLd
          article={{
            slug: legacyArticle.slug,
            title: legacyArticle.frontmatter.title,
            description: legacyArticle.frontmatter.description,
            date: legacyArticle.frontmatter.date,
            updatedAt: legacyArticle.frontmatter.updated,
            author: legacyArticle.frontmatter.author,
            category: legacyArticle.frontmatter.categorySlug as TopicPillarSlug,
            tags: legacyArticle.frontmatter.tags,
            targetAudience: 'both',
            problemSolved: legacyArticle.frontmatter.description,
            intentLevel: 'implementation',
            depthLevel: 3,
            originalValueElements: ['framework'],
            qualityScore: 90,
            featuredImage: legacyArticle.frontmatter.cover,
            readingTime: legacyArticle.frontmatter.readingTime || 8,
            contentType: 'blog',
            faqs: legacyArticle.frontmatter.faqs,
          }}
          faqs={legacyArticle.frontmatter.faqs}
        />
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)] text-left flex-wrap">
          <Link href="/" className="hover:text-[var(--text-dark)] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog/" className="hover:text-[var(--text-dark)] transition-colors">
            Blog
          </Link>
          <span>/</span>
          <Link
            href={`/topics/${legacyArticle.frontmatter.categorySlug}/`}
            className="hover:text-[var(--text-dark)] transition-colors"
          >
            {legacyArticle.frontmatter.category}
          </Link>
        </nav>

        {/* Header */}
        <header className="space-y-4 text-left border-b border-[var(--border-color)] pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)] uppercase tracking-wider">
              {legacyArticle.frontmatter.category}
            </span>
            {legacyArticle.frontmatter.difficulty && (
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FAF8F2] text-[var(--text-dark)] border border-[var(--border-color)]">
                {legacyArticle.frontmatter.difficulty}
              </span>
            )}
            {legacyArticle.frontmatter.readingTime && (
              <span className="text-xs font-semibold text-[var(--text-muted)] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[var(--text-light)]" />
                <span>{legacyArticle.frontmatter.readingTime} min read</span>
              </span>
            )}
          </div>

          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-dark)] tracking-tight leading-tight">
            {legacyArticle.frontmatter.title}
          </h1>

          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            {legacyArticle.frontmatter.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[var(--text-muted)] pt-2">
            <span>By <strong className="text-[var(--text-dark)]">Vivek</strong> (Systems Architect)</span>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[var(--text-light)]" />
              <time dateTime={legacyArticle.frontmatter.date}>{legacyArticle.frontmatter.date}</time>
            </div>
          </div>

          {/* Inline FTC Editorial & Affiliate Disclosure */}
          <div className="p-3.5 rounded-xl bg-[#F8F9FD] border border-[var(--border-color)] text-left flex items-start gap-2.5 text-xs text-[var(--text-muted)] mt-2">
            <Info className="w-4 h-4 text-[var(--purple-main)] flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed text-[11px] sm:text-xs">
              <strong className="text-[var(--text-dark)] font-semibold">Editorial Notice:</strong> When you purchase tools through our guides, we may earn an affiliate commission at zero additional cost to you. We only recommend workflows we actively verify. <Link href="/affiliate-disclosure/" className="text-[var(--purple-main)] underline hover:text-[var(--text-dark)] font-medium transition-colors">Full policy</Link>.
            </p>
          </div>
        </header>

        {/* Body Content */}
        {legacyArticle.blocks ? (
          <GuideRenderer blocks={legacyArticle.blocks} />
        ) : (
          <div
            className="prose prose-slate max-w-none text-left"
            dangerouslySetInnerHTML={{ __html: legacyArticle.htmlContent || '' }}
          />
        )}

        {/* Related Articles */}
        {relatedLegacy.length > 0 && (
          <section className="space-y-6 text-left border-t border-[var(--border-color)] pt-8">
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
              Related Master Blueprints
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedLegacy.map((rel) => (
                <BlogCard key={rel.slug} article={rel.frontmatter} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
