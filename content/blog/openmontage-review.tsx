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

export default function OpenMontageReviewArticle() {
  return (
    <div className="space-y-8 text-left leading-relaxed text-[var(--text-dark)]">
      {/* 1. Introduction & Quick Answer */}
      <div className="p-5 rounded-2xl bg-[#F8F9FD] border-2 border-[var(--purple-main)]/30 text-xs sm:text-sm">
        <strong className="text-[var(--purple-main)] uppercase tracking-wider block font-extrabold text-[11px] mb-1">
          Quick Answer: What Is OpenMontage?
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          <strong>OpenMontage</strong> (<code>OpenMontageInc/OpenMontage</code>) is an open-source, AI-agent-orchestrated video production system licensed under <strong>GNU AGPL-3.0</strong>. Instead of generating one short clip at a time in a browser, it turns your AI coding assistant (like Claude Code, Cursor, Windsurf, GitHub Copilot, or Codex) into a multi-stage video crew—handling research, scriptwriting, scene planning, voiceovers, assets, subtitles, and rendering through Python, Node.js, Remotion, HyperFrames, and FFmpeg.
        </p>
      </div>

      <section className="space-y-4">
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Most AI video tools still feel like slot machines: you type a prompt, wait a minute, and get a single 5-to-10-second clip that does not match your narration, pacing, or visual style. Building a full YouTube explainer, Reel, or documentary montage still means bouncing between five separate apps.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          <strong>OpenMontage</strong> takes a completely different route. Instead of acting as another closed prompt-to-video generator, it is a local-first GitHub repository filled with production pipelines, Python tools, and Markdown instructions that your AI coding assistant follows from idea to final MP4.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          In this documentation-based review (reference date: <strong>December 21, 2026</strong>), you will learn how OpenMontage works, what is genuinely free versus paid, how it differs from the separate <strong>OpenMontage Studio</strong> desktop app, how to install it on Windows or macOS/Linux, and whether it fits your workflow.
        </p>
      </section>

      <KeyTakeaways
        points={[
          'OpenMontage is an agentic video production system—not just a single-clip text-to-video generator.',
          'Your AI coding assistant acts as the orchestrator: there is no heavy central Python server running the show.',
          'It includes 12 production pipelines, 100+ tools, and renders through Remotion, HyperFrames, or FFmpeg.',
          'Basic workflows can run without paid media API keys (using offline Piper TTS, local editing, and free/archive footage routes), while cloud AI video/voice providers are pay-as-you-go.',
          'OpenMontage Studio (openmontage.video) is a separate desktop app with optional credit packs—distinct from the self-setup GitHub repo.',
        ]}
      />

      {/* Hero Editorial Visual */}
      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#FAF8F2] shadow-xs">
        <picture>
          <source srcSet="/images/guides/openmontage-review.webp" type="image/webp" />
          <img
            src="/images/guides/openmontage-review.jpg"
            alt="OpenMontage agentic video production workflow diagram from research and script planning to Remotion, HyperFrames, and FFmpeg final rendering"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          Overview of the OpenMontage workflow: Research &rarr; Script &amp; Plan &rarr; Assets &rarr; Compose &rarr; Final Video.
        </figcaption>
      </figure>

      {/* Table of Contents */}
      <nav
        aria-label="Table of contents"
        className="p-5 rounded-2xl bg-white border border-[var(--border-color)] space-y-2 text-xs sm:text-sm"
      >
        <strong className="font-heading font-bold text-[var(--text-dark)] block uppercase tracking-wider text-xs">
          In This Guide
        </strong>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 list-decimal pl-5 text-[var(--purple-main)] font-medium">
          <li><a href="#at-a-glance" className="hover:underline">OpenMontage at a Glance</a></li>
          <li><a href="#what-is-openmontage" className="hover:underline">What Is OpenMontage?</a></li>
          <li><a href="#how-it-works" className="hover:underline">How the Architecture Works</a></li>
          <li><a href="#major-features" className="hover:underline">Major Features &amp; Pipelines</a></li>
          <li><a href="#use-cases" className="hover:underline">What You Can Create</a></li>
          <li><a href="#installation" className="hover:underline">Installation &amp; Setup</a></li>
          <li><a href="#example-prompts" className="hover:underline">Example Copy-Ready Prompts</a></li>
          <li><a href="#pricing" className="hover:underline">Is OpenMontage Free?</a></li>
          <li><a href="#pros-cons" className="hover:underline">Pros and Cons</a></li>
          <li><a href="#comparison" className="hover:underline">OpenMontage vs. Traditional Tools</a></li>
          <li><a href="#license-privacy" className="hover:underline">License, Privacy &amp; Rights</a></li>
          <li><a href="#faq" className="hover:underline">Frequently Asked Questions</a></li>
        </ol>
      </nav>

      {/* 2. At a Glance */}
      <section id="at-a-glance" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. OpenMontage at a Glance
        </h2>
        <GitHubRepoCard
          repoName="OpenMontage"
          ownerRepo="OpenMontageInc/OpenMontage"
          githubUrl="https://github.com/OpenMontageInc/OpenMontage"
          summary="Open-source, agentic video production system that turns AI coding assistants into a structured, multi-stage video studio."
          license="GNU AGPL-3.0"
          stack="Python 3.10+ / Node.js / FFmpeg / Remotion / HyperFrames"
          setupDifficulty="Intermediate"
          runMode="Local & Cloud"
          lastVerified="December 21, 2026"
          quickstartCommand="git clone https://github.com/OpenMontageInc/OpenMontage.git"
          securityNote="The README may show a legacy clone URL (calesthio/OpenMontage.git). Use the canonical OpenMontageInc/OpenMontage repository URL above, and review external API keys and stock-media licenses before publishing commercial videos."
        />

        <ToolVerdictBox
          name="OpenMontage (Self-Setup GitHub Project)"
          verdict="One of the most ambitious open-source approaches to end-to-end AI video production—ideal for creators and developers who want full workflow control, local rendering, and budget gates instead of locked browser subscriptions."
          pricingStatus="Open Source"
          pricingDetail="AGPL-3.0 core is free to self-host; cloud AI video/voice APIs are optional and billed by each provider."
          launchOrUpdateDate="Active in 2026"
          verifiedDate="December 21, 2026"
          handsOnStatus="Reviewed Docs & Demo"
          bestFor="Developers, technical creators, YouTubers, and AI workflow builders comfortable with terminal setup."
          strengths={[
            '12 structured production pipelines from research to final render',
            'Supports keyless local components (Piper TTS, FFmpeg, local editing)',
            'Remotion & HyperFrames code-driven motion graphics',
            'Human approval gates and budget controls before costly API steps',
          ]}
          limitations={[
            'Requires Python, Node.js, FFmpeg, and an AI coding assistant',
            'Not as plug-and-play as browser editors for non-technical beginners',
            'High-end AI video generation still costs money via cloud APIs or local GPUs',
            'AGPL-3.0 license has strict copyleft rules if you build a hosted SaaS',
          ]}
          freeAlternative={{
            name: 'Remotion / FFmpeg directly',
            note: 'if you only need programmatic rendering without agent pipelines',
          }}
          officialUrl="https://github.com/OpenMontageInc/OpenMontage"
          availabilityNote="Global self-setup; cloud provider access varies by region."
        />
      </section>

      {/* 3. What Is OpenMontage? */}
      <section id="what-is-openmontage" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. What Is OpenMontage?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          To understand OpenMontage clearly, it helps to separate three different categories of AI video software:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <span className="font-bold text-[var(--text-dark)] block">1. AI Video Generation</span>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Creates a short raw video clip from a text prompt or reference image. Useful for B-roll, but it does not write your script, cut scenes, or burn captions.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <span className="font-bold text-[var(--text-dark)] block">2. AI-Assisted Editing</span>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Helps you trim silence, add captions, or cut highlights inside an existing timeline editor after you already recorded and gathered assets.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE] space-y-1.5">
            <span className="font-bold text-[#5B21B6] block">3. Agent-Orchestrated Production</span>
            <p className="text-slate-700 leading-relaxed">
              Plans and runs the whole pipeline—research, scripting, asset sourcing, narration, motion graphics, editing, subtitles, and final QA—with you approving key checkpoints.
            </p>
          </div>
        </div>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          <strong>OpenMontage belongs to category 3.</strong> You open the repository inside an AI coding assistant, describe the video you want in plain English, and the assistant reads OpenMontage&apos;s pipeline instructions to coordinate the real tools underneath.
        </p>
      </section>

      {/* 4. How Does OpenMontage Work? */}
      <section id="how-it-works" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. How Does OpenMontage Work?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          According to <code>docs/ARCHITECTURE.md</code>, OpenMontage follows a deliberate rule: <strong>there is no central Python runtime orchestrator</strong>. Instead, your AI coding assistant is the control plane. It reads three layers of instructions:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Layer 1 — Tools (<code>tools/</code>):</strong> Executable Python modules discovered via <code>tools/tool_registry.py</code>, including cost metadata and capabilities.</li>
          <li><strong>Layer 2 — Pipelines &amp; Skills (<code>pipeline_defs/</code> &amp; <code>skills/</code>):</strong> YAML stage manifests and Markdown playbooks defining what to do and when.</li>
          <li><strong>Layer 3 — Technical References (<code>.agents/skills/</code>):</strong> Deep guidance for rendering engines, composition rules, and external providers.</li>
        </ul>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          As the project progresses, it writes structured JSON checkpoints so you can pause, review, or track stages visually in the optional local <strong>Backlot</strong> board (<code>python -m backlot open</code>):
        </p>
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[var(--border-color)] text-xs sm:text-sm font-semibold text-[var(--text-dark)] flex flex-wrap items-center gap-2">
          {['Research', 'Proposal', 'Script', 'Scene Plan', 'Assets', 'Editing', 'Composition', 'Quality Review', 'Final Video'].map((stage, i, arr) => (
            <React.Fragment key={stage}>
              <span className="px-3 py-1 rounded-full bg-[var(--bg-main)] border border-[var(--border-color)]">
                {stage}
              </span>
              {i < arr.length - 1 && <span className="text-[var(--purple-main)]">&rarr;</span>}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* 5. Major Features */}
      <section id="major-features" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. Major Features &amp; Capabilities
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Based on the official README, <code>AGENT_GUIDE.md</code>, and <code>docs/PROVIDERS.md</code>, OpenMontage brings together:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          {[
            ['12 Production Pipelines', 'Pre-structured YAML workflows for explainers, documentary montages, short-form videos, product showcases, and repurposing.'],
            ['Remotion & HyperFrames Rendering', 'Code-driven motion graphics, kinetic captions, charts, and animated scenes built with React/TypeScript (Remotion) or HTML/CSS/GSAP (HyperFrames).'],
            ['FFmpeg Post-Production', 'Low-level cuts, concatenation, audio mixing, encoding, and subtitle burn-in handled locally.'],
            ['Voiceovers & Word-Level Subtitles', 'Offline Piper TTS for zero-cost narration, plus optional cloud voice providers such as ElevenLabs.'],
            ['Real Footage & AI Assets', 'Supports stock/archive footage workflows (such as Pexels) alongside optional AI video/image generation providers (e.g., fal.ai, Veo, Kling, Wan, LTX).'],
            ['Reference-Video Analysis', 'The Video Reference Analyst skill examines a supplied video or URL to extract pacing, structure, and style before planning.'],
            ['Budget Controls & Approvals', 'Surfaces concept options and cost expectations before running expensive generation stages.'],
            ['Backlot Local Board', 'Visual web dashboard launched with python -m backlot open to inspect script cards, stages, and checkpoints.'],
          ].map(([title, desc]) => (
            <div key={title} className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1">
              <h3 className="font-heading font-bold text-sm sm:text-base text-[var(--text-dark)]">
                {title}
              </h3>
              <p className="text-[var(--text-muted)] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          For the full, up-to-date list of integrated video, image, audio, and enhancement backends, check the official{' '}
          <a
            href="https://github.com/OpenMontageInc/OpenMontage/blob/main/docs/PROVIDERS.md"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            docs/PROVIDERS.md
          </a>{' '}
          file on GitHub.
        </p>
      </section>

      {/* 6. What You Can Create */}
      <section id="use-cases" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. What Can You Create With OpenMontage?
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm font-medium text-[var(--text-dark)]">
          {[
            'YouTube Explainers',
            'YouTube Shorts',
            'Instagram Reels',
            'TikTok Clips',
            'Documentary Montages',
            'Educational Videos',
            'Product Demos',
            'Software Tutorials',
            'Podcast Repurposing Clips',
            'Marketing & Promo Videos',
            'Talking-Head Workflows',
            'Animated Storyboards',
          ].map((item) => (
            <div
              key={item}
              className="px-3.5 py-2.5 rounded-xl bg-white border border-[var(--border-color)] text-center"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* 7. Installation & Setup */}
      <section id="installation" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. How to Install and Set Up OpenMontage
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          <strong>Mandatory prerequisites:</strong> Python 3.10+, Node.js (patched 22.x/24.x/26.x releases), FFmpeg, Git, and an AI coding assistant (Claude Code, Cursor, Windsurf, GitHub Copilot, or Codex). <strong>Optional:</strong> Paid cloud API keys for external AI video/voice providers, or local tools like ComfyUI and Blender.
        </p>

        <WorkflowStepBlock
          title="OpenMontage Local Setup (Windows PowerShell & macOS/Linux)"
          subtitle="Always clone from the canonical OpenMontageInc repository URL rather than legacy README references."
          prerequisites={[
            'Python 3.10+ installed and on PATH',
            'Node.js installed for Remotion / HyperFrames',
            'FFmpeg installed and accessible from your terminal',
            'An AI coding assistant opened inside the cloned folder',
          ]}
          steps={[
            {
              title: 'Clone the official repository',
              description:
                'Download OpenMontage from the canonical GitHub organization URL and enter the project folder.',
              commandOrPrompt:
                'git clone https://github.com/OpenMontageInc/OpenMontage.git\ncd OpenMontage',
              snippetLabel: 'Windows PowerShell / macOS / Linux',
            },
            {
              title: 'Install Python and Node dependencies',
              description:
                'On macOS/Linux with make installed, run "make setup". On Windows PowerShell (or manually everywhere), install Python packages, optional offline Piper TTS, and Remotion dependencies.',
              commandOrPrompt:
                'pip install -r requirements.txt\npip install piper-tts\ncd remotion-composer\nnpm install\ncd ..',
              snippetLabel: 'Manual Setup (Works on Windows & macOS/Linux)',
              humanCheck:
                'Verify FFmpeg works locally by running "ffmpeg -version" before generating your first video.',
            },
            {
              title: 'Create your environment file (.env)',
              description:
                'Copy the example template. You can leave cloud API keys blank for a local/keyless first test using offline Piper TTS and local tools, or add keys later only for the providers you want.',
              commandOrPrompt:
                '# macOS / Linux:\ncp .env.example .env\n\n# Windows PowerShell:\nCopy-Item .env.example .env',
              snippetLabel: 'Environment Configuration',
            },
            {
              title: 'Open the repo in your AI coding assistant',
              description:
                'Launch Claude Code, Cursor, or another supported assistant inside the OpenMontage folder. Optionally start the Backlot visual board in a second terminal.',
              commandOrPrompt: 'python -m backlot open',
              snippetLabel: 'Optional Local Visual Dashboard',
            },
          ]}
        />
      </section>

      {/* 8. Example Prompts */}
      <section id="example-prompts" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          7. Example Prompts for OpenMontage
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Once your AI coding assistant is open inside the repository, try clear prompts like these:
        </p>
        <div className="space-y-3 text-xs sm:text-sm">
          {[
            ['Animated Educational Explainer', 'Create a 60-second animated explainer on how HTTP caching works. Use a calm narrator voice (prefer local Piper TTS if available), clean diagram visuals, word-level subtitles, and show me the script and scene plan before rendering.'],
            ['YouTube Documentary Montage', 'Build a 2-minute documentary-style montage about the history of open-source software using stock or public-domain footage only. Keep narration concise and pause for my approval before downloading assets.'],
            ['Instagram Reel (9:16)', 'Turn this 5-point productivity checklist into a 30-second vertical 9:16 Instagram Reel with bold kinetic typography, fast scene pacing, and burned-in captions. Keep costs at $0 using local tools.'],
            ['Product Promotional Video', 'Create a 45-second product showcase video for my SaaS web app using these screenshots. Highlight 3 core features, add background music, and render a clean 1080p MP4 with Remotion.'],
            ['Podcast-to-Short-Clips Workflow', 'Analyze this local podcast recording, identify the top 3 standalone 30–60 second insights, crop to 9:16 vertical, add word-level captions, and export each clip separately.'],
          ].map(([label, prompt]) => (
            <div key={label} className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
              <strong className="font-heading font-bold text-[var(--text-dark)] block">{label}</strong>
              <p className="font-mono text-xs text-slate-700 bg-[var(--bg-main)] p-3 rounded-xl border border-[var(--border-color)]">
                &ldquo;{prompt}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Is OpenMontage Free? */}
      <section id="pricing" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          8. Is OpenMontage Free? (Repo vs. OpenMontage Studio)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          The short answer is: <strong>the open-source core is free, but the full workflow is not always $0</strong>. Your actual cost depends on which providers and hardware you choose—and whether you use the self-setup GitHub repo or the separate <strong>OpenMontage Studio</strong> desktop app.
        </p>

        <ComparisonMatrix
          title="OpenMontage Cost & Setup Comparison"
          optionAName="GitHub Repo (Self-Setup)"
          optionBName="OpenMontage Studio (Desktop App)"
          rows={[
            {
              feature: 'Software Cost',
              optionA: 'Free (GNU AGPL-3.0)',
              optionB: 'Free download ($0) if bringing your own accounts/local models',
            },
            {
              feature: 'Local Editing, TTS & Subtitles',
              optionA: '$0 using Piper TTS, FFmpeg & local rendering',
              optionB: '$0 for local steps (transcription, offline voices, editing)',
            },
            {
              feature: 'Cloud AI Video / Voice Costs',
              optionA: 'Bring your own API keys (billed by each provider)',
              optionB: 'Optional credits (~1,000 credits for $10 pay-as-you-go, or from $20/mo for 2,200 credits)',
            },
            {
              feature: 'Watermarks',
              optionA: 'None from OpenMontage',
              optionB: 'No watermarks added by Studio',
            },
            {
              feature: 'Best For',
              optionA: 'Developers & tinkerers who want full repo control',
              optionB: 'Creators wanting an easier Windows/Apple Silicon desktop UI',
            },
          ]}
        />

        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          Pricing for optional Studio credits was checked on{' '}
          <a
            href="https://openmontage.video/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            openmontage.video
          </a>{' '}
          as of December 21, 2026. Always verify current provider rates before running large cloud generation batches.
        </p>
      </section>

      {/* 10. Pros and Cons */}
      <section id="pros-cons" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          9. OpenMontage Pros and Cons
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-5 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2">
            <h3 className="font-heading font-bold text-[#065F46]">Advantages</h3>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-800">
              <li>True open-source foundation with customizable YAML pipelines and skills.</li>
              <li>Supports both free local components and optional cloud AI providers.</li>
              <li>Human approval gates prevent surprise spending on expensive generations.</li>
              <li>No vendor watermarks or forced lock-in to a single model.</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-[#FFFBF0] border border-[#FDE68A] space-y-2">
            <h3 className="font-heading font-bold text-[#92400E]">Limitations</h3>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-800">
              <li>Installing Python, Node.js, FFmpeg, and agent hooks takes technical patience.</li>
              <li>Output quality still depends heavily on your prompt clarity, selected model, and editing checks.</li>
              <li>Local AI video generation (e.g., via ComfyUI) requires capable GPU hardware.</li>
              <li>Third-party stock footage, music, and AI outputs still carry their own license terms.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 11. Comparison */}
      <section id="comparison" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          10. OpenMontage vs. Traditional AI Video Generators
        </h2>
        <ComparisonMatrix
          title="Approach Comparison: Agentic Repo vs. Browser Prompt-to-Video"
          optionAName="OpenMontage"
          optionBName="Typical Browser AI Video Tool"
          rows={[
            {
              feature: 'Scope',
              optionA: 'End-to-end multi-scene production pipeline',
              optionB: 'Single clip or template-based video generation',
            },
            {
              feature: 'Setup Effort',
              optionA: 'Higher (local dependencies + coding agent)',
              optionB: 'Very low (sign up and click generate)',
            },
            {
              feature: 'Provider Lock-In',
              optionA: 'Low (swap local & cloud providers)',
              optionB: 'High (locked to one vendor’s models & credits)',
            },
            {
              feature: 'Customization',
              optionA: 'Full code & YAML pipeline control',
              optionB: 'Limited to UI sliders and presets',
            },
            {
              feature: 'Cost Control',
              optionA: 'Keyless local paths + budget approval gates',
              optionB: 'Usually monthly subscription or credit burn',
            },
          ]}
        />
      </section>

      {/* 12. License, Privacy & Rights */}
      <section id="license-privacy" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          11. License, Privacy, and Content Rights
        </h2>
        <Callout type="warning" title="Important Legal & Commercial Notes">
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
            <li>
              <strong>GNU AGPL-3.0 License:</strong> You can run, modify, and study OpenMontage freely. However, if you modify it and offer it as a networked service (such as a public SaaS app), AGPL-3.0 generally requires releasing your modified source code under the same license.
            </li>
            <li>
              <strong>Local files vs. external APIs:</strong> Project files and renders live locally on your computer, but any text, images, or audio you send to external cloud APIs are governed by that provider&apos;s privacy policy.
            </li>
            <li>
              <strong>Stock footage &amp; music rights:</strong> Always check the individual license of any Pexels clip, public-domain archive video, music track, or AI-generated asset before using it in monetized or client work.
            </li>
          </ul>
        </Callout>
      </section>

      {/* Internal Links */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[var(--border-color)] space-y-3">
        <h2 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">
          Related Guides on Growth Stack Guide
        </h2>
        <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
          <Link href="/blog/claude-mem-github-persistent-memory-guide/" className="text-[var(--purple-main)] hover:underline">
            claude-mem Guide (Memory for AI Coding Agents) &rarr;
          </Link>
          <span className="text-slate-300">•</span>
          <Link href="/topics/open-source-github/" className="text-[var(--purple-main)] hover:underline">
            Open-Source AI &amp; GitHub Repos &rarr;
          </Link>
          <span className="text-slate-300">•</span>
          <Link href="/topics/ai-agents/" className="text-[var(--purple-main)] hover:underline">
            AI Agents &amp; Task Workflows &rarr;
          </Link>
        </div>
      </section>

      {/* 13. FAQ */}
      <section id="faq" className="space-y-4">
        <FAQ
          title="Frequently Asked Questions About OpenMontage"
          items={[
            {
              question: 'What is OpenMontage?',
              answer:
                'OpenMontage is an open-source, agentic video production system that uses your AI coding assistant to research, script, gather assets, edit, subtitle, and render complete multi-scene videos locally or with optional cloud APIs.',
            },
            {
              question: 'Is OpenMontage free?',
              answer:
                'The open-source repository (AGPL-3.0) is free to download and run. Local editing, FFmpeg assembly, and offline Piper TTS cost nothing. Cloud AI video, image, and voice providers charge usage fees through their own APIs.',
            },
            {
              question: 'Is OpenMontage open source?',
              answer:
                'Yes. The GitHub repository (OpenMontageInc/OpenMontage) is licensed under the GNU Affero General Public License v3.0 (AGPL-3.0).',
            },
            {
              question: 'Does OpenMontage require API keys?',
              answer:
                'No for basic local and keyless workflows (such as offline Piper TTS and local FFmpeg/Remotion rendering). Yes if you want cloud-hosted AI video, voice, or image generation models.',
            },
            {
              question: 'Can I use OpenMontage on Windows?',
              answer:
                'Yes. The self-setup repo can be installed using Python, Node.js, Git, and FFmpeg in Windows PowerShell. The separate OpenMontage Studio desktop app also supports Windows x64 PCs.',
            },
            {
              question: 'Does OpenMontage require a powerful GPU?',
              answer:
                'No for local editing, Remotion/HyperFrames rendering, stock footage, and cloud API workflows. A strong GPU is only needed if you run heavy local AI video/image generation models such as ComfyUI workflows.',
            },
            {
              question: 'Which AI coding assistants work with OpenMontage?',
              answer:
                'Documentation highlights support for AI coding assistants including Claude Code, Cursor, Windsurf, GitHub Copilot, and OpenAI Codex.',
            },
            {
              question: 'Can OpenMontage create YouTube videos and Instagram Reels?',
              answer:
                'Yes. Its built-in pipelines support long-form explainers, documentary montages, and vertical 9:16 short-form formats for YouTube Shorts, Instagram Reels, and TikTok.',
            },
            {
              question: 'Is OpenMontage suitable for beginners?',
              answer:
                'If you are comfortable installing Python, Node.js, and FFmpeg, the workflow is approachable. Complete non-technical beginners may prefer the OpenMontage Studio desktop app or a simpler browser editor.',
            },
            {
              question: 'What is the difference between OpenMontage and OpenMontage Studio?',
              answer:
                'OpenMontage is the free self-setup AGPL-3.0 GitHub project. OpenMontage Studio (openmontage.video) is a separate desktop app offering a visual interface, optional credit packs ($10 pay-as-you-go or from $20/month), and native ComfyUI/Blender integration.',
            },
          ]}
        />
      </section>

      {/* 14. Final Verdict */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-navy)] text-white space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
          Final Verdict: Should You Try OpenMontage?
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          OpenMontage is not a one-click browser toy—it is a serious, modular open-source production system for people who already use AI coding assistants and want full control over scripting, editing, rendering, and API budgets. If you prefer simplicity over flexibility, start with a standard browser video tool or check out OpenMontage Studio. If you enjoy building customizable, repeatable video workflows, the GitHub repo is well worth exploring.
        </p>
        <div className="pt-1 flex flex-wrap gap-3">
          <a
            href="https://github.com/OpenMontageInc/OpenMontage"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm transition-colors"
          >
            <span>Explore OpenMontage on GitHub &rarr;</span>
          </a>
          <a
            href="https://openmontage.video/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>View OpenMontage Studio</span>
          </a>
        </div>
      </section>

      <AuthorBox />
    </div>
  );
}
