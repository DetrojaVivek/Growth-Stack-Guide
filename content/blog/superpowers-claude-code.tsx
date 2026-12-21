import React from 'react';
import Link from 'next/link';
import KeyTakeaways from '@/components/KeyTakeaways';
import ComparisonMatrix from '@/components/ComparisonMatrix';
import Callout from '@/components/Callout';
import FAQ from '@/components/FAQ';
import AuthorBox from '@/components/AuthorBox';
import {
  GitHubRepoCard,
  ToolVerdictBox,
  WorkflowStepBlock,
} from '@/components/editorial';

export default function SuperpowersClaudeCodeArticle() {
  return (
    <div className="space-y-8 text-left leading-relaxed text-[var(--text-dark)]">
      {/* Quick Answer (SEO + GEO) */}
      <div className="p-5 rounded-2xl bg-[#F8F9FD] border-2 border-[var(--purple-main)]/30 text-xs sm:text-sm">
        <strong className="text-[var(--purple-main)] uppercase tracking-wider block font-extrabold text-[11px] mb-1">
          Quick Answer: What Is obra/superpowers?
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          <strong>Superpowers</strong> (<code>obra/superpowers</code>, created by Jesse Vincent) is a free, MIT-licensed collection of Markdown skills that teaches coding agents like Claude Code, Cursor, Codex, and OpenCode to follow a disciplined engineering workflow: brainstorm first, write a plan, isolate work in a Git worktree, write a failing test before coding (TDD), implement the minimal change, run a code review, and wrap up the branch cleanly.
        </p>
      </div>

      {/* Intro */}
      <section className="space-y-4">
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          AI coding assistants are fast enough to create a mess in seconds. Ask for a medium-sized feature and a default agent often edits six files immediately, skips edge cases, forgets tests, and leaves you unwinding a tangle of half-finished changes.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          <strong>Superpowers</strong> keeps your existing model and adds a lightweight rulebook made of readable Markdown files (<code>SKILL.md</code>). The agent pauses long enough to agree on a plan, test its assumptions, and keep risky work on separate branches.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          This guide is based on the official repository documentation checked on December 21, 2026. You will find what skills come in the repo, how to install it cleanly in Claude Code (plus Cursor, Codex, and OpenCode), and when it makes more sense to skip it.
        </p>
      </section>

      <KeyTakeaways
        points={[
          'Free, MIT-licensed Markdown skills framework with no separate subscription or server.',
          'Tightest integration is in Claude Code via the plugin marketplace and session-start hooks.',
          'Enforces brainstorming, written plans, Git worktrees, Test-Driven Development (TDD), and code review.',
          'Uses more tokens and turns than direct prompting, so save it for real features and refactors.',
          'Works well alongside claude-mem for session memory and Claude Code GitHub Action for PR reviews.',
        ]}
      />

      {/* Hero Visual */}
      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#FAF8F2] shadow-xs">
        <picture>
          <source srcSet="/images/guides/superpowers-claude-code.webp" type="image/webp" />
          <img
            src="/images/guides/superpowers-claude-code.jpg"
            alt="Superpowers 7-stage engineering workflow for Claude Code: Brainstorm, Git Worktree, Plan, Execute, TDD, Code Review, and Finish Branch"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          The Superpowers workflow: brainstorm, plan, isolate in a Git worktree, run TDD, and review before merging.
        </figcaption>
      </figure>

      {/* TOC */}
      <nav
        aria-label="Table of contents"
        className="p-5 rounded-2xl bg-white border border-[var(--border-color)] space-y-2 text-xs sm:text-sm"
      >
        <strong className="font-heading font-bold text-[var(--text-dark)] block uppercase tracking-wider text-xs">
          In this guide
        </strong>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 list-decimal pl-5 text-[var(--purple-main)] font-medium">
          <li><a href="#at-a-glance" className="hover:underline">Superpowers at a glance</a></li>
          <li><a href="#core-skills" className="hover:underline">Core skills inside the repo</a></li>
          <li><a href="#installation" className="hover:underline">How to install in Claude Code</a></li>
          <li><a href="#other-agents" className="hover:underline">Cursor, Codex, and OpenCode notes</a></li>
          <li><a href="#when-to-use" className="hover:underline">When to use it vs. skip it</a></li>
          <li><a href="#limitations" className="hover:underline">Honest limitations</a></li>
          <li><a href="#faq" className="hover:underline">Frequently asked questions</a></li>
        </ol>
      </nav>

      {/* 1. At a Glance */}
      <section id="at-a-glance" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. Superpowers at a glance
        </h2>
        <GitHubRepoCard
          repoName="Superpowers"
          ownerRepo="obra/superpowers"
          githubUrl="https://github.com/obra/superpowers"
          summary="Open-source agentic skills framework and structured development methodology for Claude Code, Cursor, Codex, OpenCode, and other CLI coding agents."
          license="MIT"
          stack="Markdown Skills (SKILL.md) / Shell / Plugin Hooks"
          setupDifficulty="Beginner"
          runMode="Local"
          lastVerified="December 21, 2026"
          quickstartCommand="/plugin marketplace add obra/superpowers-marketplace"
          securityNote="Superpowers consists of Markdown instructions and helper scripts. Skim any third-party skill files before installing them globally on client or company repositories."
        />

        <ToolVerdictBox
          name="Superpowers (obra/superpowers)"
          verdict="A clean, zero-cost process upgrade for Claude Code when you want predictable plans, real tests, and tidy diffs on multi-file changes."
          pricingStatus="Open Source"
          pricingDetail="MIT-licensed and free. Extra planning and review turns consume more tokens from your existing model plan or API key."
          launchOrUpdateDate="Active in 2026"
          verifiedDate="December 21, 2026"
          handsOnStatus="Reviewed Docs & Demo"
          bestFor="Solo developers, technical founders, and small teams building production features in Claude Code."
          strengths={[
            'Slows rushed edits down with clear brainstorming and planning gates',
            'Encourages Test-Driven Development (TDD) and isolated Git worktrees',
            'Readable Markdown skill files you can inspect and adapt',
            'Native session-start hooks inside Claude Code',
          ]}
          limitations={[
            'Higher token spend and more turns per task than raw prompting',
            'Less consistent in Cursor unless backed up by project rules',
            'Strict Codex sandboxes can block worktree or subagent scripts',
            'Too heavy for quick typo fixes or tiny CSS tweaks',
          ]}
          freeAlternative={{
            name: 'A short CLAUDE.md or AGENTS.md file',
            note: 'better fit if you only need 10 lines of repo-specific rules',
          }}
          officialUrl="https://github.com/obra/superpowers"
          availabilityNote="Global; runs wherever your coding agent runs."
        />
      </section>

      {/* 2. Core Skills */}
      <section id="core-skills" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. Core skills inside the repo
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Every workflow lives inside <code>skills/</code> as plain Markdown instructions the agent loads when relevant:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          {[
            ['using-superpowers & diagnosing-superpowers', 'Startup instructions telling Claude Code to look for matching skills before changing files.'],
            ['brainstorming', 'Asks clarifying questions and outlines design trade-offs before code gets written.'],
            ['writing-plans & executing-plans', 'Turns a broad goal into small, reviewable steps with checks after each stage.'],
            ['dispatching-parallel-agents', 'Splits independent subtasks so multiple agents can work without colliding.'],
            ['using-git-worktrees', 'Moves risky work onto an isolated branch so your main checkout stays clean.'],
            ['TDD & systematic debugging', 'Writes failing tests first, hunts root causes, and checks green test output.'],
            ['requesting-code-review & receiving-code-review', 'Runs pre-merge checklists and responds carefully to review notes.'],
            ['finishing-a-development-branch', 'Verifies tests and guides clean merge or PR wrap-up.'],
          ].map(([name, desc]) => (
            <div key={name} className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1">
              <code className="text-[11px] font-mono font-bold text-[var(--purple-main)] block">
                {name}
              </code>
              <p className="text-[var(--text-muted)] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Installation */}
      <section id="installation" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. How to install Superpowers in Claude Code
        </h2>
        <WorkflowStepBlock
          title="Three setup options for obra/superpowers"
          subtitle="The plugin marketplace path gives you automatic session-start hooks in Claude Code."
          beforeAfter={{
            before:
              'Typing a feature request and watching the agent rewrite six files with zero plan or tests.',
            after:
              'Reviewing a short spec first, working in a clean Git worktree, writing failing tests, and verifying every diff.',
          }}
          prerequisites={[
            'Claude Code CLI installed (or Cursor, Codex, or OpenCode)',
            'Git initialized inside your project folder',
          ]}
          steps={[
            {
              title: 'Option A: Claude Code plugin marketplace (recommended)',
              description:
                'Run both commands inside Claude Code so startup hooks load automatically in every new session.',
              commandOrPrompt: `/plugin marketplace add obra/superpowers-marketplace\n/plugin install superpowers@superpowers-marketplace`,
              snippetLabel: 'Claude Code CLI',
            },
            {
              title: 'Option B: Project-level install with skills CLI',
              description:
                'Copy the skill files directly into your repo’s local .claude/skills/ directory:',
              commandOrPrompt: 'npx skills add obra/superpowers --skill superpowers --agent claude-code',
              snippetLabel: 'Terminal: local project install',
            },
            {
              title: 'Option C: Manual copy',
              description:
                'Copy the SKILL.md folders into ~/.claude/plugins/superpowers/ if your machine restricts CLI installers.',
              humanCheck:
                'Open a fresh Claude Code session after installation so the startup hook picks up the new skills.',
            },
          ]}
        />
      </section>

      {/* 4. Other Agents */}
      <section id="other-agents" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. Cursor, Codex, and OpenCode notes
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Claude Code gives you the smoothest hook support today. Other tools work too, with a few practical quirks:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Cursor:</strong> Use <code>/add-plugin superpowers</code>, and back up your favorite rules inside <code>.cursorrules</code> because Cursor can occasionally skip Markdown skills during fast inline edits.</li>
          <li><strong>OpenCode:</strong> Works nicely with open-source CLI setups, though how strictly the agent follows each step depends on the underlying model you pick.</li>
          <li><strong>Codex (CLI and App):</strong> Supports native skills, though strict sandboxing (network off or restricted subprocesses) can block parallel subagent or Git worktree scripts.</li>
          <li><strong>Other CLIs:</strong> Community install paths also exist for Gemini CLI, GitHub Copilot CLI, Devin CLI, and Kilo CLI.</li>
        </ul>
      </section>

      {/* 5. When to Use vs Skip */}
      <section id="when-to-use" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. When to use it vs. skip it
        </h2>
        <ComparisonMatrix
          title="Direct prompting vs. Superpowers"
          optionAName="Superpowers"
          optionBName="Direct prompting"
          rows={[
            {
              feature: 'Best tasks',
              optionA: 'Multi-file features, bug hunts, and production refactors',
              optionB: 'Typos, quick CSS tweaks, and one-off scripts',
            },
            {
              feature: 'Before editing code',
              optionA: 'Clarifies requirements and writes a short plan',
              optionB: 'Starts editing files right away',
            },
            {
              feature: 'Testing habit',
              optionA: 'Writes failing test first (TDD)',
              optionB: 'Only adds tests when reminded',
            },
            {
              feature: 'Token spend upfront',
              optionA: 'Higher upfront (often fewer rework loops later)',
              optionB: 'Lower upfront (can rise fast if bugs pile up)',
            },
          ]}
        />
      </section>

      {/* 6. Limitations */}
      <section id="limitations" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. Honest limitations
        </h2>
        <Callout type="warning" title="Keep these trade-offs in mind">
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
            <li>
              <strong>Token and time overhead:</strong> Planning dialogues, TDD loops, and review checklists add extra turns. On metered API billing, expect higher upfront token usage.
            </li>
            <li>
              <strong>Feels slow for small changes:</strong> If you just want to rename a variable or update a sentence, running a 7-stage process wastes minutes.
            </li>
            <li>
              <strong>Terminal-first bias:</strong> Developers who prefer rapid visual diffs inside Cursor sometimes find terminal worktree workflows clunky compared to direct editor changes.
            </li>
          </ul>
        </Callout>
      </section>

      {/* Internal Links */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[var(--border-color)] space-y-3">
        <h2 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">
          Complete your Claude Code setup
        </h2>
        <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
          <Link href="/blog/claude-mem-github-persistent-memory-guide/" className="text-[var(--purple-main)] hover:underline">
            claude-mem (persistent memory)
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/claude-code-github-action/" className="text-[var(--purple-main)] hover:underline">
            Claude Code GitHub Action
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/topics/ai-coding/" className="text-[var(--purple-main)] hover:underline">
            Claude Code and AI Coding hub
          </Link>
        </div>
      </section>

      {/* 7. FAQ */}
      <section id="faq" className="space-y-4">
        <FAQ
          title="Frequently asked questions about Superpowers"
          items={[
            {
              question: 'Is obra/superpowers free and open source?',
              answer:
                'Yes. Superpowers is MIT-licensed and free to inspect, use, and customize. You only pay for whatever coding agent or API model you already run.',
            },
            {
              question: 'Does Superpowers replace CLAUDE.md?',
              answer:
                'No. Keep project commands, folder rules, and conventions inside CLAUDE.md. Superpowers sits beside it to enforce a structured development process.',
            },
            {
              question: 'Which coding agent works best with Superpowers?',
              answer:
                'Claude Code currently has the most consistent experience because its plugin marketplace supports session-start hooks.',
            },
            {
              question: 'Should I run Superpowers on every tiny prompt?',
              answer:
                'No. Turn to it for multi-file features, tricky debugging, and refactors. Use plain prompts for quick one-line fixes.',
            },
          ]}
        />
      </section>

      {/* Final Verdict */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-navy)] text-white space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
          Bottom line
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          If Claude Code feels blazingly fast yet occasionally careless on bigger edits, <code>obra/superpowers</code> fixes that habit with plain MIT-licensed Markdown files. Pair it with <code>claude-mem</code> for session memory and keep it for tasks where clean tests matter.
        </p>
        <a
          href="https://github.com/obra/superpowers"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm transition-colors"
        >
          <span>View Superpowers on GitHub</span>
        </a>
      </section>

      <AuthorBox />
    </div>
  );
}
