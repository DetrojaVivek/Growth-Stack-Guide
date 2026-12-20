import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Brain,
  Zap,
  Briefcase,
  Target,
  Layers,
  Sparkles,
  Gift,
  GitBranch,
  Bot,
  Terminal,
  Workflow,
} from 'lucide-react';
import { getCoreTopicPillars, getLegacyTopicPillars } from '@/data/topics';
import { getArticlesByCategory } from '@/lib/content';

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  Gift,
  GitBranch,
  Bot,
  Terminal,
  Workflow,
  Zap,
  Brain,
  Briefcase,
  Target,
  PenTool: Layers,
};

export default function CoreCategories() {
  const pillars = getCoreTopicPillars();
  const archiveCount = getLegacyTopicPillars().length;

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[var(--bg-main)]">
      <div className="container-custom max-w-7xl mx-auto space-y-8 sm:space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5 sm:space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[var(--border-color)] text-xs font-bold text-[var(--purple-main)] uppercase tracking-wider shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[var(--purple-main)]" />
            <span>The {pillars.length} Core AI &amp; Tech Pillars</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-dark)] tracking-tight">
            Explore AI Tools, Open Source &amp; Workflows
          </h2>
          <p className="text-xs sm:text-base text-[var(--text-muted)] leading-relaxed max-w-2xl mx-auto">
            Organized coverage across new AI launches, free utilities, GitHub repositories, AI agents, Claude Code workflows, automation, and future tech demos.
          </p>
        </div>

        {/* 6 Core AI Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {pillars.map((pillar) => {
            const IconComponent = iconMap[pillar.iconName] || Layers;
            const guideCount = getArticlesByCategory(pillar.slug).length;
            const countLabel =
              guideCount > 0
                ? `${guideCount} ${guideCount === 1 ? 'Guide' : 'Guides'}`
                : 'New Hub';
            return (
              <Link
                key={pillar.slug}
                href={`/topics/${pillar.slug}/`}
                className="group flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-white border border-[var(--border-color)] hover:border-[var(--purple-main)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all transform hover:-translate-y-1 text-left"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 shadow-xs"
                      style={{ backgroundColor: pillar.accentBg, color: pillar.accentColor }}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#FAF8F2] text-[var(--text-muted)] border border-[var(--border-color)]">
                      {countLabel}
                    </span>
                  </div>

                  <div>
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider block mb-1"
                      style={{ color: pillar.accentColor }}
                    >
                      {pillar.badge}
                    </span>
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-[var(--text-dark)] group-hover:text-[var(--purple-main)] transition-colors leading-snug">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-[var(--border-color)] flex items-center justify-between text-xs font-bold text-[var(--purple-main)]">
                  <span>Explore Pillar Hub</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center pt-2">
          <Link
            href="/topics/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#FAF8F2] border border-[var(--border-color)] text-xs font-bold text-[var(--text-dark)] shadow-xs transition-colors"
          >
            <span>View All {pillars.length + archiveCount} Topic Hubs (Including Notion &amp; Freelance Systems)</span>
            <ArrowRight className="w-3.5 h-3.5 text-[var(--purple-main)]" />
          </Link>
        </div>

      </div>
    </section>
  );
}
