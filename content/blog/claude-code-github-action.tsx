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

export default function ClaudeCodeGitHubActionArticle() {
  return (
    <div className="space-y-8 text-left leading-relaxed text-[var(--text-dark)]">
      {/* Quick Answer (SEO + GEO) */}
      <div className="p-5 rounded-2xl bg-[#F8F9FD] border-2 border-[var(--purple-main)]/30 text-xs sm:text-sm">
        <strong className="text-[var(--purple-main)] uppercase tracking-wider block font-extrabold text-[11px] mb-1">
          Quick Answer: What Is Claude Code GitHub Action?
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          <strong><code>anthropics/claude-code-action</code></strong> is Anthropic&apos;s official MIT-licensed GitHub Action that runs Claude Code inside your GitHub Actions runners. Once configured, collaborators with write access can mention <strong><code>@claude</code></strong> in a pull request or issue comment to get code reviews, summaries, or bug-fix commits using your Anthropic API key, OAuth token, Amazon Bedrock, or Google Cloud Vertex AI account.
        </p>
      </div>

      {/* Intro */}
      <section className="space-y-4">
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Using Claude Code locally is great while you are actively coding, yet someone still has to review pull requests, summarize long threads, and patch straightforward issues when you are away from your laptop.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          The official <strong>Claude Code GitHub Action</strong> runs directly inside GitHub Actions on your own runners, avoiding third-party SaaS proxies that ask for broad repository access.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          This guide is based on the official repository documentation checked on December 21, 2026. Below you will find guided and manual YAML setup (including a safer read-only review option), permission breakdowns, authentication choices, and the main security settings to lock down on public repos.
        </p>
      </section>

      <KeyTakeaways
        points={[
          'Official MIT-licensed GitHub Action maintained by Anthropic, running inside your own GitHub Actions runners.',
          'Fastest onboarding: run "/install-github-app" inside your local Claude Code CLI.',
          'Only collaborators with repository write access can trigger @claude by default. Keep that restriction on public repos.',
          'Supports direct Anthropic API keys, OAuth tokens, Amazon Bedrock, and Google Cloud Vertex AI.',
          'Use "contents: read" instead of "contents: write" whenever you only want review comments without automated commits.',
        ]}
      />

      {/* Hero Visual */}
      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#FAF8F2] shadow-xs">
        <picture>
          <source srcSet="/images/guides/claude-code-github-action.webp" type="image/webp" />
          <img
            src="/images/guides/claude-code-github-action.jpg"
            alt="Claude Code GitHub Action workflow diagram showing @claude mention, permission gate, runner checkout, code review or fix, and PR reply"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          How anthropics/claude-code-action runs: @claude comment, write-access check, GitHub runner execution, and PR feedback.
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
          <li><a href="#at-a-glance" className="hover:underline">Action at a glance</a></li>
          <li><a href="#setup" className="hover:underline">Quick setup and starter YAML</a></li>
          <li><a href="#ready-comments" className="hover:underline">Useful @claude comments to copy</a></li>
          <li><a href="#permissions" className="hover:underline">Permissions explained</a></li>
          <li><a href="#auth-options" className="hover:underline">API key vs. Bedrock vs. Vertex AI</a></li>
          <li><a href="#security" className="hover:underline">Security checklist</a></li>
          <li><a href="#faq" className="hover:underline">Frequently asked questions</a></li>
        </ol>
      </nav>

      {/* 1. At a Glance */}
      <section id="at-a-glance" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. Claude Code GitHub Action at a glance
        </h2>
        <GitHubRepoCard
          repoName="claude-code-action"
          ownerRepo="anthropics/claude-code-action"
          githubUrl="https://github.com/anthropics/claude-code-action"
          summary="Official GitHub Action from Anthropic that responds to @claude mentions on pull requests and issues to review code, answer questions, and push fixes."
          license="MIT"
          stack="GitHub Actions YAML / Anthropic API, OAuth, Bedrock, or Vertex"
          setupDifficulty="Beginner"
          runMode="Cloud"
          lastVerified="December 21, 2026"
          quickstartCommand="/install-github-app"
          securityNote="Keep the default write-access check enabled on public repos. Avoid setting allowed_non_write_users: '*' on workflows with write tokens or broad cloud roles."
        />

        <ToolVerdictBox
          name="Claude Code GitHub Action"
          verdict="The cleanest way to bring AI code reviews and issue-to-PR fixes into GitHub without handing repo permissions to a third-party wrapper service."
          pricingStatus="Open Source"
          pricingDetail="MIT-licensed action is free. You pay only for GitHub Actions minutes (when applicable) and model usage through Anthropic, Bedrock, or Vertex AI."
          launchOrUpdateDate="Active in 2026"
          verifiedDate="December 21, 2026"
          handsOnStatus="Reviewed Docs & Demo"
          bestFor="Solo maintainers, open-source projects, and teams that do reviews inside GitHub PRs."
          strengths={[
            'Official Anthropic integration with guided /install-github-app setup',
            'Runs inside your own GitHub Actions runners',
            'Supports Anthropic API key, OAuth token, AWS Bedrock, and GCP Vertex AI',
            'Default write-access check plus subprocess env scrubbing',
          ]}
          limitations={[
            'Model calls require paid API/cloud credits or a valid OAuth token',
            'Opening triggers to non-write users on public repos creates prompt-injection risk',
            'AI-generated commits still need human review before merging to main',
            'Large, frequent PR runs can burn GitHub Actions minutes quickly',
          ]}
          freeAlternative={{
            name: 'Standard GitHub Actions linters + local Claude Code CLI',
            note: 'if you want zero automated CI model costs',
          }}
          officialUrl="https://github.com/anthropics/claude-code-action"
          availabilityNote="Global via GitHub Actions; Bedrock and Vertex depend on cloud regions."
        />
      </section>

      {/* 2. Setup & YAML */}
      <section id="setup" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. How to install and configure the workflow
        </h2>
        <WorkflowStepBlock
          title="Set up @claude in your GitHub repository"
          subtitle="Use guided CLI setup for the fastest start, or copy the YAML below for full manual control."
          beforeAfter={{
            before:
              'Cloning every teammate’s PR branch locally just to run an initial review or small patch.',
            after:
              'Posting "@claude review this PR for edge cases" inside GitHub and reading structured notes right on the thread.',
          }}
          prerequisites={[
            'Admin access on the GitHub repository',
            'Anthropic API key (or OAuth token, Amazon Bedrock, or Google Vertex AI credentials)',
            'GitHub Actions enabled in repo settings',
          ]}
          steps={[
            {
              title: 'Option A: Guided CLI setup (recommended)',
              description:
                'Run this command inside Claude Code from your repository root. It helps install the GitHub App, configure secrets, and open a setup pull request.',
              commandOrPrompt: '/install-github-app',
              snippetLabel: 'Claude Code CLI',
            },
            {
              title: 'Option B: Read-only review workflow (safest manual start)',
              description:
                'Install the official app from github.com/apps/claude, store ANTHROPIC_API_KEY in Settings > Secrets and variables > Actions, and save this YAML to review PRs without granting commit rights:',
              commandOrPrompt: `name: Claude Code Review

on:
  issue_comment:
    types: [created]
  pull_request_review_comment:
    types: [created]

jobs:
  claude:
    if: contains(github.event.comment.body, '@claude')
    runs-on: ubuntu-latest

    permissions:
      contents: read
      pull-requests: write
      issues: write
      id-token: write

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        with:
          persist-credentials: false

      - name: Run Claude Code Action
        uses: anthropics/claude-code-action@v1
        with:
          anthropic_api_key: \${{ secrets.ANTHROPIC_API_KEY }}`,
              snippetLabel: '.github/workflows/claude.yml (read-only code review)',
              humanCheck:
                'Switch "contents: read" to "contents: write" only when you want Claude to push fix commits and branches.',
            },
            {
              title: 'Test with a small @claude comment',
              description:
                'From your maintainer account, comment on an open PR to confirm the workflow triggers cleanly.',
              commandOrPrompt: '@claude Summarize this pull request and flag any missing edge cases or tests.',
              snippetLabel: 'PR comment test',
            },
          ]}
        />
      </section>

      {/* 3. Ready-to-copy comments */}
      <section id="ready-comments" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. Three @claude comments you can copy right away
        </h2>
        <div className="space-y-3 text-xs sm:text-sm">
          {[
            ['Bug-risk review', '@claude Review the diff for null checks, error handling gaps, and accidental breaking changes. Keep feedback concise.'],
            ['Missing test ideas', '@claude List the top 3 unit tests we should add for this change, with brief input/output descriptions.'],
            ['Issue triage (on an Issue)', '@claude Reproduce what this issue asks for in plain English and point to the files most likely involved.'],
          ].map(([label, text]) => (
            <div key={label} className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
              <strong className="text-[var(--text-dark)] block">{label}</strong>
              <code className="block font-mono text-xs bg-[var(--bg-main)] p-2.5 rounded-lg border border-[var(--border-color)]">
                {text}
              </code>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Permissions */}
      <section id="permissions" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. What each GitHub permission does
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          {[
            ['contents: read / write', 'Use "read" for review-only feedback. Use "write" only when Claude should push commits or branches.'],
            ['pull-requests: write', 'Allows posting PR summaries, review notes, and inline comments.'],
            ['issues: write', 'Allows replying to GitHub Issue discussions when mentioned.'],
            ['id-token: write', 'Required for OIDC and Workload Identity Federation authentication flows.'],
          ].map(([perm, desc]) => (
            <div key={perm} className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1">
              <code className="text-xs font-mono font-bold text-[var(--purple-main)] block">
                {perm}
              </code>
              <p className="text-[var(--text-muted)] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Auth Options */}
      <section id="auth-options" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. Anthropic API key vs. Bedrock vs. Vertex AI
        </h2>
        <ComparisonMatrix
          title="Authentication choices in GitHub Actions"
          optionAName="Anthropic API key / OAuth"
          optionBName="Amazon Bedrock / Vertex AI"
          rows={[
            {
              feature: 'Best for',
              optionA: 'Solo maintainers, indie repos, and small teams',
              optionB: 'Organizations with existing AWS or Google Cloud billing and IAM rules',
            },
            {
              feature: 'Setup effort',
              optionA: 'Low (one repository secret)',
              optionB: 'Medium (IAM role plus OIDC / Workload Identity Federation)',
            },
            {
              feature: 'Billing path',
              optionA: 'Direct through Anthropic',
              optionB: 'Inside your AWS or GCP cloud account',
            },
          ]}
        />
      </section>

      {/* 6. Security Checklist */}
      <section id="security" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. Security checklist before enabling on public repos
        </h2>
        <Callout type="warning" title="Be careful with allowed_non_write_users">
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
            <li>
              <strong>Keep write-access restriction enabled:</strong> By default, only collaborators with write access can trigger <code>@claude</code>. Setting <code>allowed_non_write_users: &quot;*&quot;</code> opens the runner to anyone on the internet on a public repo.
            </li>
            <li>
              <strong>Assume PR text can be hostile:</strong> Untrusted PR diffs or issue comments can carry prompt-injection instructions. While the action turns on subprocess environment scrubbing (<code>CLAUDE_CODE_SUBPROCESS_ENV_SCRUB=1</code>) and Linux isolation when non-write users are enabled, never mix wildcard triggers with write permissions or broad cloud roles.
            </li>
            <li>
              <strong>Limit tools and pin versions:</strong> Restrict commands via <code>--allowedTools</code> in <code>claude_args</code>, and pin exact tags or commit SHAs in production workflows.
            </li>
            <li>
              <strong>Review merges like a human PR:</strong> Check tests, diffs, and secrets before merging AI commits into <code>main</code>.
            </li>
          </ul>
        </Callout>
      </section>

      {/* Internal Links */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[var(--border-color)] space-y-3">
        <h2 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">
          Build your full AI coding setup
        </h2>
        <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
          <Link href="/blog/superpowers-claude-code/" className="text-[var(--purple-main)] hover:underline">
            Superpowers for Claude Code
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/claude-mem-github-persistent-memory-guide/" className="text-[var(--purple-main)] hover:underline">
            claude-mem (persistent memory)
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
          title="Frequently asked questions about Claude Code GitHub Action"
          items={[
            {
              question: 'Is anthropics/claude-code-action free?',
              answer:
                'The GitHub Action code itself is MIT-licensed and free to install. You pay for GitHub Actions runner minutes (if applicable) and API or cloud model usage through Anthropic, Bedrock, or Vertex AI.',
            },
            {
              question: 'Can strangers trigger @claude on my public repo?',
              answer:
                'No. Only users with repository write access can trigger the action by default. Avoid opening allowed_non_write_users unless you accept prompt-injection risks and lock permissions down tightly.',
            },
            {
              question: 'Can I use it strictly for code reviews without allowing commits?',
              answer:
                'Yes. Set "contents: read" instead of "contents: write" so Claude can review diffs and leave comments without modifying branches.',
            },
            {
              question: 'Should I hardcode a model version in my YAML?',
              answer:
                'Usually no. Leaving the default avoids breaking when older model IDs are retired. If your team needs a pinned model via claude_args, check Anthropic’s current model documentation first.',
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
          Running Claude Code inside GitHub Actions cuts down the constant back-and-forth between PR threads and your local terminal. Start with the read-only review YAML, keep collaborator-only triggers enabled, and let a human hit merge.
        </p>
        <a
          href="https://github.com/anthropics/claude-code-action"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm transition-colors"
        >
          <span>View claude-code-action on GitHub</span>
        </a>
      </section>

      <AuthorBox />
    </div>
  );
}
