import React from 'react';
import Link from 'next/link';
import KeyTakeaways from '@/components/KeyTakeaways';
import Callout from '@/components/Callout';
import FAQ from '@/components/FAQ';
import AuthorBox from '@/components/AuthorBox';
import {
  GitHubRepoCard,
  ToolVerdictBox,
  WorkflowStepBlock,
  CopyCommandButton,
} from '@/components/editorial';

const CLAUDE_CODE_INSTALL = `/plugin marketplace add Motionsites-AI/claude-skill
/plugin install motionsites-web-builder@motionsites`;

const CLAUDE_CODE_HTTPS = `/plugin marketplace add https://github.com/Motionsites-AI/claude-skill.git
/plugin install motionsites-web-builder@motionsites`;

const CLAUDE_CODE_UPDATE = `claude plugin marketplace update motionsites
claude plugin update motionsites-web-builder@motionsites`;

const PLAYWRIGHT_INSTALL = `pip install playwright && python -m playwright install chromium`;

const AGENT_PROMPT = `Clone https://github.com/Motionsites-AI/claude-skill, open plugins/motionsites-web-builder/skills, pick the skill that fits my project, and follow its SKILL.md.
Build a website for my [type of business, e.g., Austin coffee roastery].
Who it is for: [target visitor and main button/action].
Mood in three words: [e.g., warm, sharp, editorial].
When it renders, take desktop and mobile screenshots with Playwright and fix any spacing, font, or cutoff issues before wrapping up.`;

const PROMPT_MODE_EXAMPLE = `Use Prompt mode from the motionsites-web-builder skill.
Do not create project files yet.
Write one prompt I can paste into [Lovable / Bolt / v0 / Cursor / Kimi / Google AI Studio] to build a hero section for a sleep-tracking ring aimed at US buyers.
Include mobile spacing rules, clear type hierarchy, and a lightweight video fallback for phones.`;

const WALKIN_CLONE_EXAMPLE = `Clone https://github.com/Motionsites-AI/barbershop-walk-in and start a local preview so I can click through the animations before swapping in my client's colors, copy, and booking link.`;

export default function MotionSitesClaudeSkillReviewArticle() {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Install the MotionSites Free Claude Skill (v3.0.0)',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Install Playwright for Screenshot QA (Optional)',
        text: 'Run pip install playwright && python -m playwright install chromium so Claude can open your finished page, capture screenshots, and fix visible layout issues.',
      },
      {
        '@type': 'HowToStep',
        name: 'Add the Plugin in Claude Code',
        text: 'Run /plugin marketplace add Motionsites-AI/claude-skill (or the HTTPS Git URL if you do not have an SSH key) followed by /plugin install motionsites-web-builder@motionsites.',
      },
      {
        '@type': 'HowToStep',
        name: 'Or Upload Zip Files in Claude.ai / Claude Desktop',
        text: 'Download cinematic-scroll-websites.zip, walk-in.zip, or motionsites-web-builder.zip from the v3.0.0 GitHub releases page, turn on Code execution under Settings > Capabilities, and upload them inside Customize > Skills.',
      },
      {
        '@type': 'HowToStep',
        name: 'Send a Short Brief or Use Prompt Mode',
        text: 'Tell Claude what your business does, who visits the site, and a three-word mood. If you work inside Lovable, Bolt, v0, Cursor, Manus, Google AI Studio, or Kimi, ask for Prompt mode instead of code.',
      },
    ],
  };

  return (
    <div className="space-y-8 text-left leading-relaxed text-[var(--text-dark)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* Quick Answer */}
      <div className="p-5 rounded-2xl bg-[#F8F9FD] border-2 border-[var(--purple-main)]/30 text-xs sm:text-sm">
        <strong className="text-[var(--purple-main)] uppercase tracking-wider block font-extrabold text-[11px] mb-1">
          Short answer
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          The free GitHub pack, <strong>MotionSites Cinematic Web Builder (<code>Motionsites-AI/claude-skill</code>, v3.0.0)</strong>, gives you <strong>3 skills</strong>, <strong>31 designs in the main headline</strong> (32 when you count each section), <strong>76 free background videos</strong>, and <strong>55+ working code recipes</strong>. Viral videos promising &quot;700 free websites&quot; mix that up with <strong>MotionSites Unlimited</strong>, which is a separate paid library with 1,000+ prompts and an MCP server.
        </p>
      </div>

      {/* Opening */}
      <section className="space-y-4">
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          If you opened Instagram, YouTube Shorts, or X recently, you probably ran into a clip promising a free Claude skill loaded with &quot;700 award-winning websites.&quot; When you click over to GitHub, that is not what you get.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Even with a much smaller free pack, <code>Motionsites-AI/claude-skill</code> is worth knowing about if you design landing pages or client demos with Claude Code or Cursor. Most blank AI prompts hand you the same purple-gradient layout every single time. MotionSites starts Claude from a finished reference design, gives it working animation recipes, and tells it to take a screenshot of its own site and fix ugly spacing before finishing.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Everything here reflects the live GitHub repository, license file, and <code>motionsites.ai</code> website as of December 25, 2026. Growth Stack Guide has no sponsorship or affiliate tie to MotionSites on this page.
        </p>
      </section>

      <KeyTakeaways
        points={[
          'Free install from GitHub (v3.0.0): 3 skills, 31 designs in the headline (32 listed across the three sections), 76 background videos, and 55+ code recipes.',
          'Over 4,000 developers have starred the repo (4,084 stars and 437 forks on December 25, 2026), with zip downloads for Claude.ai and Claude Desktop.',
          'The 1,000+ prompt catalog and MotionSites MCP live inside paid MotionSites Unlimited, separate from your Claude or Cursor subscription.',
          'Permissions are split: core instructions, Cinematic Scroll, and Walk-In prompts are MIT licensed, while Web Builder examples and media stay copyrighted by MotionSites (fine inside client sites you build, not to resell as a pack).',
          'Purchases on motionsites.ai are normally non-refundable once unlocked, so try the free GitHub skill on a real test page first.',
        ]}
      />

      {/* Hero Visual */}
      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#FAF8F2] shadow-xs">
        <picture>
          <source srcSet="/images/guides/motionsites-claude-skill-review-setup.webp" type="image/webp" />
          <img
            src="/images/guides/motionsites-claude-skill-review-setup.jpg"
            alt="Before-and-after illustration showing a plain grey wireframe webpage turning into a finished dark hero landing page with a screenshot checkmark icon"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          MotionSites pairs finished reference designs and real media with a screenshot-and-fix step instead of asking Claude to improvise from scratch.
        </figcaption>
      </figure>

      {/* Table of Contents */}
      <nav
        aria-label="Table of contents"
        className="p-5 rounded-2xl bg-white border border-[var(--border-color)] space-y-2 text-xs sm:text-sm"
      >
        <strong className="font-heading font-bold text-[var(--text-dark)] block uppercase tracking-wider text-xs">
          In this guide
        </strong>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 list-decimal pl-5 text-[var(--purple-main)] font-medium">
          <li><a href="#why-generic" className="hover:underline">Why AI websites look identical</a></li>
          <li><a href="#whats-free" className="hover:underline">What comes free in v3.0.0</a></li>
          <li><a href="#playwright-qa" className="hover:underline">Playwright screenshot QA</a></li>
          <li><a href="#install" className="hover:underline">How to install (all tools)</a></li>
          <li><a href="#pricing" className="hover:underline">Free vs. paid pricing &amp; refunds</a></li>
          <li><a href="#license" className="hover:underline">License rules for client work</a></li>
          <li><a href="#pros-cons" className="hover:underline">Pros, cons, and speed trade-offs</a></li>
          <li><a href="#common-mistakes" className="hover:underline">Common mistakes to skip</a></li>
          <li><a href="#who-for" className="hover:underline">Who should use or skip it</a></li>
          <li><a href="#faq" className="hover:underline">FAQ</a></li>
        </ol>
      </nav>

      {/* Repo Snapshot + Verdict Card */}
      <section className="space-y-4">
        <GitHubRepoCard
          repoName="MotionSites Cinematic Web Builder"
          ownerRepo="Motionsites-AI/claude-skill"
          githubUrl="https://github.com/Motionsites-AI/claude-skill"
          summary="Free Claude skill pack (v3.0.0) bundling Cinematic Scroll Websites, Walk-In Websites, and Web Builder with 55+ recipes, 76 background videos, Prompt mode, and screenshot QA."
          license="MIT + © MotionSites"
          stack="Markdown Skills / HTML, CSS, JS, React, Next.js, Vite / Playwright (optional)"
          setupDifficulty="Beginner"
          runMode="Local & Cloud"
          lastVerified="December 25, 2026"
          quickstartCommand="/plugin marketplace add Motionsites-AI/claude-skill"
          securityNote="Check the split LICENSE before sharing or reusing Web Builder example prompts or media, and review motionsites.ai/backgrounds terms for commercial campaigns."
        />

        <ToolVerdictBox
          name="MotionSites Claude Skill (v3.0.0)"
          verdict="A strong free starting point when you want Claude Code, Cursor, Bolt, or Lovable to build sharper landing pages and check its own screenshots. Just ignore the rumors about 700 free templates."
          pricingStatus="Freemium"
          pricingDetail="The GitHub skill is $0. Paid Unlimited plans are optional, and Claude/Cursor/Bolt usage bills separately."
          launchOrUpdateDate="v3.0.0 released Dec 25, 2026"
          verifiedDate="December 25, 2026"
          handsOnStatus="Reviewed Docs & Demo"
          bestFor="Freelancers, small agencies, founders, and developers shipping marketing heroes or local-business mockups."
          strengths={[
            'Starts Claude from tested layouts instead of vague blank prompts',
            'Screenshot QA catches clipped headlines and broken mobile layouts',
            'Adapts to React, Next.js, Vite, single index.html, or Prompt mode',
            'Six open-source Walk-In site repos you can clone right away',
          ]}
          limitations={[
            'Free pack covers 31 headline designs (32 listed), much smaller than paid Unlimited',
            'Scroll-driven film sites need your own video clips or an external media tool',
            'Not a website host or drag-and-drop editor; you deploy separately',
            'Heavy looping video and 3D scenes slow down mobile loads unless compressed',
          ]}
          freeAlternative={{
            name: 'Standard Tailwind/Next.js starter templates + Playwright CLI',
            note: 'lighter and faster for text-first blogs, docs, or SEO sites',
          }}
          officialUrl="https://motionsites.ai/"
          availabilityNote="Available worldwide via GitHub and motionsites.ai (prices in USD)."
        />
      </section>

      {/* 1. Why AI Sites Look Identical */}
      <section id="why-generic" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. Why blank-prompt AI websites all look the same
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Ask almost any coding assistant to &quot;build a modern landing page for a coffee shop,&quot; and nine times out of ten you get the same page: a centered title, a soft purple-to-blue gradient, three rounded cards, timid fonts, and zero motion. Modern models write clean HTML and CSS quickly. Knowing where to put whitespace, how big a headline should feel, and how sections should pace as you scroll is much harder without a visual reference.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          The instructions inside MotionSites&apos; <code>SKILL.md</code> force Claude through a tighter four-step habit:
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Lock down a short brief first:</strong> What the business sells, who needs to care, a three-word mood (like &quot;warm, sharp, editorial&quot;), and whether to code inside your existing project, build one standalone <code>index.html</code>, or output a prompt.</li>
          <li><strong>Pick a finished layout reference:</strong> Start from a real design pattern instead of inventing sections out of thin air.</li>
          <li><strong>Pull media and working code recipes:</strong> Drop in background clips, cutouts, and tested snippets for scroll stories, glass cards, blur-reveal titles, or 3D Three.js elements.</li>
          <li><strong>Look at the rendered page and fix it:</strong> Take a screenshot, inspect what looks cramped or broken, and patch it before finishing.</li>
        </ol>
      </section>

      {/* 2. What's Free in v3.0.0 */}
      <section id="whats-free" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. What you get for free in v3.0.0
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Release <code>v3.0.0</code> bundles three separate skills inside one GitHub repository (<code>4,084</code> stars and <code>437</code> forks as of December 25, 2026):
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-2">
            <strong className="text-[var(--purple-main)] block">1. Cinematic Scroll Websites</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Scrolling plays a scene forward like a short film while text arrives on cue; scrolling back reverses it. Includes <strong>10 starting designs</strong> such as Emberbun, Ambrel, Coffee Spiral, Stone Mill Matcha, Knitwear, Stride, Haulpoint, Novu, Mossline, and Renaissance Film.
            </p>
            <a
              href="https://github.com/Motionsites-AI/cinematic-scroll"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--purple-main)] font-semibold hover:underline inline-block"
            >
              Standalone repo
            </a>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-2">
            <strong className="text-[#059669] block">2. Walk-In Websites</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Made for physical shops and spaces where visitors scroll straight through the front door. Includes <strong>6 open-source sites</strong> with code, images, and videos: Bakery Tour, Gym Flythrough, Ghost Gallery, Chaverse Tea House, Barbershop Walk-In, and Alpine Tower Ride.
            </p>
            <a
              href="https://github.com/Motionsites-AI/walk-in-skill"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#059669] font-semibold hover:underline inline-block"
            >
              Standalone repo
            </a>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-2">
            <strong className="text-[#2563EB] block">3. Web Builder</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Covers landing pages, hero sections, SaaS sites, and portfolios. Includes <strong>16 hand-picked designs</strong>, <strong>76 free background videos</strong> from <code>motionsites.ai/backgrounds</code>, <strong>55+ working recipes</strong>, and Prompt mode for Lovable, Bolt, v0, Cursor, Manus, Google AI Studio, and Kimi.
            </p>
            <a
              href="https://motionsites.ai/backgrounds"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2563EB] font-semibold hover:underline inline-block"
            >
              Browse free videos
            </a>
          </div>
        </div>

        <Callout type="tip" title="Why you will see 31 in some places and 32 in others">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            The top of the README says &quot;3 skills. 31 designs with their full prompts.&quot; If you count each section yourself, <code>10 + 6 + 16</code> adds up to 32 entries. MotionSites has not clarified that one-design difference yet, so expect roughly 31 to 32 free starting layouts in total.
          </p>
        </Callout>
      </section>

      {/* 3. Playwright QA */}
      <section id="playwright-qa" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. The quiet standout feature: Playwright screenshot QA
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Flashy demo clips hide the boring reasons AI-built client sites break: words spilling off the right edge of a phone screen, a header covering the headline, fallback fonts loading late, or a frozen hero clip.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          After building the page, MotionSites tells Claude to open it inside{' '}
          <a
            href="https://playwright.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            Playwright
          </a>
          , take a screenshot, inspect what looks wrong, and fix it. Installing Playwright once takes less than a minute:
        </p>
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Install Playwright + Chromium (optional, recommended)
            </span>
            <CopyCommandButton text={PLAYWRIGHT_INSTALL} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{PLAYWRIGHT_INSTALL}</code>
          </pre>
        </div>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Automated screenshots still miss things like sluggish cellular loads or awkward finger scrolling, so open the finished page on your own phone before sending a link to a client. If you want similar habits for tests and code reviews alongside visual checks, see our guides on{' '}
          <Link href="/blog/superpowers-claude-code/" className="text-[var(--purple-main)] font-semibold hover:underline">
            Superpowers structured skills for Claude Code
          </Link>{' '}
          and{' '}
          <Link href="/blog/claude-code-github-action/" className="text-[var(--purple-main)] font-semibold hover:underline">
            Claude Code GitHub Action PR reviews
          </Link>
          .
        </p>
      </section>

      {/* 4. Installation */}
      <section id="install" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. How to install MotionSites (step by step)
        </h2>

        <WorkflowStepBlock
          title="Pick the method for your AI tool"
          subtitle="Claude Code installs all three skills at once. Claude.ai and Desktop users upload separate zip files from the GitHub releases page."
          prerequisites={[
            'Claude Code, Claude.ai/Desktop (with Code execution turned on), or another coding agent like Cursor or Codex',
            'Git installed locally if cloning on Windows, macOS, or Linux',
            'Optional: Playwright + Chromium for screenshot checks',
          ]}
          steps={[
            {
              title: 'Option A: Claude Code (all 3 skills together)',
              description:
                'Paste these two commands right inside Claude Code to install Cinematic Scroll, Walk-In, and Web Builder.',
              commandOrPrompt: CLAUDE_CODE_INSTALL,
              snippetLabel: 'Claude Code: install from GitHub',
            },
            {
              title: 'If you do not have a GitHub SSH key',
              description:
                'Many Windows setups hit an auth error with the short GitHub path. Use the HTTPS link instead.',
              commandOrPrompt: CLAUDE_CODE_HTTPS,
              snippetLabel: 'Claude Code: HTTPS fallback',
            },
            {
              title: 'Updating from an older version',
              description:
                'Run these two lines in your terminal if you installed Web Builder before v3.0.0 landed on December 25, 2026.',
              commandOrPrompt: CLAUDE_CODE_UPDATE,
              snippetLabel: 'Terminal: update plugin',
            },
            {
              title: 'Option B: Claude.ai or Claude Desktop (zip upload)',
              description:
                'Download cinematic-scroll-websites.zip, walk-in.zip, or motionsites-web-builder.zip from the v3.0.0 releases page. Switch on Code execution under Settings > Capabilities, then go to Customize > Skills > + > Create skill > Upload a skill and toggle each one on.',
              humanCheck:
                'Only grab zip files from github.com/Motionsites-AI/claude-skill/releases.',
            },
          ]}
        />

        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Working inside <strong>Codex, Cursor, Google Antigravity, or another coding agent</strong>? Paste this prompt and swap in your business details:
        </p>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Agent Prompt: Clone and Build With MotionSites
            </span>
            <CopyCommandButton text={AGENT_PROMPT} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{AGENT_PROMPT}</code>
          </pre>
        </div>

        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Using <strong>Lovable, Bolt, v0, Manus, Google AI Studio, or Kimi</strong>? Ask for Prompt mode so Claude writes a tailored prompt instead of editing local files:
        </p>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Prompt Mode Example (Lovable, Bolt, v0, Cursor, Kimi)
            </span>
            <CopyCommandButton text={PROMPT_MODE_EXAMPLE} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{PROMPT_MODE_EXAMPLE}</code>
          </pre>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Preview One Walk-In Demo Site Locally
            </span>
            <CopyCommandButton text={WALKIN_CLONE_EXAMPLE} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{WALKIN_CLONE_EXAMPLE}</code>
          </pre>
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          Quick test prompts to try once installed: <em>&quot;Make a cinematic scroll website for my Austin coffee roastery,&quot;</em> <em>&quot;Build a walk-in website for my Brooklyn barbershop where people can book a cut,&quot;</em> or <em>&quot;Redesign my SaaS hero so mobile spacing stops wrapping awkwardly.&quot;</em>
        </p>
      </section>

      {/* 5. Pricing & Refund Policy */}
      <section id="pricing" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. Free pack vs. MotionSites Unlimited pricing and refund policy
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          It helps to think of cost in three separate buckets: the free GitHub skill, the optional paid MotionSites catalog, and whatever AI coding tool you already pay for.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[620px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Option</th>
                <th className="p-3.5 font-bold">Price (USD)</th>
                <th className="p-3.5 font-bold">What you get</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">GitHub Skill Pack (v3.0.0)</td>
                <td className="p-3.5 font-semibold text-[#065F46]">$0</td>
                <td className="p-3.5">3 skills, 31 headline designs, 76 background videos, 55+ recipes, Prompt mode</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Prompt Packs / Starter</td>
                <td className="p-3.5">Starts around $49</td>
                <td className="p-3.5">One-time prompt bundles if you do not want a subscription</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Unlimited (3 Months)</td>
                <td className="p-3.5">$129 / 3 months</td>
                <td className="p-3.5">Full library access (fair-use limits apply), source code, backgrounds, MotionSites MCP</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Unlimited (Yearly)</td>
                <td className="p-3.5">$279 / year</td>
                <td className="p-3.5">1,000+ prompts, templates, animated backgrounds, section prompts, MCP</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Unlimited (Lifetime)</td>
                <td className="p-3.5">$399 one-time (sales vary)</td>
                <td className="p-3.5">Ongoing access and updates; check{' '}
                  <a href="https://motionsites.ai/unlimited" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] hover:underline">
                    motionsites.ai/unlimited
                  </a>{' '}for live promos
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Your AI model / builder</td>
                <td className="p-3.5">Billed separately</td>
                <td className="p-3.5">Claude Pro/Max/API, Cursor, Bolt, Lovable, or video/image generation tools</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          MotionSites runs seasonal promotions that can temporarily discount the lifetime and yearly tiers, so check the live checkout page before paying.
        </p>

        <Callout type="warning" title="Read the refund policy before paying">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Under{' '}
            <a
              href="https://motionsites.ai/refund-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--purple-main)] font-semibold hover:underline"
            >
              motionsites.ai/refund-policy
            </a>
            , digital items (prompt packs, lifetime plans, and active subscription cycles) are normally <strong>non-refundable</strong> once you gain access. Canceling stops future renewals while letting you finish the period you paid for. Exceptions apply for duplicate charges, billing after a confirmed cancellation, or unresolved technical blocks reported within <strong>14 days</strong>. EU and UK checkouts waive the 14-day withdrawal period when digital delivery starts right away. Try the free GitHub skill on two real mockups before opening your wallet.
          </p>
        </Callout>
      </section>

      {/* 6. License Rules */}
      <section id="license" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. License rules to know before doing client work
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          GitHub labels the repo license <code>NOASSERTION</code> because{' '}
          <a
            href="https://github.com/Motionsites-AI/claude-skill/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            the LICENSE file
          </a>{' '}
          splits permissions into two rules:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>MIT License:</strong> Everything outside Web Builder&apos;s <code>examples</code> and <code>media</code> folders is MIT licensed, including the skill files, code, and the Cinematic Scroll and Walk-In prompts.</li>
          <li><strong>Copyright MotionSites:</strong> The Web Builder <code>examples</code> and <code>media</code> folders (and linked videos or images) stay owned by MotionSites. You can use them inside websites you build with the skill, including paid client work. You cannot repackage or resell them as a standalone template or media pack.</li>
        </ul>
      </section>

      {/* 7. Pros & Cons + Core Web Vitals */}
      <section id="pros-cons" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          7. Pros, cons, and page-speed trade-offs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-5 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2">
            <strong className="text-[#065F46] block">What works well</strong>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-800">
              <li>Starting from finished typography and spacing beats fighting blank-prompt layouts.</li>
              <li>Playwright self-checks catch clipped titles and broken phone layouts early.</li>
              <li>Works inside Next.js, React, Vite, one plain <code>index.html</code>, or Prompt mode.</li>
              <li>Six standalone Walk-In repos make quick local-business demo pitches easy.</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] space-y-2">
            <strong className="text-[#991B1B] block">Where it falls short</strong>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-800">
              <li>Rarely nails a page in one prompt; budget 2 to 4 passes for copy, spacing, and image tweaks.</li>
              <li>Scroll-driven film layouts need your own clips or a video tool (without one, you get the site plus a shot list).</li>
              <li>Heavy 3D scenes and looping hero videos eat more tokens and slow down{' '}
                <a href="https://web.dev/articles/vitals" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] hover:underline">
                  Core Web Vitals
                </a>{' '}on budget Android phones unless compressed well.
              </li>
              <li>Leave the stock colors, structure, and clips untouched and your site will resemble every other install.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 8. Common Mistakes */}
      <section id="common-mistakes" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          8. Four common mistakes to skip
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Uploading huge hero videos:</strong> A looping 15 MB MP4 stalls mobile loading and hurts LCP (Largest Contentful Paint). Compress clips to smaller WebM/MP4 files and set a crisp static poster image.</li>
          <li><strong>Getting stuck on SSH setup:</strong> New Windows installs often fail on <code>/plugin marketplace add Motionsites-AI/claude-skill</code> without an SSH key. Paste the full <code>https://github.com/...git</code> URL instead.</li>
          <li><strong>Expecting built-in hosting:</strong> MotionSites outputs code or prompts only. You still publish on Vercel, Netlify, or Cloudflare Pages and wire up domains, SSL, and SEO tags yourself.</li>
          <li><strong>Reselling Web Builder media:</strong> Building client sites is allowed. Turning MotionSites&apos; Web Builder prompts or videos into your own template pack breaks the copyright terms in the license.</li>
        </ul>
      </section>

      {/* 9. Who For */}
      <section id="who-for" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          9. Who should install it (and who can skip it)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Try MotionSites if you build client landing pages, agency demos, launch pages, or SaaS heroes inside Claude Code, Cursor, Bolt, v0, or Lovable and want stronger layout taste with visual checks built in. Pair it with{' '}
          <Link href="/blog/hyperframes-review/" className="text-[var(--purple-main)] font-semibold hover:underline">
            HyperFrames HTML-to-video
          </Link>{' '}
          if you also make short promo clips in code, or read our{' '}
          <Link href="/blog/freellmapi-setup-guide-truth/" className="text-[var(--purple-main)] font-semibold hover:underline">
            FreeLLMAPI reality check
          </Link>{' '}
          before pointing coding agents at free third-party API keys.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Skip it if you want a drag-and-drop hosted builder like Wix or Squarespace, or if you run a fast, text-first blog where heavy scroll animations distract readers.
        </p>
      </section>

      {/* Internal Links Hub */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[var(--border-color)] space-y-3">
        <h2 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">
          Related guides on Growth Stack Guide
        </h2>
        <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
          <Link href="/blog/superpowers-claude-code/" className="text-[var(--purple-main)] hover:underline">
            Superpowers for Claude Code
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/claude-mem-github-persistent-memory-guide/" className="text-[var(--purple-main)] hover:underline">
            claude-mem persistent memory
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/claude-code-github-action/" className="text-[var(--purple-main)] hover:underline">
            Claude Code GitHub Action
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/openmontage-review/" className="text-[var(--purple-main)] hover:underline">
            OpenMontage review
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/client-onboarding-system/" className="text-[var(--purple-main)] hover:underline">
            Freelance client onboarding system
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/topics/ai-coding/" className="text-[var(--purple-main)] hover:underline">
            AI Coding Workflows hub
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/tools/claude/" className="text-[var(--purple-main)] hover:underline">
            Claude tool review
          </Link>
        </div>
      </section>

      {/* 10. FAQ */}
      <section id="faq" className="space-y-4">
        <FAQ
          title="Frequently asked questions about MotionSites"
          includeSchema={false}
          items={[
            {
              question: 'Is the MotionSites Claude skill really free?',
              answer:
                'Yes. Installing Motionsites-AI/claude-skill (v3.0.0) from GitHub costs $0 and includes 3 skills, 31 designs in its headline (32 across sections), 76 background videos, and 55+ recipes. MotionSites Unlimited (1,000+ prompts and MCP) is paid separately, and your Claude or coding-agent plan bills separately.',
            },
            {
              question: 'Why do social media videos claim MotionSites has 700 free designs?',
              answer:
                'Many short videos confuse the free GitHub skill pack with MotionSites Unlimited, which is the separate paid library. As of December 25, 2026, the free GitHub repo headline lists 31 designs, not 700.',
            },
            {
              question: 'Can I use MotionSites designs for paying client websites?',
              answer:
                'Yes. You can use Web Builder example prompts and media inside websites built for clients with the skill, while Cinematic Scroll and Walk-In prompts are MIT licensed. You may not resell or redistribute Web Builder examples or media as a standalone pack.',
            },
            {
              question: 'Do I need Playwright to use MotionSites?',
              answer:
                'Not strictly, though the README recommends installing Playwright (pip install playwright && python -m playwright install chromium) so Claude can screenshot the rendered page and catch visible layout bugs.',
            },
            {
              question: 'Does MotionSites work with Lovable, Bolt, v0, Cursor, or Kimi?',
              answer:
                'Yes. Coding agents like Cursor and Codex can clone the repo and follow SKILL.md directly. Prompt mode formats structured prompts for Lovable, Bolt, v0, Manus, Google AI Studio, and Kimi.',
            },
            {
              question: 'Can I get a refund on MotionSites Unlimited?',
              answer:
                'Generally no. Under motionsites.ai/refund-policy, digital prompt packs, lifetime plans, and active subscription periods are non-refundable once accessed. Exceptions cover duplicate billing, post-cancellation charges, or unresolved technical access issues reported within 14 days.',
            },
          ]}
        />
      </section>

      {/* Bottom Line CTA */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-navy)] text-white space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
          Where to start
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Install the free v3.0.0 skill first, test it with Playwright on one mockup, and compress any hero video before putting a site live. Only look at MotionSites Unlimited after you run out of mileage in the free pack.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://github.com/Motionsites-AI/claude-skill"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm transition-colors"
          >
            <span>MotionSites on GitHub</span>
          </a>
          <a
            href="https://github.com/Motionsites-AI/claude-skill/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>Download v3.0.0 Zips</span>
          </a>
          <a
            href="https://motionsites.ai/refund-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>Read Refund Policy</span>
          </a>
        </div>
      </section>

      <AuthorBox />
    </div>
  );
}
