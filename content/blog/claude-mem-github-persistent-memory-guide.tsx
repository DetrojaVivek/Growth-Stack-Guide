import React from 'react';
import Link from 'next/link';
import KeyTakeaways from '@/components/KeyTakeaways';
import Callout from '@/components/Callout';
import FAQ from '@/components/FAQ';
import AuthorBox from '@/components/AuthorBox';
import { GitHubRepoCard, WorkflowStepBlock } from '@/components/editorial';

export default function ClaudeMemGuideArticle() {
  return (
    <div className="space-y-8 text-left leading-relaxed text-[var(--text-dark)]">
      {/* Quick Answer Box (SEO + GEO Position Zero) */}
      <div className="p-5 rounded-2xl bg-[#F8F9FD] border-2 border-[var(--purple-main)]/30 text-xs sm:text-sm">
        <strong className="text-[var(--purple-main)] uppercase tracking-wider block font-extrabold text-[11px] mb-1">
          Quick Answer: What Is claude-mem?
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          <strong>claude-mem</strong> (<code>thedotmack/claude-mem</code>) is a free, open-source persistent memory tool (Apache-2.0 license) for AI coding agents like Claude Code, Cursor, Codex, Gemini, OpenCode, and GitHub Copilot. It records key decisions and bug fixes in the background, compresses them into short notes, saves them locally in SQLite (<code>~/.claude-mem/claude-mem.db</code>), and injects relevant context automatically when you start a new session—so your coding agent stops forgetting your project every time you reopen the terminal.
        </p>
      </div>

      <KeyTakeaways
        points={[
          'Solves the "AI coding amnesia" problem: your agent remembers past bug fixes, architecture choices, and project rules across new sessions.',
          'Compresses raw session transcripts into compact observations instead of dumping huge chat logs into your token budget.',
          'Stores memory locally on your computer by default using SQLite inside ~/.claude-mem/claude-mem.db (with optional cloud sync).',
          'Install in one command using npx claude-mem install (do not use bare npm install -g claude-mem if you want automatic session hooks).',
          'Licensed under Apache-2.0—free for personal and commercial coding projects.',
        ]}
      />

      <GitHubRepoCard
        repoName="claude-mem"
        ownerRepo="thedotmack/claude-mem"
        githubUrl="https://github.com/thedotmack/claude-mem"
        summary="Open-source persistent memory and context compression for Claude Code, Cursor, Codex, GitHub Copilot, Gemini, and other AI coding agents."
        license="Apache-2.0"
        stack="TypeScript / Node.js / SQLite"
        setupDifficulty="Beginner"
        runMode="Local & Cloud"
        lastVerified="December 2026"
        quickstartCommand="npx claude-mem install"
        securityNote="Default storage is local (~/.claude-mem/). Before enabling on client or company repositories under NDA, check whether optional cloud sync is turned off and avoid pasting raw API keys or credentials into coding agent prompts."
      />

      {/* Section 1: The Problem in Plain English */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. Why AI Coding Agents Need Persistent Memory
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          If you use Claude Code, Cursor, or any CLI coding agent on a real project, you already know this frustration: you spend 45 minutes explaining your folder structure, fixing a tricky bug, and setting coding rules. The next morning, you open a fresh session—and the agent has completely forgotten everything.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          You end up repeating the same instructions, burning extra tokens, and watching the AI re-introduce bugs you already solved yesterday. Developers call this the <strong>context reset</strong> or <strong>amnesia problem</strong>.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          <code>claude-mem</code> fixes that workflow gap quietly in the background without forcing you to manually copy-paste long project summaries into every new chat.
        </p>
      </section>

      {/* Section 2: How It Works */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. How claude-mem Works (4 Simple Steps)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Think of <code>claude-mem</code> as a lightweight project notebook that updates itself while you code. Behind the scenes, it runs a simple four-stage loop:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--purple-main)]">
              Step A • Observe
            </span>
            <h3 className="font-heading font-bold text-sm sm:text-base text-[var(--text-dark)]">
              Background Session Capture
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              As you work with your coding agent, lifecycle hooks quietly capture prompts, decisions, file changes, and tool activity without interrupting your flow.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#059669]">
              Step B • Compress
            </span>
            <h3 className="font-heading font-bold text-sm sm:text-base text-[var(--text-dark)]">
              AI-Compressed Notes
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              Instead of saving massive raw chat transcripts that waste tokens, a background worker compresses each session into short, structured observations (bug fixes, decisions, discoveries).
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
              Step C • Store Locally
            </span>
            <h3 className="font-heading font-bold text-sm sm:text-base text-[var(--text-dark)]">
              Local SQLite Database
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              By default, memories stay on your own machine inside <code>~/.claude-mem/claude-mem.db</code>. You keep ownership of your project notes and logs.
            </p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#D97706]">
              Step D • Inject
            </span>
            <h3 className="font-heading font-bold text-sm sm:text-base text-[var(--text-dark)]">
              Automatic Startup Context
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              When you open a new session in the same project, <code>claude-mem</code> retrieves a compact index of relevant past memories and injects it right into the agent&apos;s starting context.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Installation & Quickstart */}
      <WorkflowStepBlock
        title="How to Install and Start Using claude-mem"
        subtitle="Works globally on macOS, Linux, and Windows (with Node.js/Bun). Pick the interactive CLI installer for the smoothest setup."
        beforeAfter={{
          before:
            'Re-explaining your tech stack, fixed bugs, and coding rules manually every time you start a new Claude Code or Cursor session.',
          after:
            'Opening a new session where relevant past observations are automatically retrieved and ready in context.',
        }}
        prerequisites={[
          'Node.js or Bun installed locally',
          'At least one supported coding agent (Claude Code, Cursor, Codex, Gemini, OpenCode, or GitHub Copilot)',
          'Basic terminal comfort to run one npx command',
        ]}
        steps={[
          {
            title: 'Run the interactive installer',
            description:
              'This checks local dependencies, detects installed coding agents, sets up lifecycle hooks, and walks you through preferences.',
            commandOrPrompt: 'npx claude-mem install',
            snippetLabel: 'Terminal • Recommended Install',
            humanCheck:
              'Avoid bare "npm install -g claude-mem" unless you only want the library package—it will not automatically bind session lifecycle hooks.',
          },
          {
            title: 'Optional: Use visual browser onboarding',
            description:
              'If you prefer picking supported agents and preferences in a browser UI rather than terminal prompts, add the browser setup flag.',
            commandOrPrompt: 'npx claude-mem install --setup browser',
            snippetLabel: 'Terminal • Visual Setup',
          },
          {
            title: 'Or install directly inside Claude Code',
            description:
              'Claude Code users can also add claude-mem through the plugin marketplace commands.',
            commandOrPrompt: `/plugin marketplace add thedotmack/claude-mem\n/plugin install claude-mem@thedotmack-claude-mem`,
            snippetLabel: 'Claude Code Plugin Commands',
          },
          {
            title: 'Verify local storage and privacy settings',
            description:
              'Work through one normal coding session, then confirm your local memory directory exists and optional cloud sync matches your privacy comfort level.',
            commandOrPrompt: 'ls ~/.claude-mem',
            snippetLabel: 'Terminal • Verify Local Data Folder',
            humanCheck:
              'On company or client repositories, confirm whether optional cloud sync is disabled and never paste secret keys into agent prompts.',
          },
        ]}
      />

      {/* Section 4: Supported Coding Agents */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. Which AI Coding Agents Work With It?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Even though the name says <strong>claude-mem</strong>, the project is not locked to one tool. According to the official repository documentation, it supports a wide range of coding environments and agents, including:
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs sm:text-sm font-semibold text-[var(--text-dark)]">
          {[
            'Claude Code',
            'Cursor',
            'Codex',
            'GitHub Copilot',
            'Gemini CLI',
            'OpenCode',
            'OpenClaw',
            'Hermes',
          ].map((agent) => (
            <li
              key={agent}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-[var(--border-color)] text-center shadow-2xs"
            >
              {agent}
            </li>
          ))}
        </ul>
      </section>

      {/* Section 5: Honest Pros, Limitations & Privacy */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. Honest Limitations &amp; Privacy Considerations
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          No open-source tool is magic. Keep these practical caveats in mind before adding <code>claude-mem</code> to every project:
        </p>

        <Callout type="warning" title="What to Check Before Using on Client or Work Repos">
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
            <li>
              <strong>Secrets &amp; credentials:</strong> Because session events are observed automatically, avoid pasting raw API keys, passwords, or private tokens into your AI chat prompts.
            </li>
            <li>
              <strong>Local vs. cloud sync:</strong> By default data lives locally in SQLite (<code>~/.claude-mem/claude-mem.db</code>). Double-check setup options if you work under strict NDA or enterprise data rules before enabling optional cloud sync.
            </li>
            <li>
              <strong>Background overhead:</strong> A background worker and compression step run alongside your sessions, so older or heavily restricted machines should verify runtime requirements first.
            </li>
            <li>
              <strong>Compressed memory is a helper, not source of truth:</strong> Always verify important architecture decisions against your actual codebase, Git history, and tests.
            </li>
          </ul>
        </Callout>
      </section>

      {/* Section 6: Who Should Use It? */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. Who Gets the Most Value From claude-mem?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2">
            <h3 className="font-heading font-bold text-sm sm:text-base text-[#065F46]">
              Great Fit If You:
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-800">
              <li>Build multi-day or multi-week apps with Claude Code, Cursor, or CLI agents.</li>
              <li>Are tired of repeating the same project context in every new session.</li>
              <li>Prefer open-source Apache-2.0 tools with local SQLite storage.</li>
              <li>Want to switch across coding agents without starting memory from zero.</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[var(--border-color)] space-y-2">
            <h3 className="font-heading font-bold text-sm sm:text-base text-[var(--text-dark)]">
              Probably Skip If You:
            </h3>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[var(--text-muted)]">
              <li>Only run rare one-off coding questions inside a browser chat tab.</li>
              <li>Work on tightly locked-down devices where background hooks or local Node/Bun tools are disallowed.</li>
              <li>Prefer keeping every project&apos;s instructions strictly inside a single manually curated rules file.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Internal Links to Related Hubs */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[var(--border-color)] space-y-3">
        <h2 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">
          Keep Exploring on Growth Stack Guide
        </h2>
        <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
          <Link href="/topics/open-source-github/" className="text-[var(--purple-main)] hover:underline">
            Open-Source AI &amp; GitHub Repos &rarr;
          </Link>
          <span className="text-slate-300">•</span>
          <Link href="/topics/ai-coding/" className="text-[var(--purple-main)] hover:underline">
            Claude Code &amp; AI Coding Workflows &rarr;
          </Link>
          <span className="text-slate-300">•</span>
          <Link href="/tools/claude/" className="text-[var(--purple-main)] hover:underline">
            Claude Review &amp; Limits &rarr;
          </Link>
        </div>
      </section>

      {/* FAQ (matches JSON-LD FAQPage schema) */}
      <FAQ
        title="Frequently Asked Questions About claude-mem"
        items={[
          {
            question: 'What is claude-mem in simple words?',
            answer:
              'claude-mem is an open-source memory plugin for AI coding agents like Claude Code and Cursor. It saves short summaries of what you fixed and decided in each coding session, then feeds that context back automatically when you start a new session.',
          },
          {
            question: 'Is claude-mem free and open source?',
            answer:
              'Yes. The core repository on GitHub (thedotmack/claude-mem) is open source under the Apache License 2.0, which allows personal, commercial, and private use.',
          },
          {
            question: 'Where does claude-mem store my data?',
            answer:
              'By default, observations are stored locally on your machine inside ~/.claude-mem/ using an SQLite database (claude-mem.db) and local logs. Optional cloud sync is available separately.',
          },
          {
            question: 'Why should I use npx claude-mem install instead of npm install -g claude-mem?',
            answer:
              'Running npx claude-mem install runs the interactive setup that checks dependencies and wires up session lifecycle hooks for your coding agents. Installing the package globally with npm alone does not automatically configure those hooks.',
          },
          {
            question: 'Does claude-mem only work with Claude Code?',
            answer:
              'No. Official documentation lists support for multiple coding agents and tools including Claude Code, Cursor, Codex, GitHub Copilot, Gemini, OpenCode, OpenClaw, and Hermes.',
          },
        ]}
      />

      <AuthorBox />
    </div>
  );
}
