import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  GitBranch,
  Terminal,
  Workflow,
  ArrowRight,
  Compass,
  CheckCircle2,
} from 'lucide-react';

const problems = [
  {
    tag: 'Launches & Updates',
    tagBg: '#EFF6FF',
    tagColor: '#2563EB',
    icon: Sparkles,
    iconBg: '#EFF6FF',
    iconColor: '#2563EB',
    title: 'Keeping Up With New AI Tools & Feature Updates',
    friction: 'Dozens of AI launches drop every week, and most threads exaggerate demos while hiding pricing caps and real limitations.',
    solution: 'Read concise, dated breakdowns covering what actually changed, free-tier limits, and who genuinely benefits.',
    guideTitle: 'AI Tools & Feature Updates Hub',
    guideUrl: '/topics/ai-tools-launches/',
    badge: 'Dated Reviews & Limits Disclosed',
  },
  {
    tag: 'Open Source & GitHub',
    tagBg: '#EEF2FF',
    tagColor: '#4F46E5',
    icon: GitBranch,
    iconBg: '#EEF2FF',
    iconColor: '#4F46E5',
    title: 'Finding Open-Source AI Projects & GitHub Gems',
    friction: 'Great repositories get buried under hype. It takes hours to verify licenses, setup difficulty, and whether a project is actively maintained.',
    solution: 'Curated open-source AI tools and GitHub repos with license checks, plain-English use cases, and quickstart notes.',
    guideTitle: 'Open-Source AI & GitHub Repos Hub',
    guideUrl: '/topics/open-source-github/',
    badge: 'License & Setup Clarity',
  },
  {
    tag: 'Agents & Coding',
    tagBg: '#F0FDFA',
    tagColor: '#0F766E',
    icon: Terminal,
    iconBg: '#F0FDFA',
    iconColor: '#0F766E',
    title: 'Shipping Faster With Claude Code & AI Agents',
    friction: 'Raw AI coding prompts create messy diffs, while unsupervised agents introduce costly mistakes and broken workflows.',
    solution: 'Practical Claude Code setups, verification loops, and task-scoped AI agents built with clear human review gates.',
    guideTitle: 'Claude Code & AI Coding Hub',
    guideUrl: '/topics/ai-coding/',
    badge: 'Reproducible Dev Workflows',
  },
  {
    tag: 'Free Tools & Automation',
    tagBg: '#ECFDF5',
    tagColor: '#059669',
    icon: Workflow,
    iconBg: '#ECFDF5',
    iconColor: '#059669',
    title: 'Replacing Repetitive Creator & Freelancer Tasks',
    friction: 'Copying notes, formatting drafts, sorting files, and paying for overlapping SaaS tools wastes hours every week.',
    solution: 'Zero-cost AI utilities and repeatable automation workflows designed for creators, freelancers, and solo builders globally.',
    guideTitle: 'Free & Practical AI Tools Hub',
    guideUrl: '/topics/free-ai-tools/',
    badge: 'Free-Tier & Global Ready',
  },
];

export default function ProblemRoadmap() {
  return (
    <section id="start-here" className="py-12 sm:py-16 lg:py-20 bg-[var(--bg-main)]">
      <div className="container-custom max-w-7xl mx-auto space-y-8 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[var(--border-color)] text-xs font-bold text-[var(--purple-main)] uppercase tracking-wider shadow-xs">
            <Compass className="w-3.5 h-3.5 text-[var(--purple-main)]" />
            <span>Start Here &bull; Pick Your Focus</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-dark)] tracking-tight">
            What Are You Exploring or Automating Today?
          </h2>
          <p className="text-xs sm:text-base text-[var(--text-muted)] leading-relaxed max-w-2xl mx-auto">
            Skip noisy announcement threads. Choose a path below to find verified tools, open-source projects, coding workflows, and practical automation guides.
          </p>
        </div>

        {/* 4 Entry Paths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto text-left">
          {problems.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 sm:p-7 rounded-3xl bg-white border border-[var(--border-color)] hover:border-[var(--purple-main)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-4">
                  {/* Top Bar: Icon + Category Badge */}
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-2xs"
                      style={{ backgroundColor: item.iconBg, color: item.iconColor }}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span
                      className="text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider"
                      style={{ backgroundColor: item.tagBg, color: item.tagColor }}
                    >
                      {item.tag}
                    </span>
                  </div>

                  {/* Title & Pain Point */}
                  <div className="space-y-2">
                    <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[var(--text-dark)] group-hover:text-[var(--purple-main)] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.friction}
                    </p>
                  </div>

                  {/* The Practical Approach */}
                  <div className="p-3.5 rounded-2xl bg-[var(--bg-main)] border border-[var(--border-color)] space-y-1">
                    <span className="text-[11px] font-bold text-[var(--text-dark)] uppercase tracking-wider block">
                      What You Will Find:
                    </span>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {item.solution}
                    </p>
                  </div>
                </div>

                {/* Bottom Action Link */}
                <div className="pt-2 border-t border-[var(--border-color)] flex items-center justify-between gap-2">
                  <div className="text-[11px] font-semibold text-[#065F46] flex items-center gap-1 truncate">
                    <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 text-[#059669]" />
                    <span className="truncate">{item.badge}</span>
                  </div>

                  <Link
                    href={item.guideUrl}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--purple-main)] hover:underline flex-shrink-0"
                  >
                    <span>Open Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

