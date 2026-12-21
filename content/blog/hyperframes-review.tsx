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

export default function HyperFramesReviewArticle() {
  return (
    <div className="space-y-8 text-left leading-relaxed text-[var(--text-dark)]">
      {/* Quick Answer (SEO + GEO) */}
      <div className="p-5 rounded-2xl bg-[#F8F9FD] border-2 border-[var(--purple-main)]/30 text-xs sm:text-sm">
        <strong className="text-[var(--purple-main)] uppercase tracking-wider block font-extrabold text-[11px] mb-1">
          Quick Answer: What Is HyperFrames?
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          <strong>HyperFrames</strong> (<code>heygen-com/hyperframes</code>) is an open-source (Apache-2.0) tool that turns plain HTML, CSS, and JavaScript animations into MP4, WebM, MOV, or GIF videos. It runs locally on your computer with headless Chrome and FFmpeg, so you can build repeatable motion graphics, captions, or vertical Reels without a React bundler or a paid timeline editor.
        </p>
      </div>

      {/* Human, direct intro */}
      <section className="space-y-4">
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          If you have tried asking an AI coding assistant to make a clean animated explainer or a 30-second vertical Reel, you probably hit the same wall. Drag-and-drop video editors are awkward for AI agents to control, and React-based video frameworks add bundler setup just to animate a few text cards.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          <strong>HyperFrames</strong> keeps things simple by sticking to plain web pages. Most coding models already write clean HTML and CSS on the first try, so pairing a web folder with a predictable CLI renderer makes code-driven video much easier to maintain.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          This guide is based on the official repository documentation and public docs checked on December 21, 2026. Below you will see how the renderer works, how to run it on Windows or macOS/Linux, what can trip you up with audio and Windows folder paths, and when you should pick HyperFrames over Remotion or OpenMontage.
        </p>
      </section>

      <KeyTakeaways
        points={[
          'Build videos with standard HTML, CSS, and seekable JavaScript. No React setup or build step required.',
          'Runs completely locally using headless Chrome and FFmpeg under the Apache-2.0 license.',
          'Ships with CLI commands for project setup, live browser preview, linting, diagnostics (doctor), snapshot checks, and MP4/WebM/GIF export.',
          'Official plugin packs teach Claude Code and Codex how to structure scenes and check timing automatically.',
          'On Windows, use short folder paths and explicit audio timing attributes so FFmpeg muxing stays reliable.',
        ]}
      />

      {/* Hero Editorial Visual */}
      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#FAF8F2] shadow-xs">
        <picture>
          <source srcSet="/images/guides/hyperframes-review.webp" type="image/webp" />
          <img
            src="/images/guides/hyperframes-review.jpg"
            alt="HyperFrames HTML, CSS, and JavaScript to MP4 rendering pipeline using Headless Chrome and FFmpeg"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          HyperFrames render flow: HTML/CSS/JS scenes to live preview and lint checks, then frame-by-frame capture in headless Chrome and FFmpeg export.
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
          <li><a href="#at-a-glance" className="hover:underline">HyperFrames at a glance</a></li>
          <li><a href="#how-it-works" className="hover:underline">How HyperFrames works</a></li>
          <li><a href="#installation" className="hover:underline">Setup and CLI commands</a></li>
          <li><a href="#ai-agents" className="hover:underline">Using it with Claude Code and Codex</a></li>
          <li><a href="#use-cases" className="hover:underline">Where it fits best</a></li>
          <li><a href="#audio-windows" className="hover:underline">Audio, Windows, and macOS caveats</a></li>
          <li><a href="#comparison" className="hover:underline">HyperFrames vs. Remotion vs. OpenMontage</a></li>
          <li><a href="#faq" className="hover:underline">Frequently asked questions</a></li>
        </ol>
      </nav>

      {/* 1. At a Glance */}
      <section id="at-a-glance" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. HyperFrames at a glance
        </h2>
        <GitHubRepoCard
          repoName="HyperFrames"
          ownerRepo="heygen-com/hyperframes"
          githubUrl="https://github.com/heygen-com/hyperframes"
          summary="Open-source HTML/CSS/JS video rendering engine built for developers and AI agents, powered locally by headless Chrome and FFmpeg."
          license="Apache-2.0"
          stack="HTML / CSS / JS / Node.js / Headless Chrome / FFmpeg"
          setupDifficulty="Beginner"
          runMode="Local"
          lastVerified="December 21, 2026"
          quickstartCommand="npx hyperframes init my-video"
          securityNote="Confirm Node.js, FFmpeg, and FFprobe are on your PATH. Because compositions render inside headless Chrome, check any third-party CDN scripts or fonts before running templates from unknown sources."
        />

        <ToolVerdictBox
          name="HyperFrames (heygen-com/hyperframes)"
          verdict="A lightweight, practical option for turning HTML motion graphics into clean MP4 files without React boilerplate. It works especially well for repeatable vertical Reels, Shorts, animated charts, and product teasers."
          pricingStatus="Open Source"
          pricingDetail="Apache-2.0 core is free to run locally with no watermarks or per-render cloud fees."
          launchOrUpdateDate="Active in 2026"
          verifiedDate="December 21, 2026"
          handsOnStatus="Reviewed Docs & Demo"
          bestFor="Creators, solo developers, and AI workflow builders who already know basic HTML/CSS or want coding agents to generate scenes."
          strengths={[
            'Plain HTML, CSS, and seekable JS with no React build step',
            'Frame-by-frame local export via headless Chrome and FFmpeg',
            'Built-in lint, check, doctor, and snapshot commands',
            'Official skill plugins for Claude Code and Codex',
          ]}
          limitations={[
            'Needs comfort with basic terminal commands and HTML edits',
            'Audio needs explicit timing tags because Chrome does not play in real time',
            'Deep folder paths on Windows can cause FFmpeg or temp-file errors',
            'Built for motion graphics and layouts, not color grading raw camera footage',
          ]}
          freeAlternative={{
            name: 'FFmpeg directly or Remotion',
            note: 'use FFmpeg for simple cuts and merges, or Remotion if your team already writes React',
          }}
          officialUrl="https://github.com/heygen-com/hyperframes"
          availabilityNote="Works offline globally on Windows, macOS, and Linux."
        />
      </section>

      {/* 2. How It Works */}
      <section id="how-it-works" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. How HyperFrames works
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          A normal browser plays animations in real time. If your laptop gets busy for half a second, frames drop and the video looks choppy. HyperFrames takes the opposite approach.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          It loads your HTML composition in headless Chrome, pauses the clock, captures each frame one by one at an exact timestamp, and sends those images plus your audio tracks to FFmpeg. FFmpeg combines everything into a smooth MP4, WebM, MOV, or GIF file.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          That frame-stepping design is great news on budget or older laptops: rendering might take a little longer, yet the exported video stays smooth at your target frame rate.
        </p>
      </section>

      {/* 3. Setup & CLI Commands */}
      <section id="installation" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. How to install and render your first video
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Make sure you have <strong>Node.js (v22.19+ recommended)</strong> and <strong>FFmpeg</strong> installed locally. You can run every command with <code>npx</code> without installing anything globally first.
        </p>

        <WorkflowStepBlock
          title="Quickstart: HTML to MP4 in five commands"
          subtitle="Runs the same way in Windows PowerShell, macOS Terminal, and Linux shells."
          beforeAfter={{
            before:
              'Manually lining up text layers, keyframes, and captions in a desktop video editor every week.',
            after:
              'Editing or generating reusable HTML/CSS scenes, checking them in your browser, and exporting MP4s from the terminal.',
          }}
          prerequisites={[
            'Node.js v22.19+ available on PATH',
            'FFmpeg and FFprobe installed (macOS: brew install ffmpeg; Windows: winget or choco)',
            'A short project folder path on Windows (for example, C:\\videos\\demo)',
          ]}
          steps={[
            {
              title: 'Check your local setup first',
              description:
                'Run doctor before creating a project so you catch missing FFmpeg or Chrome binaries right away.',
              commandOrPrompt: 'npx hyperframes doctor',
              snippetLabel: 'Terminal: environment check',
            },
            {
              title: 'Create a starter video folder',
              description:
                'This scaffolds a working HTML/CSS/JS composition you can open in any editor.',
              commandOrPrompt: 'npx hyperframes init my-video\ncd my-video',
              snippetLabel: 'Terminal: scaffold project',
            },
            {
              title: 'Preview in your browser',
              description:
                'Check spacing, fonts, and animation timing live before waiting on a full render.',
              commandOrPrompt: 'npx hyperframes preview',
              snippetLabel: 'Terminal: live preview',
            },
            {
              title: 'Lint, check, and snapshot frames',
              description:
                'Catch layout mistakes or broken asset paths early. Running snapshot lets you inspect individual frames without exporting the whole file.',
              commandOrPrompt: 'npx hyperframes lint\nnpx hyperframes check\nnpx hyperframes snapshot',
              snippetLabel: 'Terminal: pre-render checks',
            },
            {
              title: 'Export the final video',
              description:
                'Save an MP4 with --output, omit --output to write into renders/, or switch formats with --format webm or --format gif.',
              commandOrPrompt: 'npx hyperframes render --output final.mp4',
              snippetLabel: 'Terminal: render MP4',
            },
          ]}
        />

        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[var(--border-color)] space-y-2 text-xs sm:text-sm">
          <strong className="font-heading font-bold text-[var(--text-dark)] block">
            Tip for audio cues inside HTML
          </strong>
          <p className="text-[var(--text-muted)] leading-relaxed">
            When adding narration or background music, place explicit timing attributes directly on your audio elements (<code>data-start</code>, <code>data-duration</code>, and <code>data-track-index</code>). That tells the renderer exactly where each clip belongs relative to the captured frames.
          </p>
        </div>
      </section>

      {/* 4. AI Coding Agents */}
      <section id="ai-agents" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. Using HyperFrames with Claude Code or Codex
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          You can prompt a coding agent without installing any plugins, yet adding the official skill pack saves a lot of back-and-forth because the agent learns the right timing attributes and verification commands up front.
        </p>

        <div className="space-y-3 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <strong className="text-[var(--text-dark)] block">Generic skills CLI</strong>
            <code className="block font-mono text-xs bg-[var(--bg-main)] p-2.5 rounded-lg border border-[var(--border-color)]">
              npx skills add heygen-com/hyperframes
            </code>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <strong className="text-[var(--text-dark)] block">Claude Code plugin</strong>
            <code className="block font-mono text-xs bg-[var(--bg-main)] p-2.5 rounded-lg border border-[var(--border-color)] whitespace-pre-wrap">
              {'claude plugin marketplace add heygen-com/hyperframes\nclaude plugin install hyperframes@hyperframes'}
            </code>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <strong className="text-[var(--text-dark)] block">OpenAI Codex plugin</strong>
            <code className="block font-mono text-xs bg-[var(--bg-main)] p-2.5 rounded-lg border border-[var(--border-color)] whitespace-pre-wrap">
              {'codex plugin marketplace add heygen-com/hyperframes\ncodex plugin add hyperframes@hyperframes'}
            </code>
          </div>
        </div>
      </section>

      {/* 5. Use Cases */}
      <section id="use-cases" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. Where HyperFrames fits best
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          {[
            ['Vertical Reels and Shorts (9:16)', 'Kinetic captions, clean card layouts, animated checklists, and crisp hook titles.'],
            ['Product launch teasers', 'UI mockups, smooth browser pan and zoom moves, feature callouts, and end cards.'],
            ['Charts and data explainers', 'Sharp SVG bars, line transitions, counters, and comparison tables at any resolution.'],
            ['Repeatable social series', 'Keep one HTML layout template and swap text or colors for each weekly clip.'],
          ].map(([title, desc]) => (
            <li key={title} className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1">
              <strong className="text-[var(--text-dark)] block">{title}</strong>
              <span className="text-[var(--text-muted)] leading-relaxed block">{desc}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Audio & OS Caveats */}
      <section id="audio-windows" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. Audio, Windows, and macOS caveats
        </h2>
        <Callout type="warning" title="Fix these common issues early">
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
            <li>
              <strong>Headless Chrome audio timing:</strong> Chrome does not tick a normal real-time audio clock when stepped frame by frame. Mark audio elements with <code>data-start</code>, <code>data-duration</code>, and <code>data-track-index</code> so FFmpeg lines up sound accurately.
            </li>
            <li>
              <strong>Windows path limits:</strong> Nested directories can trip Windows MAX_PATH rules and temporary file locks during FFmpeg muxing. Store projects in short folders like <code>C:\videos\my-clip</code>.
            </li>
            <li>
              <strong>macOS permissions:</strong> Install FFmpeg cleanly via Homebrew (<code>brew install ffmpeg</code>) so background worker threads can locate the binary without permission blocks.
            </li>
            <li>
              <strong>Audio sample rates:</strong> Clean WAV or standard AAC files prevent awkward clipping or early cutoffs during MP4 export and automatic Opus conversion for WebM.
            </li>
            <li>
              <strong>Motion graphics only:</strong> HyperFrames draws clean layouts, text, charts, and web animations. If you also need scripted research, voiceovers, or AI video clips, pair it with a full workflow such as OpenMontage.
            </li>
          </ul>
        </Callout>
      </section>

      {/* 7. Comparison */}
      <section id="comparison" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          7. HyperFrames vs. Remotion vs. OpenMontage
        </h2>
        <ComparisonMatrix
          title="Choosing an open-source video tool"
          optionAName="HyperFrames"
          optionBName="Remotion / OpenMontage"
          rows={[
            {
              feature: 'Authoring format',
              optionA: 'Plain HTML, CSS, and seekable JS',
              optionB: 'React/TypeScript (Remotion) or multi-stage YAML pipelines (OpenMontage)',
            },
            {
              feature: 'Build step',
              optionA: 'None. Fast for AI agents to edit directly',
              optionB: 'Node/React bundler (Remotion) or Python + Node + FFmpeg (OpenMontage)',
            },
            {
              feature: 'License',
              optionA: 'Apache-2.0',
              optionB: 'Custom company terms (Remotion); AGPL-3.0 (OpenMontage)',
            },
            {
              feature: 'Best fit',
              optionA: 'Solo creators, vertical clips, and fast HTML motion graphics',
              optionB: 'React engineering teams (Remotion) or full script-to-render pipelines (OpenMontage)',
            },
          ]}
        />
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          OpenMontage supports HyperFrames as one of its rendering backends. If you want an end-to-end production system that writes scripts and gathers media too, read our{' '}
          <Link href="/blog/openmontage-review/" className="text-[var(--purple-main)] font-semibold hover:underline">
            OpenMontage review
          </Link>
          .
        </p>
      </section>

      {/* Internal Links */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[var(--border-color)] space-y-3">
        <h2 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">
          Related guides on Growth Stack Guide
        </h2>
        <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
          <Link href="/blog/openmontage-review/" className="text-[var(--purple-main)] hover:underline">
            OpenMontage review
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/superpowers-claude-code/" className="text-[var(--purple-main)] hover:underline">
            Superpowers for Claude Code
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/topics/ai-automation-future/" className="text-[var(--purple-main)] hover:underline">
            AI Automation and Future Tech hub
          </Link>
        </div>
      </section>

      {/* 8. FAQ */}
      <section id="faq" className="space-y-4">
        <FAQ
          title="Frequently asked questions about HyperFrames"
          items={[
            {
              question: 'Is HyperFrames completely free?',
              answer:
                'Yes. The heygen-com/hyperframes repository is licensed under Apache-2.0 and renders locally on your computer with headless Chrome and FFmpeg. There are no render fees or watermarks.',
            },
            {
              question: 'Do I need to know React to use HyperFrames?',
              answer:
                'No. HyperFrames uses plain HTML, CSS, and JavaScript animations, so you can build and edit videos without a React build pipeline.',
            },
            {
              question: 'Does HyperFrames work on Windows?',
              answer:
                'Yes, with Node.js v22.19+ and FFmpeg added to PATH. Keep project folders in short paths (like C:\\videos\\project) and run "npx hyperframes doctor" first to confirm your setup.',
            },
            {
              question: 'Can I use HyperFrames with Claude Code?',
              answer:
                'Yes. Run "claude plugin marketplace add heygen-com/hyperframes" and "claude plugin install hyperframes@hyperframes" so Claude Code learns the correct timing and validation workflow.',
            },
            {
              question: 'Does HyperFrames generate AI avatars or B-roll footage?',
              answer:
                'No. It is an HTML-to-video rendering engine for motion graphics, captions, charts, and web animations. Pair it with voiceover, stock clips, or AI generation tools when you need filmed or generated footage.',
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
          If you make repeatable vertical Reels, Shorts, explainers, or animated charts and like working with plain HTML or coding agents, HyperFrames keeps the setup lightweight and completely local under Apache-2.0.
        </p>
        <a
          href="https://github.com/heygen-com/hyperframes"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm transition-colors"
        >
          <span>View HyperFrames on GitHub</span>
        </a>
      </section>

      <AuthorBox />
    </div>
  );
}
