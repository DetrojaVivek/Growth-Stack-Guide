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

export default function BrowserUseExplainedArticle() {
  return (
    <div className="space-y-8 text-left leading-relaxed text-[var(--text-dark)]">
      {/* Quick Answer (SEO + GEO) */}
      <div className="p-5 rounded-2xl bg-[#F8F9FD] border-2 border-[var(--purple-main)]/30 text-xs sm:text-sm">
        <strong className="text-[var(--purple-main)] uppercase tracking-wider block font-extrabold text-[11px] mb-1">
          Quick Answer: What Is browser-use?
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          <strong>browser-use</strong> (<code>browser-use/browser-use</code>) is a free, MIT-licensed Python framework that lets AI agents operate a real web browser from plain-English instructions. Give it a goal such as checking public pricing or filling a test form, and the agent reads the page, clicks buttons, types text, and returns the answer.
        </p>
      </div>

      {/* Intro */}
      <section className="space-y-4">
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Old-school browser scripts depend on exact CSS selectors or XPath strings. When a website renames a single button or tweaks its layout, the script stops working until someone fixes it by hand.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          <strong>browser-use</strong> connects a language model directly to Chromium so the agent can inspect what is on screen, pick the next click, handle unexpected popups, and return clean text or structured data.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          This guide is based on the official repository documentation checked on December 21, 2026. You will see how the three cost layers work, how to install a pinned version in Python, what runs completely free on your laptop versus in the cloud, and the safety rules you should set before pointing an agent at real websites.
        </p>
      </section>

      <KeyTakeaways
        points={[
          'MIT-licensed open-source Python library that you can use for personal or commercial projects.',
          'Always pin an exact version when installing (for example: browser-use==1.0.12) because fast releases can break older scripts.',
          'Free locally with Playwright/Chromium and Ollama, or run in the cloud with managed browsers ($0.06/browser-hour on Browser Use Cloud) and API models.',
          'Browser agents read page DOM states on every step, so token costs climb faster than normal chat prompts.',
          'Keep agents out of banking logins, destructive admin dashboards, and CAPTCHA-gated sites.',
        ]}
      />

      {/* Hero Visual */}
      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#FAF8F2] shadow-xs">
        <picture>
          <source srcSet="/images/guides/browser-use-explained.webp" type="image/webp" />
          <img
            src="/images/guides/browser-use-explained.jpg"
            alt="browser-use AI browser agent loop showing Task Goal, LLM Brain, Playwright/Chromium actions, and Extracted Result"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          browser-use execution loop: plain-English task, model reasoning, browser action, updated page state, and final answer.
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
          <li><a href="#at-a-glance" className="hover:underline">browser-use at a glance</a></li>
          <li><a href="#how-it-works" className="hover:underline">The three layers explained</a></li>
          <li><a href="#installation" className="hover:underline">Install and first Python script</a></li>
          <li><a href="#free-vs-paid" className="hover:underline">Free local vs. cloud pricing</a></li>
          <li><a href="#cost-tips" className="hover:underline">Keeping token costs low</a></li>
          <li><a href="#use-cases" className="hover:underline">Realistic use cases</a></li>
          <li><a href="#safety-limits" className="hover:underline">Limitations and safety rules</a></li>
          <li><a href="#faq" className="hover:underline">Frequently asked questions</a></li>
        </ol>
      </nav>

      {/* 1. At a Glance */}
      <section id="at-a-glance" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. browser-use at a glance
        </h2>
        <GitHubRepoCard
          repoName="browser-use"
          ownerRepo="browser-use/browser-use"
          githubUrl="https://github.com/browser-use/browser-use"
          summary="MIT-licensed framework connecting LLMs to real Chromium browsers so agents can navigate, click, fill forms, and extract data from plain-English goals."
          license="MIT"
          stack="Python 3.11+ / Playwright / CDP / Cloud Optional"
          setupDifficulty="Intermediate"
          runMode="Local & Cloud"
          lastVerified="December 21, 2026"
          quickstartCommand="uv add 'browser-use==1.0.12'"
          securityNote="Treat untrusted web pages as potential prompt-injection sources. Run agents in isolated browser profiles without saved banking cookies, and never ask them to bypass CAPTCHAs or site terms of service."
        />

        <ToolVerdictBox
          name="browser-use (MIT open-source core)"
          verdict="A straightforward starting point when you want an AI agent to handle flexible web tasks without fragile CSS selector scripts. Watch token usage and keep human approval before any sensitive click."
          pricingStatus="Open Source"
          pricingDetail="MIT core library is $0. You pay only for cloud LLM tokens or optional Browser Use Cloud browsers ($0.06/browser-hour)."
          launchOrUpdateDate="Active in 2026"
          verifiedDate="December 21, 2026"
          handsOnStatus="Reviewed Docs & Demo"
          bestFor="Developers, researchers, and solo operators automating multi-step web tasks where no API exists."
          strengths={[
            'Adapts when buttons or page layouts change',
            'Works with free local setups (Playwright and Ollama) or cloud APIs',
            'Optional managed cloud browser removes local setup friction',
            'Short Python API that runs a first task in five lines',
          ]}
          limitations={[
            'Slower and more expensive in tokens than calling a real REST API',
            'Local models under 30B parameters often struggle on complex pages',
            'Vulnerable to prompt-injection text hidden on untrusted websites',
            'Moves fast, so unpinned upgrades can break scripts',
          ]}
          freeAlternative={{
            name: 'Playwright directly',
            note: 'faster, cheaper, and deterministic when page selectors stay stable',
          }}
          officialUrl="https://github.com/browser-use/browser-use"
          availabilityNote="Global via Python/PyPI; cloud pricing billed in USD."
        />
      </section>

      {/* 2. Three Layers */}
      <section id="how-it-works" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. The three layers (and what each one costs)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          People often ask whether browser-use is free. The easiest way to understand the bill is to split it into three parts:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <span className="font-bold text-[var(--purple-main)] block">Layer 1: Framework</span>
            <p className="text-[var(--text-muted)] leading-relaxed">
              The open-source Python library (MIT). It runs the step loop, reads DOM states, and sends actions to the browser. <strong>Cost: $0.</strong>
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <span className="font-bold text-[#059669] block">Layer 2: Browser engine</span>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Chromium running locally via Playwright (<strong>$0</strong>) or hosted on Browser Use Cloud (<strong>$0.06/browser-hour</strong>, 1-minute minimum).
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <span className="font-bold text-[#2563EB] block">Layer 3: LLM brain</span>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Local models via Ollama (<strong>$0</strong>, slower and needs solid hardware) or cloud APIs from OpenAI, Anthropic, or Gemini (pay per token).
            </p>
          </div>
        </div>
      </section>

      {/* 3. Install & Quickstart */}
      <section id="installation" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. How to install and run your first agent
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          You need <strong>Python 3.11 or newer</strong>. The maintainers recommend pinning an exact package version with <code>==</code> instead of <code>&gt;=</code> so rapid updates do not break working scripts.
        </p>

        <WorkflowStepBlock
          title="Quickstart with uv or pip"
          subtitle="Commands match the official browser-use documentation checked December 21, 2026."
          prerequisites={[
            'Python 3.11+ installed (Python 3.12 recommended)',
            'uv or pip available in your terminal',
            'Browser Use Cloud key, your own LLM API key, or local Ollama',
          ]}
          steps={[
            {
              title: 'Create a project and pin the version',
              description:
                'Use uv for a fast isolated setup, or create a standard virtual environment with pip.',
              commandOrPrompt: `# Option A: uv (recommended)\nuv init --python 3.12 my-agent && cd my-agent\nuv add 'browser-use==1.0.12'\n\n# Option B: pip (macOS / Linux)\npython3 -m venv .venv\nsource .venv/bin/activate\npip install 'browser-use==1.0.12'\n\n# Option B: pip (Windows PowerShell)\npython -m venv .venv\n.venv\\Scripts\\Activate.ps1\npip install "browser-use==1.0.12"`,
              snippetLabel: 'Terminal: install pinned version',
            },
            {
              title: 'Set your API key',
              description:
                'Store your key in a .env file, export it in your shell, or run "browser-use login" if using Browser Use Cloud.',
              commandOrPrompt: `# macOS / Linux\nexport BROWSER_USE_API_KEY=bu_...\n\n# Windows PowerShell\n$env:BROWSER_USE_API_KEY="bu_..."`,
              snippetLabel: 'Environment variable',
              humanCheck:
                'Add .env to your .gitignore before pushing any project folder to GitHub.',
            },
            {
              title: 'Save a safe read-only test script',
              description:
                'Start with a public read-only task so you can watch how the agent steps through a page without modifying any data.',
              commandOrPrompt: `from browser_use import Agent\n\nresult = Agent('Find the number of stars of the browser-use repo').run_sync()\nprint(result.final_result())`,
              snippetLabel: 'agent.py',
            },
            {
              title: 'Run the script',
              description: 'Execute it with uv (or python agent.py inside your virtual environment).',
              commandOrPrompt: 'uv run agent.py',
              snippetLabel: 'Terminal: run agent',
            },
          ]}
        />
      </section>

      {/* 4. Free vs Paid */}
      <section id="free-vs-paid" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. Free local setup vs. cloud pricing
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          For solo testing, a local stack costs nothing beyond your own hardware and electricity. For reliable recurring runs, cloud models cut down retry loops significantly.
        </p>
        <ComparisonMatrix
          title="browser-use cost comparison (local vs. cloud)"
          optionAName="Free local stack"
          optionBName="Cloud or hybrid stack"
          rows={[
            {
              feature: 'Core library',
              optionA: 'Free (MIT open source)',
              optionB: 'Free (MIT open source)',
            },
            {
              feature: 'Browser hosting',
              optionA: 'Local Playwright / Chromium ($0)',
              optionB: 'Browser Use Cloud: $0.06/browser-hour (optional proxies ~$5/GB)',
            },
            {
              feature: 'LLM brain',
              optionA: 'Local Ollama ($0; 30B+ class models help on dense pages)',
              optionB: 'OpenAI, Anthropic, or Gemini API (pay per token)',
            },
            {
              feature: 'Reliability on tricky layouts',
              optionA: 'Lower with smaller local models; higher latency',
              optionB: 'Stronger multi-step recovery on dynamic pages',
            },
            {
              feature: 'Best for',
              optionA: 'Learning, private internal pages, zero-budget experiments',
              optionB: 'Production research and dependable form workflows',
            },
          ]}
        />
      </section>

      {/* 5. Practical Token Tips */}
      <section id="cost-tips" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. Four habits that keep token bills small
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Name the exact starting URL:</strong> Telling the agent to start on <code>https://example.com/pricing</code> saves several wasted search and navigation turns.</li>
          <li><strong>Ask for short, structured output:</strong> Request a simple JSON object or bullet list instead of full-page prose summaries.</li>
          <li><strong>Test read-only tasks first:</strong> Make sure the agent reaches the right page reliably before allowing it to click submit buttons.</li>
          <li><strong>Switch back to Playwright once a flow stabilizes:</strong> After you discover the exact steps on a site that rarely changes, a plain script costs zero tokens per run.</li>
        </ul>
      </section>

      {/* 6. Use Cases */}
      <section id="use-cases" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. Realistic use cases
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Public pricing and changelog checks:</strong> Gather release notes or plan limits across several vendor pages into one table.</li>
          <li><strong>Staging QA smoke tests:</strong> Give the agent a plain-English checklist to test signup forms and navigation on your own preview app.</li>
          <li><strong>Internal back-office portals:</strong> Fill repetitive non-sensitive forms on legacy tools that lack an API or webhook.</li>
          <li><strong>Research assistants:</strong> Collect public documentation links and quick summaries before drafting reports.</li>
        </ul>
      </section>

      {/* 7. Safety & Limitations */}
      <section id="safety-limits" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          7. Limitations and safety rules
        </h2>
        <Callout type="warning" title="Read before automating real accounts">
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
            <li>
              <strong>Use real APIs first:</strong> Calling an official API or webhook is faster, cheaper, and far less brittle than driving a browser UI.
            </li>
            <li>
              <strong>Prompt injection is real:</strong> Untrusted pages can hide text instructing an agent to ignore your rules or leak data. Keep agents away from logged-in email, banking, and production cloud consoles.
            </li>
            <li>
              <strong>Follow site rules:</strong> Respect robots policies and Terms of Service. Do not automate spam, abuse logins, or attempt to bypass CAPTCHAs and access gates.
            </li>
            <li>
              <strong>Pause before irreversible clicks:</strong> Require manual approval before purchases, deletions, or external messages.
            </li>
          </ul>
        </Callout>
      </section>

      {/* Internal Links */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[var(--border-color)] space-y-3">
        <h2 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">
          Related guides on Growth Stack Guide
        </h2>
        <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
          <Link href="/topics/ai-agents/" className="text-[var(--purple-main)] hover:underline">
            AI Agents and Task Workflows hub
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/superpowers-claude-code/" className="text-[var(--purple-main)] hover:underline">
            Superpowers for Claude Code
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/claude-mem-github-persistent-memory-guide/" className="text-[var(--purple-main)] hover:underline">
            claude-mem guide
          </Link>
        </div>
      </section>

      {/* 8. FAQ */}
      <section id="faq" className="space-y-4">
        <FAQ
          title="Frequently asked questions about browser-use"
          items={[
            {
              question: 'Is browser-use free to use?',
              answer:
                'Yes. The core Python framework is open source under the MIT license. Running locally with Playwright and Ollama costs $0 in software fees. Cloud LLM APIs and Browser Use Cloud browsers ($0.06/browser-hour) are billed separately.',
            },
            {
              question: 'Can I run browser-use without paying for OpenAI or Anthropic?',
              answer:
                'Yes. You can point it at local models through Ollama. Smaller local models tend to make more navigation mistakes on dense layouts than cloud frontier models.',
            },
            {
              question: 'Why do the docs tell you to pin browser-use with ==?',
              answer:
                'Updates ship quickly and can change APIs. Pinning an exact version such as browser-use==1.0.12 keeps your scripts working until you choose to upgrade.',
            },
            {
              question: 'Should I replace Playwright scripts with browser-use?',
              answer:
                'Not when selectors are stable. Standard Playwright scripts run faster and cost zero tokens. Use browser-use when tasks cross unfamiliar or frequently changing pages.',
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
          <code>browser-use</code> is a clean MIT-licensed option for giving AI agents real browser control. Start with harmless read-only tasks locally, pin your package version, cap your steps, and keep a human in charge before clicking anything permanent.
        </p>
        <a
          href="https://github.com/browser-use/browser-use"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm transition-colors"
        >
          <span>Explore browser-use on GitHub</span>
        </a>
      </section>

      <AuthorBox />
    </div>
  );
}
