import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getCoreTopicPillars, getLegacyTopicPillars } from '@/lib/topics';
import { getArticlesByCategory, getAllArticles } from '@/lib/content';
import { getAllTools } from '@/data/tools';
import BlogCard from '@/components/BlogCard';
import {
  Brain,
  Zap,
  PenTool,
  Briefcase,
  Target,
  ArrowRight,
  Sparkles,
  BookOpen,
  Gift,
  GitBranch,
  Bot,
  Terminal,
  Workflow,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'AI & Tech Topic Hubs — Launches, Open Source, Agents & Systems',
  description:
    'Explore all topic hubs on Growth Stack Guide: AI tool launches, free utilities, open-source GitHub repos, AI agents, Claude Code workflows, automation, plus our systems archive.',
  openGraph: {
    title: 'Topic Hubs | Growth Stack Guide',
    description:
      'Independent guides organized by topic: AI tools, free utilities, open-source projects, AI agents, coding workflows, automation, and productivity systems.',
  },
};

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  Gift,
  GitBranch,
  Bot,
  Terminal,
  Workflow,
  Brain,
  Zap,
  PenTool,
  Briefcase,
  Target,
};

function PillarCard({
  pillar,
  countLabel,
}: {
  pillar: ReturnType<typeof getCoreTopicPillars>[number];
  countLabel: string;
}) {
  const IconComponent = iconMap[pillar.iconName] || Brain;
  return (
    <Link
      href={`/topics/${pillar.slug}/`}
      className="group flex flex-col justify-between rounded-3xl bg-white border border-[var(--border-color)] hover:border-[var(--purple-main)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all transform hover:-translate-y-1 text-left overflow-hidden"
    >
      {pillar.coverImage && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F6F3EB] border-b border-[var(--border-color)]">
          <picture>
            <source
              srcSet={pillar.coverImage.replace(/\.(png|jpg|jpeg)$/, '.webp')}
              type="image/webp"
            />
            <img
              src={pillar.coverImage}
              alt={pillar.title}
              width={600}
              height={338}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </picture>
          <div className="absolute top-3 left-3">
            <span
              className="text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs uppercase tracking-wider backdrop-blur-xs border border-white/40"
              style={{ backgroundColor: pillar.accentBg, color: pillar.accentColor }}
            >
              {pillar.badge}
            </span>
          </div>
        </div>
      )}

      <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shadow-xs"
              style={{ backgroundColor: pillar.accentBg, color: pillar.accentColor }}
            >
              <IconComponent className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#FAF8F2] text-[var(--text-muted)] border border-[var(--border-color)]">
              {countLabel}
            </span>
          </div>

          <h3 className="font-heading font-bold text-lg sm:text-xl text-[var(--text-dark)] group-hover:text-[var(--purple-main)] transition-colors mt-1">
            {pillar.title}
          </h3>

          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            {pillar.description}
          </p>
        </div>

        <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between text-xs font-bold text-[var(--purple-main)]">
          <span>Explore Topic Hub</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}

export default function TopicsIndexPage() {
  const corePillars = getCoreTopicPillars();
  const archivePillars = getLegacyTopicPillars();
  const allArticles = getAllArticles();
  const totalTools = getAllTools().length;

  return (
    <div className="w-full py-10 sm:py-16 lg:py-20 bg-[var(--bg-main)]">
      <div className="container-custom max-w-7xl mx-auto px-4 sm:px-6 space-y-12 sm:space-y-16">
        
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)] text-left">
          <Link href="/" className="hover:text-[var(--text-dark)] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[var(--text-dark)]">Topics</span>
        </nav>

        {/* Header */}
        <header className="space-y-4 text-left border-b border-[var(--border-color)] pb-8 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Global AI &amp; Systems Directory</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[var(--text-dark)] tracking-tight leading-tight">
            Explore Coverage by Topic Hub
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-[var(--text-muted)] leading-relaxed">
            Browse our 6 core AI &amp; open-source hubs below, or explore our live archive of Notion and freelance productivity systems.
          </p>
        </header>

        {/* 6 Core AI & Tech Pillars */}
        <section className="space-y-6 text-left">
          <div className="space-y-1">
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
              Core AI, Open-Source &amp; Automation Hubs
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              New AI tool launches, feature updates, free tools, GitHub repositories, AI agents, Claude Code workflows, and future tech demos.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {corePillars.map((pillar) => {
              const guideCount = getArticlesByCategory(pillar.slug).length;
              const countLabel =
                guideCount > 0
                  ? `${guideCount} ${guideCount === 1 ? 'Guide' : 'Guides'}`
                  : 'New Hub';
              return <PillarCard key={pillar.slug} pillar={pillar} countLabel={countLabel} />;
            })}
          </div>
        </section>

        {/* Existing 5 Systems & Productivity Archive Pillars */}
        <section className="space-y-6 text-left pt-6 border-t border-[var(--border-color)]">
          <div className="space-y-1">
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
              Productivity &amp; Notion Systems Archive
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              All previously published Notion, freelancer, and solopreneur operating guides remain live and maintained here.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {archivePillars.map((pillar) => {
              const guideCount = getArticlesByCategory(pillar.slug).length;
              const countLabel =
                pillar.slug === 'software-guides'
                  ? `${guideCount} ${guideCount === 1 ? 'Guide' : 'Guides'} • ${totalTools} Tools`
                  : `${guideCount} ${guideCount === 1 ? 'Guide' : 'Guides'}`;
              return <PillarCard key={pillar.slug} pillar={pillar} countLabel={countLabel} />;
            })}
          </div>
        </section>

        {/* Featured Blueprints Across Knowledge Pillars */}
        <section className="space-y-6 text-left pt-6 border-t border-[var(--border-color)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--purple-main)] uppercase tracking-wider">
                <BookOpen className="w-4 h-4" />
                <span>Latest Published Guides</span>
              </div>
              <h2 className="font-heading font-extrabold text-xl sm:text-3xl text-[var(--text-dark)]">
                Recent Guides Across All Hubs
              </h2>
            </div>
            <Link
              href="/blog/"
              className="text-xs sm:text-sm font-bold text-[var(--purple-main)] hover:underline inline-flex items-center gap-1 self-start sm:self-auto"
            >
              <span>View All Guides</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allArticles.slice(0, 6).map((article) => (
              <BlogCard key={article.slug} article={article.frontmatter} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
