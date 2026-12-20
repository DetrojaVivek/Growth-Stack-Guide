import React from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, CheckCircle2, Bookmark } from 'lucide-react';
import { getAllArticles } from '@/lib/content';

export default function FeaturedBlueprint() {
  const allArticles = getAllArticles();
  const featured = allArticles.find((a) => a.frontmatter.featured) || allArticles[0];

  if (!featured) return null;

  const { frontmatter, slug } = featured;
  const coverSrc = frontmatter.cover || '/images/guides/freelance-client-onboarding-system-blueprint.jpg';
  const coverWebp = coverSrc.replace(/\.(png|jpg|jpeg)$/, '.webp');

  return (
    <section className="py-12 sm:py-16 bg-white border-y border-[var(--border-color)]">
      <div className="container-custom max-w-7xl mx-auto">
        <div className="p-6 sm:p-10 lg:p-12 rounded-3xl bg-gradient-to-br from-[#FAF8F2] via-white to-[#F3F0FF] border border-[var(--border-color)] shadow-[var(--shadow-sm)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content Column (7 cols) */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-left">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)] text-xs font-bold uppercase tracking-wider">
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>Featured Guide</span>
                </span>
                <span className="text-xs font-semibold text-[var(--text-muted)] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[var(--text-light)]" />
                  <span>{frontmatter.readingTime || 8} min read</span>
                </span>
              </div>

              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-dark)] tracking-tight leading-tight">
                {frontmatter.title}
              </h2>

              <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                {frontmatter.description}
              </p>

              {/* Highlights */}
              <div className="space-y-2 pt-1 border-t border-[var(--border-color)]">
                <div className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-dark)] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[var(--color-success)] flex-shrink-0 mt-0.5" />
                  <span>Category: {frontmatter.category}</span>
                </div>
                <div className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-dark)] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[var(--color-success)] flex-shrink-0 mt-0.5" />
                  <span>Published {frontmatter.date}{frontmatter.updated ? ` • Updated ${frontmatter.updated}` : ''}</span>
                </div>
                <div className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-dark)] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[var(--color-success)] flex-shrink-0 mt-0.5" />
                  <span>100% free public reading with zero paywalls</span>
                </div>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  href={`/blog/${slug}/`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm shadow-xs hover:shadow transition-all min-h-[44px]"
                >
                  <span>Read Full Guide (100% Free)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/topics/${frontmatter.categorySlug}/`}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-white hover:bg-[#FAF8F2] text-[var(--text-dark)] font-semibold text-xs border border-[var(--border-color)] transition-colors min-h-[44px]"
                >
                  <span>Explore Category Hub &rarr;</span>
                </Link>
              </div>
            </div>

            {/* Right Graphic Column (5 cols) */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-[360px] rounded-2xl overflow-hidden bg-white border border-[var(--border-color)] shadow-[var(--shadow-md)] group">
                <div className="aspect-[16/10] overflow-hidden bg-[#F6F3EB]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <picture>
                    <source srcSet={coverWebp} type="image/webp" />
                    <img
                      src={coverSrc}
                      alt={frontmatter.coverAlt || frontmatter.title}
                      width={360}
                      height={225}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </picture>
                </div>
                <div className="p-4 bg-white border-t border-[var(--border-color)] flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-[var(--text-dark)] block truncate">
                      {frontmatter.category}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)] block">
                      Latest Spotlight
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[var(--purple-main)] bg-[var(--purple-light)] px-2.5 py-1 rounded-full flex-shrink-0">
                    {frontmatter.difficulty || 'Guide'}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
