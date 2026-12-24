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
  CopyCommandButton,
} from '@/components/editorial';

const AI_SETUP_PROMPT = `Help me set up FreeLLMAPI (https://github.com/tashfeenahmed/freellmapi) safely on localhost only.

First, detect my operating system (Windows, macOS, or Linux) and check whether Docker Desktop, Git, and Node.js 20+ are installed.
Then walk me through or run these steps:
1. Prefer Docker Compose if Docker is running. Otherwise clone the repo and let me inspect README.md and package.json before running npm install.
2. Do NOT run any blind "curl ... | bash" installer script without showing me the script contents first.
3. Generate a 64-character hex ENCRYPTION_KEY locally (without printing it in shared logs) and save it only in .env.
4. Keep HOST_BIND on 127.0.0.1 and PORT on 3001 (if 3001 is busy, tell me which process owns it before choosing another port).
5. Start the server, confirm http://localhost:3001 loads, and leave the built-in MCP toggle OFF until I ask to turn it on.
6. Stop and remind me to paste 2 or 3 free provider keys myself inside the web UI, generate a unified freellmapi bearer token, and make sure .env stays out of Git.`;

const CLAUDE_CODE_CONNECT_PROMPT = `I already have FreeLLMAPI running at http://localhost:3001 with 2 free provider keys added and a unified bearer token ready.
Walk me through connecting my coding client (specify: Claude Code, Cursor, or Cline) step by step:
1. Show the command for my OS (PowerShell or bash) to set FREELLMAPI_API_KEY without echoing the secret value into chat.
2. Preview config changes first with --dry-run (for Claude Code: npx freellmapi setup-claude --url http://localhost:3001 --dry-run).
3. Show the exact steps to disconnect and revert back to my default Anthropic or OpenAI settings whenever I want.`;

const PRIVACY_CHECK_PROMPT = `I am considering adding [Provider Name] free API tier to my local FreeLLMAPI router.
Check this provider's official API terms and data privacy page: [paste URL or policy text].
Summarize in plain English:
1. Do they log prompts or responses on the free tier?
2. Can they use my prompts to train models?
3. What are the current requests-per-minute, requests-per-day, or token limits?
4. Is phone verification or a credit card required for my country?
If anything is missing from the page, say "Not stated" instead of guessing.`;

const DOCKER_COMMANDS = `git clone https://github.com/tashfeenahmed/freellmapi.git
cd freellmapi

# macOS / Linux: generate ENCRYPTION_KEY (64 hex chars)
openssl rand -hex 32

# Windows PowerShell (or cross-platform Node):
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Copy env template, paste your ENCRYPTION_KEY, keep HOST_BIND=127.0.0.1 and PORT=3001
cp .env.example .env
docker compose up -d`;

const CONNECT_CLAUDE_MAC_LINUX = `export FREELLMAPI_API_KEY='your_unified_freellmapi_key'
npx freellmapi setup-claude --url http://localhost:3001 --dry-run
npx freellmapi setup-claude --url http://localhost:3001`;

const CONNECT_CLAUDE_WIN = `$env:FREELLMAPI_API_KEY='your_unified_freellmapi_key'
npx freellmapi setup-claude --url http://localhost:3001 --dry-run
npx freellmapi setup-claude --url http://localhost:3001`;

const MCP_ENABLE_CURL = `curl -X PUT http://localhost:3001/api/settings/enable-mcp`;

export default function FreeLlmApiGuideArticle() {
  return (
    <div className="space-y-8 text-left leading-relaxed text-[var(--text-dark)]">
      {/* Quick Answer for Search & AI Engines */}
      <div className="p-5 rounded-2xl bg-[#F8F9FD] border-2 border-[var(--purple-main)]/30 text-xs sm:text-sm">
        <strong className="text-[var(--purple-main)] uppercase tracking-wider block font-extrabold text-[11px] mb-1">
          Quick Answer
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          <strong>FreeLLMAPI</strong> (<code>tashfeenahmed/freellmapi</code>) is an MIT-licensed, self-hosted API router that puts your own free-tier keys from services like Groq, Google AI Studio, Mistral, NVIDIA NIM, and OpenRouter behind one local URL (<code>http://localhost:3001/v1</code>). The headline &quot;10.1 billion free tokens per month&quot; adds up the theoretical free caps across 87 separate providers. You get zero free credits built in, and connecting Claude Code routes requests to free alternative models rather than Anthropic Claude models.
        </p>
      </div>

      {/* Opening */}
      <section className="space-y-4">
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Scroll through GitHub trending lists, X, or YouTube Shorts right now and you will run into posts promising &quot;10.1 billion free tokens a month&quot; and &quot;unlimited Claude Code&quot; through FreeLLMAPI. Then you clone the repo, open the dashboard, and see a blank form asking for API keys.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Even without free built-in credits, the tool earns its spot on a learner&apos;s laptop. Anyone who has tested five free API providers in one weekend knows how annoying HTTP 429 rate-limit errors get. FreeLLMAPI puts those keys behind one encrypted local endpoint so your script or coding client rolls over to a backup key automatically instead of crashing.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          This evaluation draws directly from the official GitHub repository documentation checked on December 24, 2026. If you want a realistic view of the math, environment variables, Windows and macOS commands, built-in MCP toggle, and privacy trade-offs before running anything locally, start below.
        </p>
      </section>

      <KeyTakeaways
        points={[
          'FreeLLMAPI is MIT-licensed and free to run locally, with zero bundled credits. It operates strictly on a bring-your-own-key (BYOK) model.',
          'The 10.1B monthly token figure totals 87 separate providers and 1,313 endpoints. Earlier articles still quote 34 providers (~635 endpoints) from an older catalog.',
          'Pointing Claude Code at /v1/messages does NOT unlock free Claude Opus or Sonnet. Responses come from whichever free alternative model handles the call.',
          'Three env vars matter most: ENCRYPTION_KEY (required 64-char hex), PORT (default 3001), and HOST_BIND (keep 127.0.0.1 for local use).',
          'Built-in MCP (/mcp) stays turned off by default on fresh installs until you enable it from the Keys page or API.',
        ]}
      />

      {/* Hero Visual */}
      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#FAF8F2] shadow-xs">
        <picture>
          <source srcSet="/images/guides/freellmapi-setup-guide-truth.webp" type="image/webp" />
          <img
            src="/images/guides/freellmapi-setup-guide-truth.jpg"
            alt="Diagram showing a coding terminal connected through an encrypted localhost FreeLLMAPI router that pauses a rate-limited provider and routes traffic to an active fallback provider"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          Local routing flow: when Provider A hits an HTTP 429 rate limit, FreeLLMAPI cools it down and forwards the next request to Provider B.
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
          <li><a href="#viral-claim" className="hover:underline">The math behind 10.1B free tokens</a></li>
          <li><a href="#architecture" className="hover:underline">How routing and key encryption work</a></li>
          <li><a href="#which-models" className="hover:underline">Which models answer Claude Code</a></li>
          <li><a href="#env-vars" className="hover:underline">Required environment variables</a></li>
          <li><a href="#setup" className="hover:underline">Safe localhost setup (Windows &amp; Mac)</a></li>
          <li><a href="#mcp-server" className="hover:underline">Using the built-in /mcp endpoint</a></li>
          <li><a href="#providers" className="hover:underline">Starter free-tier providers to try</a></li>
          <li><a href="#comparison" className="hover:underline">FreeLLMAPI vs. OmniRoute vs. LiteLLM</a></li>
          <li><a href="#troubleshooting" className="hover:underline">Troubleshooting and reverting safely</a></li>
          <li><a href="#verdict" className="hover:underline">Who should skip it</a></li>
          <li><a href="#faq" className="hover:underline">FAQ</a></li>
        </ol>
      </nav>

      {/* Repo Snapshot */}
      <section className="space-y-4">
        <GitHubRepoCard
          repoName="FreeLLMAPI"
          ownerRepo="tashfeenahmed/freellmapi"
          githubUrl="https://github.com/tashfeenahmed/freellmapi"
          summary="MIT-licensed local API gateway and React dashboard that puts your free-tier API keys behind one OpenAI- and Anthropic-compatible endpoint on localhost:3001/v1."
          license="MIT"
          stack="Node.js 20+ / Express / Docker / SQLite (AES-256-GCM) / React"
          setupDifficulty="Intermediate"
          runMode="Local"
          lastVerified="December 24, 2026"
          quickstartCommand="git clone https://github.com/tashfeenahmed/freellmapi.git"
          securityNote="Keep HOST_BIND on 127.0.0.1 for personal use. If you switch to 0.0.0.0 for LAN access, the server requires a one-time setup code from its logs to block unauthorized account creation."
        />

        <ToolVerdictBox
          name="FreeLLMAPI (tashfeenahmed/freellmapi)"
          verdict="Useful open-source utility if you already maintain two or three free-tier LLM accounts and want one local URL with automatic 429 cooldowns. Ignore social posts claiming free Claude Opus tokens."
          pricingStatus="Open Source"
          pricingDetail="MIT-licensed core costs $0. You supply your own upstream free-tier API keys."
          launchOrUpdateDate="Active in 2026"
          verifiedDate="December 24, 2026"
          handsOnStatus="Reviewed Docs & Demo"
          bestFor="Students, hobbyists, and solo builders testing scripts across multiple free API tiers."
          strengths={[
            'Speaks both OpenAI (/v1/chat/completions, /v1/responses) and Anthropic (/v1/messages) formats',
            'Encrypts saved keys in local SQLite with AES-256-GCM and issues one unified bearer token',
            'Automatic cooldown and failover when an upstream endpoint throws HTTP 429 or 5xx',
            'Includes React dashboard, OpenAPI viewer (/v1/docs), and optional MCP server (/mcp)',
          ]}
          limitations={[
            'Zero free tokens shipped out of the box (strictly bring-your-own-key)',
            'Routes Claude Code calls to alternative free models, never Anthropic Claude',
            'Long multi-file agent turns burn through free-tier minute limits fast',
            'Free-tier privacy rules vary widely across providers and change without notice',
          ]}
          freeAlternative={{
            name: 'Direct Google AI Studio / Groq keys or local Ollama',
            note: 'easier when you only use one provider or need offline privacy',
          }}
          officialUrl="https://github.com/tashfeenahmed/freellmapi"
          availabilityNote="Self-hosted worldwide; individual provider sign-ups and phone checks vary by country (including India and the US)."
        />
      </section>

      {/* 1. The 10.1B Claim */}
      <section id="viral-claim" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. Where the &quot;10.1 billion free tokens&quot; number comes from
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Think of FreeLLMAPI like a power strip with 87 empty sockets. The power strip itself generates zero electricity. What it does is combine whatever cords you plug in.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          According to the repository catalog as of December 24, 2026, FreeLLMAPI lists <strong>87 supported providers</strong> and <strong>1,313 free model endpoints</strong>. Adding every provider&apos;s maximum theoretical monthly allowance produces roughly <strong>10.1 billion tokens per month</strong>. In practice, your personal ceiling equals only the free accounts you create and paste in. Registering two or three accounts takes ten minutes; registering all 87 means managing dozens of passwords, phone verifications, and shifting terms of service.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          If you read older blog posts citing &quot;34 providers&quot; or &quot;~635 endpoints,&quot; they are describing an earlier catalog snapshot before more endpoints were added.
        </p>

        <ComparisonMatrix
          title="Marketing headline vs. realistic weekend setup"
          optionAName="Viral Headline (All 87 Providers)"
          optionBName="Realistic Starter Setup (2 to 3 Providers)"
          rows={[
            {
              feature: 'Accounts to register',
              optionA: '87 separate provider sign-ups',
              optionB: '2 or 3 free accounts you already trust',
            },
            {
              feature: 'Monthly token ceiling',
              optionA: '~10.1B theoretical combined across separate endpoints',
              optionB: 'Only the daily/monthly limits on those 2 or 3 keys',
            },
            {
              feature: 'Setup & upkeep time',
              optionA: 'Hours, plus broken keys whenever terms shift',
              optionB: 'Roughly 10 minutes to configure and maintain',
            },
            {
              feature: 'Best real use',
              optionA: 'Catalog ceiling for bragging rights',
              optionB: 'Learning scripts, small CLI demos, weekend prototypes',
            },
          ]}
        />
      </section>

      {/* 2. Architecture */}
      <section id="architecture" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. How request routing and key encryption work
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          By default, the Express server listens on loopback <code>127.0.0.1</code> at port <strong><code>3001</code></strong>. Loopback simply means only apps running on your own computer can reach it; nobody on your Wi-Fi or the public internet gets in unless you change that setting.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <strong className="text-[var(--purple-main)] block">Dual API compatibility</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Accepts OpenAI routes (<code>/v1/chat/completions</code>, <code>/v1/responses</code>) plus Anthropic&apos;s <code>/v1/messages</code> format, so editors and CLI tools share one base URL.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <strong className="text-[#059669] block">Per-key cooldowns</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Tracks failures per <code>(platform, model, key)</code>. When a provider answers with HTTP <code>429</code> (rate limit) or a <code>5xx</code> outage, that entry rests while traffic moves to your next fallback.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <strong className="text-[#2563EB] block">AES-256-GCM storage</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Upstream keys sit encrypted inside local SQLite using your <code>ENCRYPTION_KEY</code> and decrypt in memory per request. Clients only hold one unified <code>freellmapi-...</code> token.
            </p>
          </div>
        </div>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Inside the browser dashboard (<code>http://localhost:3001</code>), you can reorder fallback chains, inspect latency and error logs, test a prompt before hooking up a coding tool, and browse built-in API documentation at <code>/v1/docs</code>.
        </p>
      </section>

      {/* 3. Which models answer */}
      <section id="which-models" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. Does it give you free Claude Code tokens?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          No. Many short videos gloss over the difference between an <em>API format</em> and a <em>model</em>. When you run <code>npx freellmapi setup-claude</code>, you point the Claude Code CLI at your local gateway speaking the Anthropic <code>/v1/messages</code> format.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          The actual replies come from free alternative models hosted by the providers you added, such as Gemini, Llama, Qwen, Mistral, Cerebras, or Cloudflare Workers AI. You will notice real differences in multi-file reasoning, strict JSON formatting, and tool calling whenever a fallback jumps from one model family to another mid-session.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          If you already pay for Claude Code and want better workflow hygiene instead of free-tier fallbacks, check our guides on{' '}
          <Link href="/blog/superpowers-claude-code/" className="text-[var(--purple-main)] font-semibold hover:underline">
            Superpowers structured skills for Claude Code
          </Link>
          ,{' '}
          <Link href="/blog/claude-mem-github-persistent-memory-guide/" className="text-[var(--purple-main)] font-semibold hover:underline">
            claude-mem persistent memory
          </Link>
          , and the{' '}
          <Link href="/blog/claude-code-github-action/" className="text-[var(--purple-main)] font-semibold hover:underline">
            Claude Code GitHub Action setup
          </Link>
          .
        </p>
      </section>

      {/* 4. Environment Variables */}
      <section id="env-vars" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. The three environment variables you need to know
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Variable</th>
                <th className="p-3.5 font-bold">Required?</th>
                <th className="p-3.5 font-bold">Default</th>
                <th className="p-3.5 font-bold">What it controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr>
                <td className="p-3.5 font-mono text-[var(--text-dark)]">ENCRYPTION_KEY</td>
                <td className="p-3.5 font-semibold text-[#B45309]">Yes</td>
                <td className="p-3.5">None</td>
                <td className="p-3.5">64-char hex secret used to encrypt your saved provider API keys (AES-256-GCM) in SQLite. Back it up privately or you cannot decrypt saved keys after losing it.</td>
              </tr>
              <tr>
                <td className="p-3.5 font-mono text-[var(--text-dark)]">PORT</td>
                <td className="p-3.5">No</td>
                <td className="p-3.5 font-mono">3001</td>
                <td className="p-3.5">HTTP port for the dashboard and <code>/v1</code> endpoint. Change if a local Next.js or Node app already occupies 3001.</td>
              </tr>
              <tr>
                <td className="p-3.5 font-mono text-[var(--text-dark)]">HOST_BIND</td>
                <td className="p-3.5">No</td>
                <td className="p-3.5 font-mono">127.0.0.1</td>
                <td className="p-3.5">Network binding for Docker port publishing. Stay on <code>127.0.0.1</code> for solo use; setting <code>0.0.0.0</code> exposes it to your LAN and triggers a one-time setup code requirement in server logs.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Safe Setup */}
      <section id="setup" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. Safe localhost setup (with copy-paste AI prompt)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Avoid piping random remote installer scripts straight into a shell (<code>curl ... | bash</code>) without inspecting what they run. Docker Compose keeps dependencies contained and takes two minutes once Docker Desktop is open. If you prefer an AI coding tool (Google Antigravity, Cursor, or Claude Code) to check your system and guide the setup, paste this prompt:
        </p>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              AI Prompt: Set Up FreeLLMAPI Safely on Localhost
            </span>
            <CopyCommandButton text={AI_SETUP_PROMPT} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{AI_SETUP_PROMPT}</code>
          </pre>
        </div>

        <WorkflowStepBlock
          title="Manual Docker Compose setup (Windows, macOS, and Linux)"
          subtitle="Always run --dry-run on setup-claude first so you can inspect config edits before writing them."
          prerequisites={[
            'Git installed locally',
            'Docker Desktop running (or Node.js 20+ if building from source)',
            '2 or 3 free-tier API keys from providers you trust',
          ]}
          steps={[
            {
              title: 'Clone, generate ENCRYPTION_KEY, and start the container',
              description:
                'Copy your generated 64-character hex string into .env before starting Docker Compose. Keep HOST_BIND on 127.0.0.1 and never commit .env to Git.',
              commandOrPrompt: DOCKER_COMMANDS,
              snippetLabel: 'Terminal: clone, keygen, and start',
            },
            {
              title: 'Add 2 or 3 free provider keys in the dashboard',
              description:
                'Visit http://localhost:3001, finish first-time setup, paste your chosen provider keys, order your fallback chain, and copy the unified freellmapi bearer token from the dashboard header.',
              humanCheck:
                'Check each provider’s free-tier data policy before pasting keys. Free tiers often allow logging or model training unless opted out.',
            },
            {
              title: 'Connect Claude Code (macOS / Linux)',
              description:
                'Export your unified token in your shell, preview what will change with --dry-run, then apply.',
              commandOrPrompt: CONNECT_CLAUDE_MAC_LINUX,
              snippetLabel: 'bash / zsh: connect Claude Code',
            },
            {
              title: 'Connect Claude Code (Windows PowerShell)',
              description:
                'Same workflow using PowerShell environment variable syntax.',
              commandOrPrompt: CONNECT_CLAUDE_WIN,
              snippetLabel: 'PowerShell: connect Claude Code',
            },
          ]}
        />

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              AI Prompt: Connect Your Coding Client (and Revert Later)
            </span>
            <CopyCommandButton text={CLAUDE_CODE_CONNECT_PROMPT} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{CLAUDE_CODE_CONNECT_PROMPT}</code>
          </pre>
        </div>
      </section>

      {/* 6. Built-in MCP Server */}
      <section id="mcp-server" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. FreeLLMAPI&apos;s built-in /mcp endpoint (off by default)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Aside from routing chat requests on <code>/v1</code>, FreeLLMAPI ships its own{' '}
          <a
            href="https://modelcontextprotocol.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            Model Context Protocol (MCP)
          </a>{' '}
          endpoint at <code>http://localhost:3001/mcp</code>. Once enabled, MCP-aware coding agents can query gateway health, see which providers are currently cooled down, check cache stats, and inspect available models mid-session.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Fresh installs leave <code>/mcp</code> disabled for safety. To turn it on later, open the dashboard under <strong>Keys &gt; Agent compatibility &gt; Enable MCP</strong>, or trigger the local settings route:
        </p>
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Optional: Enable Built-In /mcp Endpoint
            </span>
            <CopyCommandButton text={MCP_ENABLE_CURL} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{MCP_ENABLE_CURL}</code>
          </pre>
        </div>
      </section>

      {/* 7. Starter Providers + Privacy Prompt */}
      <section id="providers" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          7. Which 2 or 3 free providers should beginners start with?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Skip signing up for ten platforms on day one. Two reliable accounts are plenty to verify failover behavior:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li>
            <strong>Google AI Studio (Gemini free tier):</strong> Generous context windows and strong general coding ability. Check the{' '}
            <a
              href="https://ai.google.dev/gemini-api/docs/rate-limits"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--purple-main)] font-semibold hover:underline"
            >
              official Gemini API rate limits
            </a>{' '}
            before heavy loops, and remember Google&apos;s free tier states different data-use terms than paid billing tiers.
          </li>
          <li>
            <strong>Groq:</strong> Very low latency on open-weights models such as Llama and Qwen, handy as a fast first hop. Daily token caps are posted inside{' '}
            <a
              href="https://console.groq.com/docs/rate-limits"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--purple-main)] font-semibold hover:underline"
            >
              Groq&apos;s rate-limit documentation
            </a>
            .
          </li>
          <li>
            <strong>Mistral or OpenRouter free endpoints:</strong> Useful as a third backup slot. Availability, region rules, and phone checks change periodically, especially for accounts registering from India or outside North America.
          </li>
        </ul>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              AI Prompt: Audit a Free Provider&apos;s Privacy Policy First
            </span>
            <CopyCommandButton text={PRIVACY_CHECK_PROMPT} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{PRIVACY_CHECK_PROMPT}</code>
          </pre>
        </div>
      </section>

      {/* 8. Comparison */}
      <section id="comparison" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          8. FreeLLMAPI vs. OmniRoute vs. LiteLLM
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          All three projects sit in the open-source LLM gateway category, yet each fits a different stage:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[660px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Factor</th>
                <th className="p-3.5 font-bold">
                  <a href="https://github.com/tashfeenahmed/freellmapi" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] hover:underline">
                    FreeLLMAPI
                  </a>
                </th>
                <th className="p-3.5 font-bold">
                  <a href="https://github.com/cheaper-inference/OmniRoute" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] hover:underline">
                    OmniRoute
                  </a>
                </th>
                <th className="p-3.5 font-bold">
                  <a href="https://docs.litellm.ai/" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] hover:underline">
                    LiteLLM
                  </a>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Best fit</td>
                <td className="p-3.5">Students, side projects, zero-budget testing</td>
                <td className="p-3.5">Daily coding inside Cursor, Cline, or Claude Code</td>
                <td className="p-3.5">Production apps, startups, enterprise teams</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Provider focus</td>
                <td className="p-3.5">Free-tier catalog (87 providers / 1,313 endpoints)</td>
                <td className="p-3.5">Mixed free and paid tiers with quota awareness</td>
                <td className="p-3.5">Broad commercial and self-hosted provider matrix</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Runtime &amp; DB</td>
                <td className="p-3.5">Node.js 20+ / Docker + SQLite</td>
                <td className="p-3.5">Local proxy via npm, Docker, or desktop app</td>
                <td className="p-3.5">Python proxy + PostgreSQL (optional Redis)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Key protection</td>
                <td className="p-3.5">AES-256-GCM SQLite + unified bearer token</td>
                <td className="p-3.5">Local proxy configuration</td>
                <td className="p-3.5">Virtual keys, RBAC, SSO, per-team spend caps</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Notable extras</td>
                <td className="p-3.5">setup-claude helper, /mcp, /v1/docs</td>
                <td className="p-3.5">Quota tracking and fallback routing presets</td>
                <td className="p-3.5">Spend logs, caching, guardrails, observability</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 9. Troubleshooting */}
      <section id="troubleshooting" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          9. Troubleshooting and reverting back cleanly
        </h2>
        <Callout type="warning" title="Common snags on day one">
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
            <li>
              <strong>Instant 429 loops:</strong> Coding agents attach large file trees and chat history on every turn. Restrict attached files or add a third free provider to widen your per-minute headroom.
            </li>
            <li>
              <strong>Broken tool calls or malformed JSON:</strong> Smaller free models sometimes miss strict schema rules during multi-step edits. Keep stronger models at the top of your fallback order for code edits and route simpler summarization to faster small models.
            </li>
            <li>
              <strong>Port 3001 already occupied:</strong> Stop the other local dev server or change <code>PORT</code> in <code>.env</code> (and pass the matching <code>--url</code> to <code>setup-claude</code>).
            </li>
            <li>
              <strong>Reverting Claude Code:</strong> Run <code>npx freellmapi setup-claude --url http://localhost:3001 --dry-run</code> beforehand so you can see exactly which config lines change, back up that file, and remove the custom base URL and token env var whenever you want default Anthropic routing back.
            </li>
            <li>
              <strong>Lost ENCRYPTION_KEY:</strong> Losing that hex key locks you out of decrypting stored provider keys. Simply delete the SQLite DB, generate a new key, and re-paste your free API keys.
            </li>
          </ul>
        </Callout>
      </section>

      {/* 10. Verdict */}
      <section id="verdict" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          10. Who benefits (and who should skip it)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-5 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2">
            <strong className="text-[#065F46] block">Worth trying if you:</strong>
            <ul className="list-disc pl-5 space-y-1 text-slate-800">
              <li>Learn API coding, agents, or prompt workflows on a $0 budget.</li>
              <li>Hate rotating API keys across three scripts and two local tools.</li>
              <li>Build weekend prototypes where an occasional model switch is acceptable.</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[var(--border-color)] space-y-2">
            <strong className="text-[var(--text-dark)] block">Skip it if you:</strong>
            <ul className="list-disc pl-5 space-y-1 text-[var(--text-muted)]">
              <li>Run customer-facing apps that require uptime SLAs or predictable latency.</li>
              <li>Work with confidential client code, API secrets, or personal data.</li>
              <li>Want authentic Anthropic Claude Opus or Sonnet output without paying.</li>
            </ul>
          </div>
        </div>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Also check our{' '}
          <Link href="/blog/browser-use-explained/" className="text-[var(--purple-main)] font-semibold hover:underline">
            browser-use guide
          </Link>{' '}
          if you want to pair local models with browser automation, or explore our{' '}
          <Link href="/topics/open-source-github/" className="text-[var(--purple-main)] font-semibold hover:underline">
            Open-Source AI &amp; GitHub Repos hub
          </Link>
          .
        </p>
      </section>

      {/* Internal Links */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[var(--border-color)] space-y-3">
        <h2 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">
          More guides on Growth Stack Guide
        </h2>
        <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
          <Link href="/blog/organize-google-drive-with-claude/" className="text-[var(--purple-main)] hover:underline">
            Organize Google Drive with Claude safely
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/chatgpt-photo-editing-slash-codes/" className="text-[var(--purple-main)] hover:underline">
            ChatGPT photo editing slash codes
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/superpowers-claude-code/" className="text-[var(--purple-main)] hover:underline">
            Superpowers for Claude Code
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

      {/* 11. FAQ */}
      <section id="faq" className="space-y-4">
        <FAQ
          title="Frequently asked questions about FreeLLMAPI"
          includeSchema={false}
          items={[
            {
              question: 'Is FreeLLMAPI really free?',
              answer:
                'FreeLLMAPI itself is free and MIT-licensed. It routes calls across official free API tiers you connect yourself, with zero built-in credits. Individual providers can change or revoke free limits at any time.',
            },
            {
              question: 'Does FreeLLMAPI give you free Claude Code or Anthropic tokens?',
              answer:
                'No. FreeLLMAPI exposes an Anthropic-compatible /v1/messages endpoint so Claude Code can connect, yet replies come from free alternative models (such as Gemini, Llama, Qwen, or Mistral) instead of Anthropic Claude models.',
            },
            {
              question: 'Do I need to configure all 87 providers?',
              answer:
                'No. Start with 2 or 3 free providers you already trust. The 10.1B monthly token figure is only the theoretical ceiling if someone registered accounts across every provider in the catalog.',
            },
            {
              question: 'How does FreeLLMAPI keep my API keys safe?',
              answer:
                'Saved upstream keys are encrypted inside local SQLite using AES-256-GCM and your required ENCRYPTION_KEY env var, then decrypted in memory only during active requests. Connected clients use a single unified bearer token.',
            },
            {
              question: 'Should I leave HOST_BIND on 127.0.0.1?',
              answer:
                'Yes for personal use on one computer. Changing HOST_BIND to 0.0.0.0 exposes the server to your local network; FreeLLMAPI then enforces a one-time setup code printed in the server logs to block unauthorized account creation.',
            },
            {
              question: 'Can I use FreeLLMAPI in production?',
              answer:
                'No. Free-tier rate limits, shifting model quality, privacy policies, and lack of SLAs make it unsuitable for customer-facing production workloads. Consider LiteLLM with paid provider tiers for production apps.',
            },
          ]}
        />
      </section>

      {/* Bottom line */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-navy)] text-white space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
          Where to start
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Treat FreeLLMAPI as a clean localhost switchboard for free-tier accounts you control. Start with Docker Compose, keep HOST_BIND on 127.0.0.1, connect two providers whose privacy terms you have read, and test with --dry-run before pointing Claude Code at it.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://github.com/tashfeenahmed/freellmapi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm transition-colors"
          >
            <span>FreeLLMAPI on GitHub</span>
          </a>
          <a
            href="https://github.com/cheaper-inference/OmniRoute"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>OmniRoute on GitHub</span>
          </a>
          <a
            href="https://docs.litellm.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>LiteLLM Docs</span>
          </a>
        </div>
      </section>

      <AuthorBox />
    </div>
  );
}
