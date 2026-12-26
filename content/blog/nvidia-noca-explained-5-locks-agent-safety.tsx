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

const STEP1_INSTALL = `NOCA_TAG=v0.0.2
curl -fsSL "https://github.com/NVIDIA/NOCA/releases/download/$NOCA_TAG/install.sh" | NOCA_INSTALL_VERSION="$NOCA_TAG" sh
export PATH="$HOME/.local/bin:$PATH"
noca version`;

const STEP2_DOCKER = `docker info | grep -i "OSType"
docker ps`;

const STEP3_SANDBOX = `noca sandbox create --name noca-test --pull-policy always
noca sandbox list`;

const STEP4_LINK = `noca sandbox link noca-test <your-isolated-vm-name>
noca sandbox status noca-test`;

const STEP5_TASK = `noca task start noca-test --task-id demo-01 \\
  --query "Open the terminal, print the current directory and OS version, and take a verification screenshot."`;

const STEP6_INSPECT = `noca task status noca-test --task-id demo-01
noca task events noca-test --task-id demo-01
noca task logs noca-test --task-id demo-01 --limit 100
noca task result noca-test --task-id demo-01`;

const STEP7_DESTROY = `noca sandbox destroy noca-test`;

const SAFETY_AUDIT_CHECKLIST = `[ ] Lock 1 (Keys stay out): Are API keys, SSH logins, and browser cookies physically outside the agent's sandbox? Does outbound network traffic use an allowlist?
[ ] Lock 2 (No stale clicks): Does the controller check screen version, window focus, and layout before clicking, refusing outdated coordinates?
[ ] Lock 3 (Check before retrying): After a timeout or crash, does the agent inspect fresh screen state before repeating destructive or paid actions?
[ ] Lock 4 (One exact approval): When you approve an action, does it lock strictly to that one command and those exact arguments for a single run?
[ ] Lock 5 (Proof before done): Must the agent cite recorded screenshots, exit codes, or logs instead of simply typing "Done"?
[ ] VM boundary: Is it running inside a disposable virtual machine with zero personal email, QuickBooks, Stripe, banking, or client drives signed in?`;

export default function NvidiaNocaExplainedArticle() {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Set Up NVIDIA NOCA v0.0.2 on an Isolated VM',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Install the noca CLI',
        text: 'Confirm the latest release tag (v0.0.2) at github.com/NVIDIA/NOCA/releases, run the official installer script, add $HOME/.local/bin to PATH, and check noca version.',
      },
      {
        '@type': 'HowToStep',
        name: 'Confirm Docker Socket and Target Isolation',
        text: 'Verify docker info reports OSType: linux and docker ps runs as your operator user. Confirm the target VM is separate, SSH-accessible, and holds zero personal accounts.',
      },
      {
        '@type': 'HowToStep',
        name: 'Create a Managed OpenShell Sandbox',
        text: 'Run noca sandbox create --name noca-test --pull-policy always and confirm it shows up in noca sandbox list.',
      },
      {
        '@type': 'HowToStep',
        name: 'Link the Sandbox to Your Isolated Target VM',
        text: 'Follow docs.nvidia.com/noca/docs/overview to register your disposable target VM and target-side HTTPS controllers, then run noca sandbox link noca-test <your-isolated-vm-name>.',
      },
      {
        '@type': 'HowToStep',
        name: 'Run One Safe Read-Only Starter Task',
        text: 'Run noca task start noca-test --task-id demo-01 with a read-only terminal and screenshot prompt without passing --approve-tools.',
      },
      {
        '@type': 'HowToStep',
        name: 'Inspect Status, Events, Logs, and Recorded Proof',
        text: 'Run noca task status, events, logs, and result to confirm saved screenshots and exit outputs prove the task finished.',
      },
      {
        '@type': 'HowToStep',
        name: 'Destroy the Sandbox When Finished',
        text: 'Run noca sandbox destroy noca-test and reset or delete your disposable VM snapshot when testing ends.',
      },
    ],
  };

  return (
    <div id="top" className="space-y-8 text-left leading-relaxed text-[var(--text-dark)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* Quick Answer for AI Overviews & Direct Readers */}
      <div className="p-5 rounded-2xl bg-[#F8F9FD] border-2 border-[var(--purple-main)]/30 text-xs sm:text-sm space-y-2">
        <strong className="text-[var(--purple-main)] uppercase tracking-wider block font-extrabold text-[11px]">
          Quick Answer
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          <strong>NVIDIA NOCA (NVIDIA-Labs Open Computer Agent)</strong> is an open-source, Apache 2.0 experimental research toolkit (<code>v0.0.2</code>, released December 23, 2026) for running AI computer-use agents on isolated target machines. Prompts do not enforce security, so NOCA puts <strong>five deterministic controls outside the AI model</strong>: separation of authority, observation-bound actions, reconciliation instead of replay, exact-call approvals, and evidence-gated completion.
        </p>
        <p className="text-[var(--text-muted)] text-[11px] sm:text-xs">
          <strong>Name check:</strong> NVIDIA NOCA (<code>github.com/NVIDIA/NOCA</code>) is completely unrelated to <em>noca.ai</em>, a separate commercial no-code business automation platform.
        </p>
      </div>

      {/* Problem-Based Opening + Clear Promise */}
      <section className="space-y-4">
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Imagine giving an AI agent a mouse, a keyboard, and a shell terminal. On a good day, it saves you an hour clicking through internal dashboards or testing a staging web app. On a bad day, one frozen checkout tab submits a duplicate charge, one cookie banner shifts a button onto <code>Delete</code>, or one hidden sentence on a webpage tricks it into reading your saved API keys.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          That risk hits U.S. freelancers, agencies, and small dev teams hard. Most solo operators keep Gmail, Stripe, QuickBooks, GitHub, and client NDA files open inside the same laptop browser profile. Letting an experimental computer-use agent run inside that profile with a polite system prompt (<em>&quot;Be careful and ask before deleting anything&quot;</em>) leaves your accounts exposed to a single misread screen.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          On December 16, 2026, NVIDIA published <strong>NOCA</strong> <code>v0.0.1</code> on GitHub under <strong>Apache 2.0</strong>, followed by a security research write-up on December 18 and <strong><code>v0.0.2</code> on December 23, 2026</strong>. As of December 26, 2026, the repository holds <strong>13,186 stars</strong> and <strong>1,154 forks</strong>. If you arrived from the <code>@vd_systems</code> Instagram Reel after commenting <strong>NOCA</strong> (or found this guide through search), here is what this walkthrough covers:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-[var(--text-muted)]">
          <li>Plain-English explanations of all five controls outside the model, plus a short glossary if terms like <em>OpenShell</em>, <em>CDP</em>, or <em>cosign</em> are new to you.</li>
          <li>Verified <code>v0.0.2</code> details, target-side controller ports, and how NOCA compares with Claude Computer Use, OpenAI&apos;s computer-using agent, and <code>browser-use</code>.</li>
          <li>Real USD cost breakdowns (free Apache 2.0 code vs. API usage vs. local or cloud VMs) with no hidden assumptions.</li>
          <li>Copy-ready isolated-VM setup steps for Linux, Apple Silicon Macs, and Windows WSL2, plus a 5-Lock Safety Audit Checklist you can use with any desktop agent.</li>
        </ul>
      </section>

      <KeyTakeaways
        points={[
          'Prompts are polite suggestions, not security locks. Regular software outside the AI model decides what executes.',
          'NOCA splits work across three zones: an OpenShell sandbox with no host passwords, host services holding API keys, and HTTPS controllers on ports 8000, 8001, and 8002 inside a separate VM.',
          'Five outer controls block leaked keys, stale clicks, duplicate retries, reused approvals, and fake "Done!" reports.',
          'The Apache 2.0 code costs $0, but model API calls and cloud VMs (for example, $24 to $48 USD/month on DigitalOcean Basic Droplets) cost extra.',
          'Treat NOCA v0.0.2 as a research toolkit for disposable virtual machines, never a one-click assistant for your personal laptop.',
        ]}
      />

      {/* Hero Visual */}
      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#FAF8F2] shadow-xs">
        <picture>
          <source srcSet="/images/guides/nvidia-noca-explained-5-locks-agent-safety.webp" type="image/webp" />
          <img
            src="/images/guides/nvidia-noca-explained-5-locks-agent-safety.jpg"
            alt="Three-zone diagram showing an isolated AI agent sandbox on the left, a five-lock shield with API credentials held outside in the center, and a disposable virtual desktop on the right"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          NOCA separates the AI sandbox from your credentials and checks every action outside the model before touching an isolated target VM.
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
          <li><a href="#what-is-noca" className="hover:underline">What is NVIDIA NOCA (and glossary)</a></li>
          <li><a href="#glance" className="hover:underline">NVIDIA NOCA v0.0.2 at a glance</a></li>
          <li><a href="#architecture" className="hover:underline">Three-domain design and controller ports</a></li>
          <li><a href="#five-controls" className="hover:underline">The 5 controls outside the model</a></li>
          <li><a href="#examples" className="hover:underline">Real-life disaster-prevention examples</a></li>
          <li><a href="#comparison" className="hover:underline">NOCA vs. Claude, OpenAI, and browser-use</a></li>
          <li><a href="#benchmarks" className="hover:underline">NVIDIA-reported benchmarks and limits</a></li>
          <li><a href="#pricing" className="hover:underline">Real cost breakdown in USD</a></li>
          <li><a href="#setup" className="hover:underline">Step-by-step isolated VM setup</a></li>
          <li><a href="#checklist" className="hover:underline">Copy-paste 5-Lock Safety Checklist</a></li>
          <li><a href="#who-its-for" className="hover:underline">Who should use NOCA (or skip it)</a></li>
          <li><a href="#pros-cons" className="hover:underline">Pros and cons</a></li>
          <li><a href="#mistakes" className="hover:underline">7 common mistakes and fixes</a></li>
          <li><a href="#faqs" className="hover:underline">Frequently asked questions</a></li>
        </ol>
      </nav>

      {/* Repo + Verdict Cards */}
      <section id="glance" className="space-y-4">
        <GitHubRepoCard
          repoName="NVIDIA NOCA"
          ownerRepo="NVIDIA/NOCA"
          githubUrl="https://github.com/NVIDIA/NOCA"
          summary="Experimental Apache 2.0 computer-use agent toolkit using NVIDIA OpenShell sandboxing and five deterministic controls enforced outside the model."
          license="Apache-2.0"
          stack="OpenShell / Docker / HTTPS Controllers / cosign / CLI"
          setupDifficulty="Advanced"
          runMode="Local & Cloud"
          lastVerified="December 26, 2026"
          quickstartCommand="noca sandbox create --name noca-test --pull-policy always"
          securityNote="NOCA controllers still run with the target account's OS permissions. Deploy strictly inside a separate, disposable VM with zero personal logins, email, banking, or client data."
        />

        <ToolVerdictBox
          name="NVIDIA NOCA (v0.0.2)"
          verdict="One of the clearest open-source blueprints for safer computer-use agents. Even if you never install its full virtual-machine stack, the five-lock model doubles as a practical safety checklist for any desktop or browser automation you evaluate."
          pricingStatus="Open Source"
          pricingDetail="Apache 2.0 code is $0 (dependencies keep their own licenses). Bring your own model API key and isolated VM."
          launchOrUpdateDate="v0.0.2 released Dec 23, 2026"
          verifiedDate="December 26, 2026"
          handsOnStatus="Reviewed Docs & Demo"
          bestFor="U.S. and global developers, security-minded startup teams, and AI researchers testing desktop, browser, or terminal automation in disposable VMs."
          strengths={[
            'Deterministic checks enforced outside the AI model',
            'Inspectable Apache 2.0 code with honest permission-limit docs',
            'Five-lock pattern transfers cleanly to any agent framework',
            'Rapid v0.0.2 update adding open-model presets and SBOM verification',
          ]}
          limitations={[
            'Steep technical setup (WSL2 on Windows, Docker socket, systemd, cosign, separate VM)',
            'Zero bundled model weights; API and VM hosting costs apply',
            'Early v0.0.2 research toolkit with changing CLI options',
            'Target OS account permissions still govern what allowed steps can touch',
          ]}
          freeAlternative={{
            name: 'browser-use with local Playwright and Ollama',
            note: 'lighter setup when you only need browser automation',
          }}
          officialUrl="https://docs.nvidia.com/noca/docs/overview"
          availabilityNote="Available worldwide. Runs on Linux, Apple Silicon Mac, or Windows via WSL2 as operator host, linked to an SSH-accessible target VM."
        />
      </section>

      {/* 1. What is NOCA + Glossary */}
      <section id="what-is-noca" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. What is NVIDIA NOCA, and why do prompt rules fail?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Standard AI agents call structured APIs, like creating a calendar event through a locked OAuth scope. A <strong>computer-use agent</strong> acts like a person sitting at a desk. It reads screenshots, clicks screen coordinates, types into browsers, and runs terminal commands inside any app left open.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          That flexibility creates four everyday dangers when you run an agent on a live work computer:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Indirect prompt injection:</strong> Text hidden inside a webpage, PDF invoice, GitHub README, or email can tell the model to forward files or visit an attacker&apos;s URL. Models still struggle to separate trusted user commands from untrusted web text.</li>
          <li><strong>Stale clicks:</strong> A notification popup or cookie banner moves a button a split second after a screenshot is captured. The click lands somewhere unintended.</li>
          <li><strong>Duplicate retries:</strong> A slow SaaS portal times out, so a naive retry loop assumes nothing happened and submits the same form or payment twice.</li>
          <li><strong>False completion:</strong> A shell step fails without a visible error, yet the model replies <em>&quot;Done! Task completed.&quot;</em> because the text sounds plausible.</li>
        </ul>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          NVIDIA built NOCA around one plain rule: <strong>the AI model proposes actions, and regular code outside the model decides what can run.</strong>
        </p>

        <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] pt-2">
          Plain-English glossary (for beginners and global readers)
        </h3>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[540px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3 font-bold">Term</th>
                <th className="p-3 font-bold">Simple meaning</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">OpenShell</td><td className="p-3">NVIDIA&apos;s sandbox container layer that locks down files, processes, and which websites an agent can reach.</td></tr>
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">Egress allowlist</td><td className="p-3">A short approved list of outbound web addresses. Everything else gets blocked so stolen data cannot leave.</td></tr>
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">Disposable VM</td><td className="p-3">A separate virtual computer you can wipe or reset back to a clean snapshot in minutes.</td></tr>
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">Reconciliation</td><td className="p-3">Checking what happened on screen after a timeout before deciding whether to try again.</td></tr>
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">AT-SPI / UI Automation</td><td className="p-3">Built-in Linux and Windows accessibility features that read button labels without guessing solely from pixels.</td></tr>
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">cosign &amp; SBOM</td><td className="p-3">Tools that verify a container image came from NVIDIA unchanged (<code>cosign</code>) and list every package inside it (SBOM).</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 2. Quick Glance Specs */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. NVIDIA NOCA v0.0.2 at a glance
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          All repository figures below were checked live against{' '}
          <a href="https://github.com/NVIDIA/NOCA" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] font-semibold hover:underline">
            github.com/NVIDIA/NOCA
          </a>{' '}
          and{' '}
          <a href="https://docs.nvidia.com/noca/docs/overview" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] font-semibold hover:underline">
            NVIDIA NOCA Docs
          </a>{' '}
          on December 26, 2026:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[580px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Detail</th>
                <th className="p-3.5 font-bold">Verified status (Dec 26, 2026)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Repository</td><td className="p-3.5"><code>github.com/NVIDIA/NOCA</code></td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">License</td><td className="p-3.5"><strong>Apache-2.0</strong> (NVIDIA-authored code; third-party dependencies keep their own terms)</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Latest release</td><td className="p-3.5"><strong><code>v0.0.2</code></strong> (Dec 23, 2026; <code>v0.0.1</code> shipped Dec 16, 2026)</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">GitHub activity</td><td className="p-3.5"><strong>13,186 stars</strong>, <strong>1,154 forks</strong>, <strong>121 open issues</strong></td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Workflow modes</td><td className="p-3.5">Native agent runtime, in-repo Codex harness, and Lite controller mode</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Sandbox layer</td><td className="p-3.5"><strong>NVIDIA OpenShell</strong> (filesystem, network egress, and process policies)</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Maturity</td><td className="p-3.5">Experimental research toolkit (not a consumer desktop app)</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Model weights</td><td className="p-3.5">None included; connect your own OpenAI-compatible endpoint</td></tr>
            </tbody>
          </table>
        </div>
        <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F2] border border-[var(--border-color)] text-xs sm:text-sm text-[var(--text-muted)] space-y-2">
          <strong className="text-[var(--text-dark)] block">What changed in v0.0.2 (December 23, 2026)</strong>
          <ul className="list-disc pl-5 space-y-1">
            <li>Automatic compatibility presets for selected Qwen, DeepSeek, Kimi, GLM, Gemma, Nemotron, and Inkling models (adapting schemas, screenshot coordinates, and malformed arguments).</li>
            <li>New CLI controls: <code>noca sandbox config set/view/reset</code>, <code>noca task start --model-config &lt;file&gt;</code>, and incremental event polling with <code>noca task events --after &lt;seq&gt;</code>.</li>
            <li>In-repository Codex harness and Docker build sharing persisted event logs and all three target tools.</li>
            <li>Bug fixes: duplicate screenshot attachments removed, Linux X11 repaint wait added, coordinate mapping fixed for Qwen3.5 35B A3B and Qwen3.6, Multipass cloud-init stdin fix, and controller SBOM verification (plus Windows extraction fix).</li>
          </ul>
        </div>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 3. Architecture & Controller Ports */}
      <section id="architecture" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. How does NOCA&apos;s three-domain architecture work?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Typical desktop-agent demos place the AI client, your API keys, and your personal browser session inside one shared user account. NOCA splits them into three separate zones so a tricked model cannot read host passwords.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Layer</th>
                <th className="p-3.5 font-bold">Typical main-laptop agent</th>
                <th className="p-3.5 font-bold">NOCA three-domain design</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Agent sandbox</td><td className="p-3.5">Shares your daily OS user profile</td><td className="p-3.5">Runs inside OpenShell with zero host passwords</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Credentials and keys</td><td className="p-3.5">Sitting in local <code>.env</code> files or shell history</td><td className="p-3.5">Held on host services outside the sandbox</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Target execution</td><td className="p-3.5">Clicks directly across your live desktop</td><td className="p-3.5">Relayed through HTTPS controllers on a separate VM</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Blast radius</td><td className="p-3.5">Gmail, Stripe, SSH keys, client folders</td><td className="p-3.5">Confined to the disposable target VM account</td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] pt-2">
          The three HTTPS controllers on the target machine
        </h3>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3 font-bold">Controller</th>
                <th className="p-3 font-bold">Default HTTPS port</th>
                <th className="p-3 font-bold">What it controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr>
                <td className="p-3 font-semibold text-[var(--text-dark)]">Computer controller</td>
                <td className="p-3"><code>8000</code></td>
                <td className="p-3">Desktop screenshots, mouse, and keyboard using Windows UI Automation, Linux AT-SPI (with X11 for visual capture/input), or macOS Accessibility.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-dark)]">Browser controller</td>
                <td className="p-3"><code>8001</code></td>
                <td className="p-3">Reads indexed page state, clicks DOM elements, manages tabs, and tracks downloads via <code>browser-use</code> and Chrome DevTools Protocol (CDP).</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-dark)]">Terminal controller</td>
                <td className="p-3"><code>8002</code></td>
                <td className="p-3">Runs shell commands, watches background jobs, and reads or writes files on the target filesystem.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] pt-2">
          Why a disposable VM still matters beyond Docker alone
        </h3>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[560px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3 font-bold">Isolation layer</th>
                <th className="p-3 font-bold">Boundary type</th>
                <th className="p-3 font-bold">Practical trade-off</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">Plain Docker container</td><td className="p-3">Shared host Linux kernel</td><td className="p-3">Fast and lightweight, though misconfigured mounts or kernel bugs risk host escapes.</td></tr>
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">User-space kernel (e.g., gVisor)</td><td className="p-3">Intercepts system calls</td><td className="p-3">Reduces kernel attack surface with modest performance overhead and occasional syscall quirks.</td></tr>
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">Full VM / MicroVM</td><td className="p-3">Separate guest kernel</td><td className="p-3">Strongest practical boundary for untrusted computer-use agents; easy to snapshot and wipe.</td></tr>
            </tbody>
          </table>
        </div>

        <Callout type="warning" title="One hard permission rule still holds">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            NOCA&apos;s target controllers still act with whatever permissions the logged-in target OS user owns. Never install those target controllers inside your primary work profile. Always pair NOCA with a dedicated, disposable virtual machine.
          </p>
        </Callout>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 4. Five Controls */}
      <section id="five-controls" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. What are the 5 controls outside the model?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          NVIDIA&apos;s December 18 security post laid out five controls that sit outside the language model so prompt tricks cannot switch them off.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[620px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">#</th>
                <th className="p-3.5 font-bold">Control</th>
                <th className="p-3.5 font-bold">Plain-English rule</th>
                <th className="p-3.5 font-bold">Failure it blocks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr><td className="p-3.5 font-bold text-[var(--text-dark)]">1</td><td className="p-3.5 font-semibold text-[var(--text-dark)]">Separation of authority</td><td className="p-3.5">Keys and logins never enter the sandbox</td><td className="p-3.5">Credential theft and unauthorized outbound traffic</td></tr>
              <tr><td className="p-3.5 font-bold text-[var(--text-dark)]">2</td><td className="p-3.5 font-semibold text-[var(--text-dark)]">Observation-bound actions</td><td className="p-3.5">Match live screen state before clicking</td><td className="p-3.5">Stale clicks hitting shifted windows</td></tr>
              <tr><td className="p-3.5 font-bold text-[var(--text-dark)]">3</td><td className="p-3.5 font-semibold text-[var(--text-dark)]">Reconciliation instead of replay</td><td className="p-3.5">Inspect fresh state before retrying</td><td className="p-3.5">Double submissions and repeat charges</td></tr>
              <tr><td className="p-3.5 font-bold text-[var(--text-dark)]">4</td><td className="p-3.5 font-semibold text-[var(--text-dark)]">Exact-call approvals</td><td className="p-3.5">One approval covers one exact call, once</td><td className="p-3.5">Reused approvals running changed commands</td></tr>
              <tr><td className="p-3.5 font-bold text-[var(--text-dark)]">5</td><td className="p-3.5 font-semibold text-[var(--text-dark)]">Evidence-gated completion</td><td className="p-3.5">&quot;Done&quot; requires recorded proof</td><td className="p-3.5">Hallucinated success messages</td></tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 text-sm sm:text-base text-[var(--text-muted)]">
          <div>
            <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">Control 1: Separation of authority</h3>
            <p>NOCA assumes a webpage or PDF can mislead the model inside the sandbox. Host services keep model API keys, tool tokens, and SSH credentials outside that container. Network egress sticks to an allowlist, and relayed calls are signed and locked to their exact arguments.</p>
          </div>
          <div>
            <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">Control 2: Observation-bound actions</h3>
            <p>Every screenshot gets an ID and version number. Before executing a click or keystroke, the target controller confirms window focus, layout, and occlusion still match that screenshot. If a popup moved the screen, the controller blocks the click and tells the agent to take a fresh look.</p>
          </div>
          <div>
            <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">Control 3: Reconciliation instead of replay</h3>
            <p>When a network drop hides whether a click succeeded, standard agents retry blindly. NOCA checks the fresh target state first to confirm whether the action already finished before choosing its next step.</p>
          </div>
          <div>
            <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">Control 4: Exact-call approvals</h3>
            <p>Broad <em>&quot;Allow agent to continue?&quot;</em> dialogs invite approval fatigue. Inside NOCA&apos;s native runtime, a human approval authorizes one specific tool call with those exact arguments, one single time. The agent cannot reuse it for a different file path, URL, or dollar amount.</p>
          </div>
          <div>
            <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">Control 5: Evidence-gated completion</h3>
            <p>An AI claiming <em>&quot;I finished the export&quot;</em> is not proof. NOCA&apos;s native task runtime requires completion claims to point at recorded observations such as saved screenshots, command logs, and exit outputs.</p>
          </div>
        </div>

        <Callout type="tip" title="Mode check: Native vs. Lite mode">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Active protections depend on which entry point you run. The <strong>native task runtime</strong> turns on exact-call approvals, reconciliation, and evidence-gated completion. Direct controller setups like <strong>Lite mode</strong> hand control to a local coding agent or operator and do not automatically layer in every native runtime guard.
          </p>
        </Callout>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 5. Real-Life Examples + US Small-Business Context */}
      <section id="examples" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. Real-life examples: how the five locks stop costly errors
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-2">
            <strong className="text-[var(--purple-main)] block">Popup shift on a live portal (Lock 2)</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              A screenshot shows <code>CONFIRM</code> at <code>(640, 420)</code>. Half a second later, a cookie banner pushes the layout down 48px, putting <code>DELETE ACCOUNT</code> under those same pixels. Lock 2 sees the screen version changed (<code>v1 != v2</code>), refuses the click, and forces a fresh screenshot.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-2">
            <strong className="text-[#059669] block">Frozen checkout or vendor bill (Lock 3)</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              An agent clicks <code>SUBMIT ORDER</code> in a staging billing portal and the Wi-Fi hiccups before a response arrives. Instead of billing twice, Lock 3 checks the fresh order history screen to confirm whether order <code>#1042</code> already posted.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-2">
            <strong className="text-[#2563EB] block">Hallucinated file export (Lock 5)</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              A resize command fails silently on a read-only folder, yet the model types <em>&quot;Done! Image saved.&quot;</em> Lock 5 checks recorded proof (<code>ls -la</code> output or a screenshot plus exit code <code>0</code>) and rejects completion without it.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-2">
            <strong className="text-[#B45309] block">U.S. client NDA &amp; fintech risk (Lock 1 + VM)</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              A U.S. agency contractor keeps client NDAs, QuickBooks, Stripe, and Gmail open on one MacBook. One hidden prompt inside a vendor PDF could expose those tabs if run locally. Keeping NOCA&apos;s target controller on a blank VM keeps client records outside the agent&apos;s reach (helpful hygiene alongside FTC reasonable-security habits and SOC 2 reviews, though not legal compliance by itself).
            </p>
          </div>
        </div>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 6. Competitor Comparison Table */}
      <section id="comparison" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. NVIDIA NOCA vs. Claude Computer Use vs. OpenAI CUA vs. browser-use
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          If you are deciding what to test first, here is how four well-known approaches differ in setup, control, and license. Anthropic documents its own sandboxing patterns in{' '}
          <a href="https://www.anthropic.com/engineering/claude-code-sandboxing" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] font-semibold hover:underline">
            Claude Code sandboxing
          </a>{' '}
          and its{' '}
          <a href="https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/computer-use-tool" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] font-semibold hover:underline">
            Computer Use tool docs
          </a>
          .
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[680px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3 font-bold">Tool / Framework</th>
                <th className="p-3 font-bold">Scope</th>
                <th className="p-3 font-bold">License / Access</th>
                <th className="p-3 font-bold">Isolation approach</th>
                <th className="p-3 font-bold">Setup effort</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr>
                <td className="p-3 font-semibold text-[var(--text-dark)]">NVIDIA NOCA (<code>v0.0.2</code>)</td>
                <td className="p-3">Desktop + browser + terminal</td>
                <td className="p-3">Apache-2.0 ($0 code; BYO API)</td>
                <td className="p-3">OpenShell sandbox + 3 HTTPS controllers on separate VM + 5 outer checks</td>
                <td className="p-3">High (Docker, WSL2/Linux/Mac, cosign, VM)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-dark)]">Claude Computer Use / Code</td>
                <td className="p-3">Desktop GUI tool (API) / CLI coding</td>
                <td className="p-3">Anthropic API / paid plans</td>
                <td className="p-3">You supply container/VM for Computer Use; Claude Code adds filesystem/network sandboxing</td>
                <td className="p-3">Medium (API harness or local CLI)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-dark)]">OpenAI CUA / hosted agent apps</td>
                <td className="p-3">Browser &amp; desktop workflows</td>
                <td className="p-3">Proprietary plans / API</td>
                <td className="p-3">Managed cloud virtual computer environments</td>
                <td className="p-3">Low (hosted)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-[var(--text-dark)]">
                  <Link href="/blog/browser-use-explained/" className="text-[var(--purple-main)] hover:underline">
                    browser-use
                  </Link>
                </td>
                <td className="p-3">Browser automation only</td>
                <td className="p-3">MIT ($0 code; BYO API or Ollama)</td>
                <td className="p-3">Local Playwright browser (also embedded inside NOCA&apos;s Browser controller)</td>
                <td className="p-3">Low to Medium (Python)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          Notice how complementary these tools are: NOCA literally builds its port <code>8001</code> Browser controller on top of <code>browser-use</code> and CDP, then adds credential separation, observation-bound checks, and desktop/terminal access around it.
        </p>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 7. Benchmarks */}
      <section id="benchmarks" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          7. How accurate is NVIDIA NOCA? (Benchmarks and context)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          In its December 18, 2026 research post, NVIDIA published single-attempt results tested with <strong>Claude Opus 5.5</strong> to show the outer controls did not stall task completion:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[540px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Benchmark</th>
                <th className="p-3.5 font-bold">Full success rate</th>
                <th className="p-3.5 font-bold">Additional NVIDIA-reported score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">OSWorld 1.0</td><td className="p-3.5 font-bold text-[var(--text-dark)]">88.1%</td><td className="p-3.5">90.8% mean partial score</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">OSWorld 2.1</td><td className="p-3.5 font-bold text-[var(--text-dark)]">44.4%</td><td className="p-3.5">83.0% mean partial score</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">WebArena-Verified</td><td className="p-3.5 font-bold text-[var(--text-dark)]">76.4%</td><td className="p-3.5">Single attempt per task</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          <strong>Context:</strong> These numbers are NVIDIA-reported benchmarks for one frontier model setup (Claude Opus 5.5), not independent Growth Stack Guide lab runs. Expect lower completion rates if you swap in smaller local or budget open-weight models, even with <code>v0.0.2</code> compatibility presets enabled.
        </p>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 8. Pricing Breakdown (USD) */}
      <section id="pricing" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          8. How much does NVIDIA NOCA really cost? (USD breakdown)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          &quot;Open source&quot; rarely means $0 total. Split your real budget into three lines before running long desktop loops:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Cost line</th>
                <th className="p-3.5 font-bold">Typical USD cost</th>
                <th className="p-3.5 font-bold">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">NOCA code and CLI</td>
                <td className="p-3.5 font-semibold text-[#065F46]">$0 (Apache-2.0)</td>
                <td className="p-3.5">Free to inspect, install, and modify (third-party dependencies carry their own licenses).</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">AI model inference / API</td>
                <td className="p-3.5">Metered per token (or local GPU power)</td>
                <td className="p-3.5">Zero weights bundled. Screenshots consume vision tokens quickly during multi-step tasks; check current rates from your chosen provider.</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Isolated local VM</td>
                <td className="p-3.5">$0 extra cloud bill</td>
                <td className="p-3.5">Uses your own RAM, SSD space, and electricity (Multipass, VirtualBox, or spare Linux PC).</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Example cloud target VM</td>
                <td className="p-3.5"><strong>$24.00/mo</strong> (4 GiB / 2 vCPU) or <strong>$48.00/mo</strong> (8 GiB / 4 vCPU)</td>
                <td className="p-3.5">
                  Reference baseline caps from{' '}
                  <a href="https://www.digitalocean.com/pricing/droplets" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] font-semibold hover:underline">
                    DigitalOcean Basic Droplets
                  </a>{' '}
                  ($0.03571/hr or $0.07143/hr; per-second billing applies, check live pricing before launching).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          For short weekend experiments, spinning up a cloud VM for two hours costs pennies in USD compared to keeping it running all month. Always destroy unused sandboxes and test read-only prompts first. If you plan to test free-tier model routers, check our{' '}
          <Link href="/blog/freellmapi-setup-guide-truth/" className="text-[var(--purple-main)] font-semibold hover:underline">
            FreeLLMAPI reality check
          </Link>{' '}
          first so you understand key privacy and rate limits.
        </p>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 9. Step-by-Step Setup */}
      <section id="setup" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          9. How to set up NVIDIA NOCA v0.0.2 on an isolated VM
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Use a dedicated operator host pointing at a separate, disposable target VM (never your everyday personal desktop profile).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)]">
            <strong className="text-[var(--text-dark)] block mb-1">Linux host</strong>
            <p className="text-[var(--text-muted)]">Direct Docker Unix socket, writable <code>~/.noca</code>, and <code>cosign</code> installed. Easiest host match.</p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)]">
            <strong className="text-[var(--text-dark)] block mb-1">Apple Silicon Mac</strong>
            <p className="text-[var(--text-muted)]">Logged-in <code>launchd</code> user session with a Linux Docker engine socket and <code>cosign</code>.</p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)]">
            <strong className="text-[var(--text-dark)] block mb-1">Windows (WSL2)</strong>
            <p className="text-[var(--text-muted)]">Run Ubuntu inside WSL2 with <code>systemd</code> and <code>systemctl --user</code> enabled, meeting the Linux Docker rules.</p>
          </div>
        </div>

        <WorkflowStepBlock
          title="Set up and test NOCA v0.0.2 safely"
          subtitle="Keep manual exact-call approvals enabled during every test run."
          prerequisites={[
            'Operator host: Linux, Apple Silicon Mac, or Windows via WSL2 (Ubuntu with systemd enabled)',
            'Linux Docker engine reachable via Unix socket as your operator user (docker info shows OSType: linux)',
            'cosign installed on the operator host to verify default agent images, plus a writable ~/.noca folder',
            'Separate SSH-accessible target VM (e.g., Ubuntu desktop with X11) holding zero personal logins, banking, or client data',
            'OpenAI-compatible API endpoint and key stored strictly on the operator host (never pasted inside the sandbox)',
          ]}
          steps={[
            {
              title: 'Install the noca CLI',
              description:
                'Check github.com/NVIDIA/NOCA/releases first to verify the latest tag (v0.0.2 as of December 26, 2026), then run the official installer.',
              commandOrPrompt: STEP1_INSTALL,
              snippetLabel: 'Step 1: install noca CLI',
            },
            {
              title: 'Confirm Docker socket and target isolation',
              description:
                'Check that Docker runs Linux containers as your operator user and that your target VM holds zero personal drives or saved browser sessions.',
              commandOrPrompt: STEP2_DOCKER,
              snippetLabel: 'Step 2: verify Docker',
            },
            {
              title: 'Create a managed OpenShell sandbox',
              description:
                'Create a fresh sandbox container for the native task runtime.',
              commandOrPrompt: STEP3_SANDBOX,
              snippetLabel: 'Step 3: create sandbox',
            },
            {
              title: 'Link the sandbox to your isolated target VM',
              description:
                'Follow docs.nvidia.com/noca/docs/overview to register your disposable VM and deploy target-side HTTPS controllers (ports 8000, 8001, 8002), then link them.',
              commandOrPrompt: STEP4_LINK,
              snippetLabel: 'Step 4: link VM',
            },
            {
              title: 'Run one safe read-only starter task',
              description:
                'Skip auto-approval flags so you can observe exact-call approvals in action before giving real commands.',
              commandOrPrompt: STEP5_TASK,
              snippetLabel: 'Step 5: starter task',
              humanCheck:
                'Do not add --approve-tools during real tests. Inspect each exact command and argument list before approving.',
            },
            {
              title: 'Inspect status, events, logs, and recorded proof',
              description:
                'Check saved outputs and screenshots (v0.0.2 adds incremental event polling with --after <seq>).',
              commandOrPrompt: STEP6_INSPECT,
              snippetLabel: 'Step 6: inspect evidence',
            },
            {
              title: 'Destroy the sandbox when finished',
              description:
                'Remove the test sandbox cleanly and revert or delete the disposable VM snapshot.',
              commandOrPrompt: STEP7_DESTROY,
              snippetLabel: 'Step 7: cleanup',
            },
          ]}
        />
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 10. Copy-Paste Checklist */}
      <section id="checklist" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          10. Copy-paste 5-Lock Safety Audit Checklist
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Even if you never install NOCA, run this six-line check on any browser, desktop, or coding agent before granting access to real work files:
        </p>
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              5-Lock Agent Safety Audit Checklist
            </span>
            <CopyCommandButton text={SAFETY_AUDIT_CHECKLIST} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{SAFETY_AUDIT_CHECKLIST}</code>
          </pre>
        </div>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 11. Who Should Use It */}
      <section id="who-its-for" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          11. Who should use NVIDIA NOCA (and who should skip it)?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-5 rounded-2xl bg-white border border-[var(--border-color)] space-y-2">
            <strong className="text-[var(--text-dark)] block">Good fit</strong>
            <ul className="list-disc pl-5 space-y-1.5 text-[var(--text-muted)]">
              <li>Developers and QA engineers testing legacy desktop apps without public APIs.</li>
              <li>Security-minded U.S. startup and agency teams designing isolated agent workflows.</li>
              <li>AI researchers comparing deterministic outer-loop checks across open and frontier models.</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-[var(--border-color)] space-y-2">
            <strong className="text-[var(--text-dark)] block">Better to skip for now</strong>
            <ul className="list-disc pl-5 space-y-1.5 text-[var(--text-muted)]">
              <li>Non-technical creators wanting a zero-terminal desktop helper today.</li>
              <li>Anyone who only needs web scraping or browser clicks (try <code>browser-use</code> first).</li>
              <li>Teams expecting turnkey SOC 2 or HIPAA compliance out of a <code>v0.0.2</code> research repo.</li>
            </ul>
          </div>
        </div>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 12. Pros and Cons */}
      <section id="pros-cons" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          12. Pros and cons
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-5 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2">
            <strong className="text-[#065F46] block">Pros</strong>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-800">
              <li>Enforces safety with regular code outside the AI model.</li>
              <li>Open Apache 2.0 codebase anyone can inspect before deploying.</li>
              <li>Honest documentation explaining target-permission limits and mode differences.</li>
              <li>Five-lock checklist transfers directly to other agent frameworks.</li>
              <li>Fast updates: <code>v0.0.2</code> arrived one week after <code>v0.0.1</code> with broader open-model presets and SBOM verification.</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] space-y-2">
            <strong className="text-[#991B1B] block">Cons</strong>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-800">
              <li>Heavy setup: WSL2 (on Windows), Linux Docker socket, <code>systemd</code>, <code>cosign</code>, and a separate VM.</li>
              <li>No bundled AI weights; API usage and cloud VM bills add up fast on long runs.</li>
              <li>Experimental <code>v0.0.2</code> maturity; expect evolving CLI flags and rough edges.</li>
              <li>Target OS account permissions still govern allowed actions inside the VM.</li>
            </ul>
          </div>
        </div>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 13. 7 Mistakes */}
      <section id="mistakes" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          13. 7 common mistakes (and how to fix them)
        </h2>
        <ol className="list-decimal pl-5 space-y-2.5 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Pointing NOCA at your everyday laptop profile.</strong> <em>Fix:</em> Create a disposable VM snapshot with zero personal email, Stripe, or client logins.</li>
          <li><strong>Assuming &quot;Apache 2.0&quot; means zero running cost.</strong> <em>Fix:</em> Budget for vision-heavy API calls and hourly cloud VM runtime before long loops.</li>
          <li><strong>Passing <code>--approve-tools</code> on day one.</strong> <em>Fix:</em> Keep manual exact-call approvals active while learning how the agent behaves.</li>
          <li><strong>Thinking Lite mode enforces all five controls.</strong> <em>Fix:</em> Use the native task runtime for exact-call approvals, reconciliation, and evidence-gated completion.</li>
          <li><strong>Skipping <code>cosign</code> or Docker socket checks on Windows WSL2.</strong> <em>Fix:</em> Confirm <code>systemd</code>, <code>systemctl --user</code>, <code>docker info</code> (<code>OSType: linux</code>), and <code>cosign</code> first.</li>
          <li><strong>Running copy-pasted installer scripts from comment threads.</strong> <em>Fix:</em> Pull <code>install.sh</code> strictly from a release tag you verified on <code>github.com/NVIDIA/NOCA/releases</code>.</li>
          <li><strong>Trusting &quot;Done!&quot; text without checking logs.</strong> <em>Fix:</em> Inspect <code>noca task events</code> and <code>noca task result</code> for recorded proof after every run.</li>
        </ol>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* Topical Cluster Internal Links */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[var(--border-color)] space-y-3">
        <h2 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">
          Related AI agent and open-source guides
        </h2>
        <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
          <Link href="/blog/browser-use-explained/" className="text-[var(--purple-main)] hover:underline">
            browser-use browser automation guide
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/organize-google-drive-with-claude/" className="text-[var(--purple-main)] hover:underline">
            Organize Google Drive with Claude safely
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/claude-code-github-action/" className="text-[var(--purple-main)] hover:underline">
            Claude Code GitHub Action security guide
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/superpowers-claude-code/" className="text-[var(--purple-main)] hover:underline">
            Superpowers for Claude Code
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/freellmapi-setup-guide-truth/" className="text-[var(--purple-main)] hover:underline">
            FreeLLMAPI setup &amp; limits
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/topics/ai-agents/" className="text-[var(--purple-main)] hover:underline">
            AI Agents hub
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/topics/open-source-github/" className="text-[var(--purple-main)] hover:underline">
            Open-Source AI &amp; GitHub hub
          </Link>
        </div>
      </section>

      {/* 14. FAQs (9 PAA questions synced with cornerstone-meta.ts) */}
      <section id="faqs" className="space-y-4">
        <FAQ
          title="14. Frequently asked questions"
          includeSchema={false}
          items={[
            {
              question: 'Is NVIDIA NOCA a replacement for my everyday assistant?',
              answer:
                'No. NVIDIA presents NOCA as an experimental research toolkit for studying safer computer use on isolated target machines, not a one-click consumer assistant.',
            },
            {
              question: 'Is NVIDIA NOCA completely free?',
              answer:
                'The NVIDIA-authored code and CLI are Apache 2.0 ($0). Running tasks still requires your own model API endpoint plus an isolated target VM (local hardware or a paid cloud VM such as $24 to $48 USD/month capped), and dependencies keep their own licenses.',
            },
            {
              question: 'Is NVIDIA NOCA the same as noca.ai?',
              answer:
                'No. NVIDIA NOCA (github.com/NVIDIA/NOCA) is an open-source computer-use agent research toolkit from NVIDIA Labs. noca.ai is an unrelated commercial no-code automation platform.',
            },
            {
              question: 'Can I run NVIDIA NOCA on Windows or macOS?',
              answer:
                'Yes. Windows users run Ubuntu inside WSL2 (with systemd and Linux Docker configured) as the operator host, and Apple Silicon Mac users can run an operator host from a logged-in launchd session, both linked to a separate isolated target VM.',
            },
            {
              question: 'What happens if an agent inside NOCA hits a prompt injection on a website?',
              answer:
                'Separation of authority keeps host API keys, tool tokens, and SSH logins outside the sandbox, and egress rules limit outbound destinations. Inside the target session, the agent still inherits that target account\'s permissions, so keep personal accounts off the VM.',
            },
            {
              question: 'Does NOCA include its own AI model weights?',
              answer:
                'No. You connect your own OpenAI-compatible model endpoint. Release v0.0.2 adds compatibility presets for selected Qwen, DeepSeek, Kimi, GLM, Gemma, Nemotron, and Inkling models alongside frontier models.',
            },
            {
              question: 'How is NVIDIA NOCA different from browser-use?',
              answer:
                'browser-use focuses on automating web browsers through Playwright. NOCA embeds browser-use inside its port 8001 Browser controller, then wraps desktop (port 8000) and terminal (port 8002) access inside OpenShell sandboxing and five outer-loop checks.',
            },
            {
              question: 'Are the five controls useful if I never install NOCA?',
              answer:
                'Yes. Even if you use a completely different framework, the five locks give you a quick checklist to spot missing guardrails before trusting any agent with real tools.',
            },
            {
              question: 'How fast can I clean up a broken test run?',
              answer:
                'Run noca sandbox destroy <sandbox-name> and revert your disposable target VM back to a clean snapshot.',
            },
          ]}
        />
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 15. Takeaways */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          15. Actionable takeaways
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li>Prompts alone cannot keep computer-use agents safe. Regular code outside the model enforces the boundaries.</li>
          <li>Check every agent against the five locks: keep keys out, stop stale clicks, inspect fresh state before retrying, bind approvals to one exact call, and require recorded proof before marking tasks complete.</li>
          <li>Run desktop experiments inside a disposable VM with zero email, QuickBooks, Stripe, or client drives signed in.</li>
          <li>Budget separately for Apache 2.0 code ($0), vision-heavy API usage, and local or cloud VM compute in USD.</li>
          <li>Always verify recorded logs and screenshots instead of trusting a model&apos;s summary text.</li>
        </ul>
      </section>

      {/* 16. Conclusion + Official Sources */}
      <section id="conclusion" className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-navy)] text-white space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
          16. Conclusion and next step
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Ignore the flashy multi-VM demo reels for a minute. The lasting lesson inside NVIDIA NOCA is its architecture: assume the model can be tricked, keep credentials outside the sandbox, and force every click and &quot;done&quot; claim to match live recorded evidence.
        </p>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Bookmark the Section 10 checklist and run it against every browser or desktop agent you test in 2027. If you decide to try NOCA hands-on, start on a blank disposable VM, verify the latest GitHub release tag, and run one read-only task first. Follow <strong>@vd_systems</strong> on Instagram for clear, no-hype breakdowns of open-source AI tools and agent workflows.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://github.com/NVIDIA/NOCA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm transition-colors"
          >
            <span>NVIDIA/NOCA on GitHub</span>
          </a>
          <a
            href="https://research.nvidia.com/ai-security/five-controls-help-keep-computer-use-agents-within-scope"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>NVIDIA Research Post</span>
          </a>
          <a
            href="https://docs.nvidia.com/noca/docs/overview"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>Official Docs Overview</span>
          </a>
        </div>
        <div className="pt-3 border-t border-white/10 text-[11px] sm:text-xs text-slate-300 space-y-1">
          <strong className="text-white block">Official sources and editorial verification (December 26, 2026)</strong>
          <p className="text-slate-400">
            This guide is a documentation and source-code evaluation (not a hands-on stress test of live production accounts). Specifications, release notes, and pricing links were checked directly against primary sources below.
          </p>
          <ul className="list-disc pl-5 space-y-0.5 pt-1">
            <li><a href="https://github.com/NVIDIA/NOCA" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">NVIDIA/NOCA GitHub Repository</a></li>
            <li><a href="https://github.com/NVIDIA/NOCA/releases" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">NVIDIA/NOCA Releases (v0.0.1 and v0.0.2)</a></li>
            <li><a href="https://research.nvidia.com/ai-security/five-controls-help-keep-computer-use-agents-within-scope" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">NVIDIA Research: Five Controls for Computer-Use Agents</a></li>
            <li><a href="https://docs.nvidia.com/noca/docs/overview" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">NVIDIA NOCA Official Docs Overview</a></li>
            <li><a href="https://www.anthropic.com/engineering/claude-code-sandboxing" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">Anthropic Engineering: Claude Code Sandboxing</a></li>
            <li><a href="https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/computer-use-tool" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">Anthropic Docs: Computer Use Tool</a></li>
            <li><a href="https://www.digitalocean.com/pricing/droplets" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">DigitalOcean Basic Droplets USD Pricing</a></li>
            <li><a href="https://www.nvidia.com/en-us/about-nvidia/legal-info/logo-brand-usage/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">NVIDIA Trademark and Brand Usage Guidelines</a></li>
          </ul>
        </div>
      </section>

      <AuthorBox />
    </div>
  );
}
