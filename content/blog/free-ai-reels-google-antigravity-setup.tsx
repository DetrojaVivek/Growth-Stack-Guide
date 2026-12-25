import React from 'react';
import Link from 'next/link';
import KeyTakeaways from '@/components/KeyTakeaways';
import ComparisonMatrix from '@/components/ComparisonMatrix';
import Callout from '@/components/Callout';
import FAQ from '@/components/FAQ';
import AuthorBox from '@/components/AuthorBox';
import { WorkflowStepBlock, CopyCommandButton } from '@/components/editorial';

const FOLDER_STRUCTURE = `reels-engine/
├── references/            # Drop 3 short reference videos here
├── voiceovers/            # Optional: drop your recorded .mp3 or .wav
├── projects/              # Generated HyperFrames video folders
├── renders/               # Final 1080x1920 MP4 exports
└── .agents/
    └── rules/
        └── reel-style.md  # Saved master style sheet rule`;

const FULL_AUTO_SETUP_PROMPT = `You are setting up a free 9:16 vertical Reels video engine inside this folder.

First, detect my operating system (Windows, macOS, or Linux) and shell automatically.

Then do these steps in order without skipping checks:
1. Check if Node.js (v22.19+), Python (3.10+), FFmpeg, and FFprobe are installed.
   - If anything is missing, tell me what is missing and run (or give me) the exact install command for my OS (winget/choco on Windows, Homebrew on macOS, apt/dnf on Linux).
2. Create these folders if missing: references/, voiceovers/, projects/, renders/, and .agents/rules/.
3. Create a Python virtual environment at .venv and activate it properly for my OS.
4. Install faster-whisper and edge-tts inside .venv. (If I ask for offline voiceover later, remind me we can install piper-tts.)
5. Run "npx hyperframes doctor" and confirm headless Chrome, Node.js, and FFmpeg all pass. If Windows reports a long-path warning, suggest moving this folder to a short path like C:\\reels-engine.
6. Check whether references/ already contains videos. Do not guess or invent style specs if it is empty.
7. Finish with a short status summary: what passed, what still needs my action, and the exact prompt I should paste next.

Do not install paid apps, add paid subscriptions, or ask for API keys.`;

const STYLE_ANALYSIS_PROMPT = `Look at the 3 reference videos inside references/.
Break down only the reusable editing craft:
- What happens in the first 3 seconds to grab attention
- Average seconds between visual changes or cuts
- Transition and animation feel (clean slide, subtle zoom, fade, hard cut)
- Text hierarchy, caption position, mobile safe margins, and background contrast
- Audio pacing, voice clarity, and where light sound effects land

Do not copy any creator's script, brand name, logo, watermark, copyrighted video clip, or music track.
Save one original, reusable style guide to .agents/rules/reel-style.md with YAML frontmatter "trigger: always_on" so every future Reel uses the same formatting automatically.`;

const SAMPLE_RULE = `---
trigger: always_on
---

# Vertical Reel Style Sheet (1080x1920)

- Format: 9:16 portrait (1080x1920), 30 fps, MP4 (H.264 + AAC)
- Safe zones: Keep captions inside the middle 75% height so app buttons never cover text
- Pacing: New visual beat every 2 to 4 seconds; opening hook visible by 0.5 seconds
- Captions: Short 2 to 4 word chunks synced to Whisper word timestamps, high contrast
- Motion: Simple ease-out slide or scale moves; avoid noisy bouncing effects
- Audio: Clear voiceover in front; light royalty-free SFX only on key transitions
- Originality: Write original scripts and stick to royalty-free or locally generated assets`;

const ALL_IN_ONE_REEL_PROMPT = `Make a 35-second vertical Reel (1080x1920) following .agents/rules/reel-style.md.
Topic: [Write your topic here]

Handle the entire workflow inside this folder:
1. Write a natural, easy-to-read script (85 to 100 words). Pause once and let me approve the script before rendering audio if it includes specific facts or numbers.
2. Create a clean project folder under projects/[short-slug]/.
3. Voiceover: If I placed an audio file in voiceovers/, use it and gently trim leading/trailing dead air with FFmpeg. Otherwise generate voice.mp3 using edge-tts from our .venv.
4. Transcribe the voiceover with faster-whisper inside .venv to export exact word-level timestamps.
5. Build a HyperFrames HTML/CSS/JS composition at 1080x1920 synced to those word timestamps, with explicit audio tags (data-start, data-duration, data-track-index).
6. Run "npx hyperframes lint" and "npx hyperframes check" and fix any errors automatically.
7. Start "npx hyperframes preview" so I can watch it in my browser. Do not run the final MP4 render until I say "looks good, render it".
8. After approval, render to renders/[short-slug].mp4 and confirm the file path and duration.`;

const VOICEOVER_SHORTCUT_PROMPT = `Use voiceovers/my-recording.wav and follow .agents/rules/reel-style.md.
Transcribe with faster-whisper, build the synced 1080x1920 HyperFrames project, run lint and check, and open the live preview before exporting to renders/.`;

const QUICK_REVISE_PROMPT = `Open the latest project in projects/. Tighten the opening hook so text appears on frame 1, make the captions slightly larger inside safe margins, re-run lint, and refresh the live preview.`;

export default function FreeAiReelsGoogleAntigravityArticle() {
  return (
    <div className="space-y-8 text-left leading-relaxed text-[var(--text-dark)]">
      {/* Quick Answer (SEO + GEO) */}
      <div className="p-5 rounded-2xl bg-[#F8F9FD] border-2 border-[var(--purple-main)]/30 text-xs sm:text-sm">
        <strong className="text-[var(--purple-main)] uppercase tracking-wider block font-extrabold text-[11px] mb-1">
          Quick Answer: Free AI Reels Setup in Google Antigravity
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          You can make vertical 9:16 Reels and YouTube Shorts for <strong>$0 in software fees</strong> by pairing Google Antigravity&apos;s free individual plan with four free tools: <strong>HyperFrames</strong> (HTML-to-video graphics), <strong>FFmpeg</strong> (cuts and encoding), <strong>faster-whisper</strong> (word-level captions), and <strong>edge-tts</strong> (voiceovers). The prompts, folder layout, and saved style rule stay the same on Windows, MacBook (macOS), and Linux; only the initial install commands change slightly per OS.
        </p>
      </div>

      {/* Intro */}
      <section className="space-y-4">
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          If you publish short vertical videos every week, most editing apps push you toward the same trade-off: pay a monthly subscription to remove watermarks and unlock auto-captions, or spend an hour dragging text blocks on a timeline.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Setting up a small local video folder inside Google Antigravity flips that routine. You set up four free tools once, write down your formatting preferences in a single rule file, and then let the agent handle transcription, scene layout, timing, and checks from a prompt. You still watch the browser preview before exporting, which keeps mistakes from sneaking into finished posts.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Every setup step and free-tier limit below reflects official documentation as of December 23, 2026. You will see what stays identical on Windows, MacBook, and Linux, what changes during install, the copy-paste prompts that automate most of the pipeline, and the honest limits to plan around.
        </p>
      </section>

      <KeyTakeaways
        points={[
          'Software cost is $0 with Google Antigravity Free Individual tier plus HyperFrames, FFmpeg, faster-whisper, and edge-tts.',
          'Windows, macOS (MacBook Intel and Apple Silicon), and Linux all use the exact same prompts, folder tree, and rule files.',
          'The free Antigravity tier runs on a weekly reset limit, so shorter 20 to 60 second videos help stretch your quota.',
          'Use one master prompt to let Antigravity detect your OS, set up the virtual environment, run health checks, and pause only before final rendering.',
          'Keep Piper TTS or your own mic recording handy as an offline backup in case Edge TTS changes or throttles.',
        ]}
      />

      {/* Hero Illustration */}
      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#FAF8F2] shadow-xs">
        <picture>
          <source srcSet="/images/guides/free-ai-reels-google-antigravity-setup.webp" type="image/webp" />
          <img
            src="/images/guides/free-ai-reels-google-antigravity-setup.jpg"
            alt="Editorial illustration of a free AI Reels workflow combining a 9:16 vertical phone preview, HTML motion graphics, captions, voiceover soundwaves, and automation"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          One folder ties together HTML motion graphics, voiceover audio, word-level captions, and live 9:16 previews before final MP4 export.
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
          <li><a href="#tools-overview" className="hover:underline">The 4 free tools explained</a></li>
          <li><a href="#os-comparison" className="hover:underline">Windows vs. MacBook vs. Linux</a></li>
          <li><a href="#folder-setup" className="hover:underline">Clean folder structure</a></li>
          <li><a href="#auto-setup" className="hover:underline">Auto-setup prompt (Step 1 &amp; 2)</a></li>
          <li><a href="#style-rule" className="hover:underline">Build a reusable style rule (Step 3)</a></li>
          <li><a href="#all-in-one" className="hover:underline">Full automation prompt (Step 4)</a></li>
          <li><a href="#limits" className="hover:underline">Limits, backups, and tips</a></li>
          <li><a href="#faq" className="hover:underline">Frequently asked questions</a></li>
        </ol>
      </nav>

      {/* 1. Tools Overview */}
      <section id="tools-overview" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. What the four free tools do
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Think of this setup as four small specialists inside one folder. Each piece is free, and each one is easy to swap out later if your needs change.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1">
            <strong className="text-[var(--text-dark)] block">HyperFrames (Apache-2.0)</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Draws your titles, charts, cards, and transitions using plain HTML, CSS, and JavaScript, then exports crisp MP4 video via headless Chrome. Read our{' '}
              <Link href="/blog/hyperframes-review/" className="text-[var(--purple-main)] font-semibold hover:underline">
                HyperFrames review
              </Link>{' '}
              if you want a closer look at its CLI.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1">
            <strong className="text-[var(--text-dark)] block">FFmpeg (Open Source)</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              The workhorse behind the scenes. It trims silence, mixes music with voiceover, scales media to 1080x1920, and encodes the final file.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1">
            <strong className="text-[var(--text-dark)] block">faster-whisper (MIT)</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Listens to your narration locally on your computer and saves exact word-level timestamps so captions highlight right on beat.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1">
            <strong className="text-[var(--text-dark)] block">edge-tts (Open-Source Wrapper)</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Turns scripts into natural-sounding MP3 voiceovers without an API key. Because it uses Microsoft Edge&apos;s online read-aloud service without a formal SLA, keep Piper TTS or your own mic recording ready as a fallback.
            </p>
          </div>
        </div>
      </section>

      {/* 2. OS Compatibility */}
      <section id="os-comparison" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. Windows vs. MacBook (macOS) vs. Linux: what stays the same?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          The good news is you do <strong>not</strong> need three different workflows. Once Node.js, Python, and FFmpeg are installed, everything inside Google Antigravity behaves almost identically across Windows, MacBook (Intel and Apple Silicon M-series), and Linux.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-1.5">
            <strong className="text-[#065F46] block">100% the same on every OS</strong>
            <ul className="list-disc pl-5 space-y-1 text-slate-800">
              <li>Folder layout (<code>references/</code>, <code>projects/</code>, <code>renders/</code>)</li>
              <li>Rule path (<code>.agents/rules/reel-style.md</code>)</li>
              <li>Every Antigravity prompt in this guide</li>
              <li>HyperFrames commands (<code>doctor</code>, <code>preview</code>, <code>lint</code>, <code>render</code>)</li>
              <li>Python package names (<code>faster-whisper</code>, <code>edge-tts</code>)</li>
            </ul>
          </div>
          <div className="p-4 rounded-2xl bg-[#FFFBF0] border border-[#FDE68A] space-y-1.5">
            <strong className="text-[#92400E] block">Slightly different during install</strong>
            <ul className="list-disc pl-5 space-y-1 text-slate-800">
              <li>How you install FFmpeg, Node.js, and Python</li>
              <li>How you activate the Python virtual environment (<code>.venv</code>)</li>
              <li>Short folder paths matter most on Windows (<code>C:\reels-engine</code>)</li>
              <li>On macOS, Homebrew handles PATH cleanly</li>
              <li>On Linux, make sure Chromium libraries exist for headless Chrome</li>
            </ul>
          </div>
        </div>

        <ComparisonMatrix
          title="Quick OS command reference"
          optionAName="Windows (PowerShell)"
          optionBName="MacBook (macOS) / Linux"
          rows={[
            {
              feature: 'Install FFmpeg',
              optionA: 'winget install Gyan.FFmpeg',
              optionB: 'macOS: brew install ffmpeg | Ubuntu/Debian: sudo apt install ffmpeg',
            },
            {
              feature: 'Create Python .venv',
              optionA: 'python -m venv .venv',
              optionB: 'python3 -m venv .venv',
            },
            {
              feature: 'Activate .venv',
              optionA: '.venv\\Scripts\\Activate.ps1',
              optionB: 'source .venv/bin/activate',
            },
            {
              feature: 'Best folder path',
              optionA: 'C:\\reels-engine (short path avoids MAX_PATH errors)',
              optionB: '~/reels-engine (works cleanly in your home folder)',
            },
            {
              feature: 'Install Python tools',
              optionA: 'pip install faster-whisper edge-tts',
              optionB: 'pip install faster-whisper edge-tts',
            },
          ]}
        />
      </section>

      {/* 3. Folder Layout */}
      <section id="folder-setup" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. Folder structure to keep everything tidy
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Whether you create these folders yourself or let Antigravity make them in the prompt below, keeping references, recordings, drafts, and finished MP4s separated stops messy file overwrites when you make multiple videos in a row.
        </p>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              reels-engine/ Layout
            </span>
            <CopyCommandButton text={FOLDER_STRUCTURE} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre">
            <code>{FOLDER_STRUCTURE}</code>
          </pre>
        </div>
      </section>

      {/* 4. Auto Setup Prompt (Steps 1 & 2) */}
      <section id="auto-setup" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. Steps 1 and 2: Open Antigravity and run the auto-setup prompt
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Open your empty <code>reels-engine/</code> folder in Google Antigravity. Remember how the <strong>Free Individual tier ($0/month)</strong> works: agent usage follows a <strong>weekly limit</strong> rather than the shorter 5-hour rolling window on paid Google AI Pro and Ultra plans. Short, clear prompts save quota.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Paste this single setup prompt. Antigravity detects whether you are on Windows, MacBook, or Linux, sets up the environment, checks all four tools, and tells you if anything needs manual approval:
        </p>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Auto-Setup Prompt (Detects Windows, macOS, or Linux)
            </span>
            <CopyCommandButton text={FULL_AUTO_SETUP_PROMPT} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{FULL_AUTO_SETUP_PROMPT}</code>
          </pre>
        </div>

        <WorkflowStepBlock
          title="Manual fallback (if you prefer checking yourself)"
          subtitle="You only need these commands if you want to verify or fix a step manually."
          prerequisites={[
            'Node.js v22.19+ on PATH',
            'Python 3.10+ on PATH',
            'FFmpeg and FFprobe installed for your OS',
          ]}
          steps={[
            {
              title: 'Confirm base runtimes',
              description: 'Check versions in your terminal.',
              commandOrPrompt: 'node -v\npython --version\nffmpeg -version',
              snippetLabel: 'Runtime check',
            },
            {
              title: 'Install faster-whisper and edge-tts',
              description: 'Inside your activated .venv folder, install both Python libraries.',
              commandOrPrompt: 'pip install faster-whisper edge-tts',
              snippetLabel: 'Python packages',
              humanCheck:
                'Want 100% offline voiceover? Install "pip install piper-tts" as a local backup.',
            },
            {
              title: 'Verify HyperFrames',
              description: 'Confirms headless Chrome and FFmpeg are linked properly.',
              commandOrPrompt: 'npx hyperframes doctor',
              snippetLabel: 'Health check',
            },
          ]}
        />
      </section>

      {/* 5. Style Rule (Step 3) */}
      <section id="style-rule" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. Step 3: Turn three reference clips into one reusable style rule
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          If you skip this step, every video comes out looking like a random template. Drop three short videos whose pacing and visual clarity you like into <code>references/</code>, then ask Antigravity to document their broad editing rules in <code>.agents/rules/reel-style.md</code>.
        </p>

        <Callout type="warning" title="Learn craft, stay original">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Focus strictly on editing patterns: cut timing, caption size, safe zones, contrast, and light sound cues. Never copy another creator&apos;s script, logo, watermark, copyrighted video clips, or music.
          </p>
        </Callout>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Prompt: Analyze References and Save Style Rule
            </span>
            <CopyCommandButton text={STYLE_ANALYSIS_PROMPT} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{STYLE_ANALYSIS_PROMPT}</code>
          </pre>
        </div>

        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Antigravity loads rules automatically from <code>.agents/rules/*.md</code> (legacy <code>.agent/rules/*.md</code> works too). You can also skip reference videos and paste this clean starter rule right away, then tweak colors and pacing to fit your own brand:
        </p>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Starter Template: .agents/rules/reel-style.md
            </span>
            <CopyCommandButton text={SAMPLE_RULE} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{SAMPLE_RULE}</code>
          </pre>
        </div>
      </section>

      {/* 6. Full Auto Master Prompt (Step 4) */}
      <section id="all-in-one" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. Step 4: Full-automation master prompt (script to final MP4)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Once your workspace and rule file are ready, you do not need to micromanage every tool one command at a time. Paste this master prompt whenever you want a new Reel. Notice it automates all the heavy work while pausing once for script accuracy and once for your live preview check before exporting.
        </p>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              All-in-One Automation Prompt
            </span>
            <CopyCommandButton text={ALL_IN_ONE_REEL_PROMPT} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{ALL_IN_ONE_REEL_PROMPT}</code>
          </pre>
        </div>

        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          After you run the full workflow once, shorter prompts keep your weekly free quota safe:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
            <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
              <span className="text-[11px] font-mono font-semibold text-slate-300">
                Shortcut: Own Voiceover
              </span>
              <CopyCommandButton text={VOICEOVER_SHORTCUT_PROMPT} label="Copy" />
            </div>
            <pre className="p-3.5 text-xs font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
              <code>{VOICEOVER_SHORTCUT_PROMPT}</code>
            </pre>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
            <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
              <span className="text-[11px] font-mono font-semibold text-slate-300">
                Shortcut: Quick Visual Polish
              </span>
              <CopyCommandButton text={QUICK_REVISE_PROMPT} label="Copy" />
            </div>
            <pre className="p-3.5 text-xs font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
              <code>{QUICK_REVISE_PROMPT}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* 7. Honest Limits */}
      <section id="limits" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          7. Honest limits and troubleshooting tips
        </h2>
        <ComparisonMatrix
          title="What goes smoothly vs. what needs attention"
          optionAName="What works well"
          optionBName="What to watch out for"
          rows={[
            {
              feature: 'Free tier quota',
              optionA: '$0 for software and short 20 to 60s clips',
              optionB: 'Antigravity free quota resets weekly; avoid re-rendering 10 times',
            },
            {
              feature: 'Voiceover (Edge TTS)',
              optionA: 'Natural voices quickly with no API key',
              optionB: 'Unofficial online endpoint; keep Piper TTS or own mic ready',
            },
            {
              feature: 'Captions (Whisper)',
              optionA: 'Accurate word timestamps locally on CPU',
              optionB: 'Long audio takes longer without a GPU',
            },
            {
              feature: 'Audio sync (HyperFrames)',
              optionA: 'Clean MP4 output when timing tags are set',
              optionB: 'Always check data-start, data-duration, and preview before export',
            },
          ]}
        />
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Automation speeds up repetitive assembly, though taste and fact-checking still need your eyes. Always watch the finished MP4 once with sound on before posting. If you later want a heavier system for multi-scene documentaries or stock-footage pipelines, read our{' '}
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
          <Link href="/blog/hyperframes-review/" className="text-[var(--purple-main)] hover:underline">
            HyperFrames review
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/openmontage-review/" className="text-[var(--purple-main)] hover:underline">
            OpenMontage review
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
          title="Frequently asked questions"
          includeSchema={false}
          items={[
            {
              question: 'Does this exact setup work on Windows, MacBook, and Linux?',
              answer:
                'Yes. Prompts, folder layout, saved style rules, and HyperFrames rendering commands stay identical across all three systems. Only the initial install commands and Python virtual environment activation syntax differ slightly.',
            },
            {
              question: 'Can Google Antigravity run the whole video workflow automatically?',
              answer:
                'Almost all of it. Once tools are installed and your style rule is saved, one master prompt handles script drafting, voiceover, Whisper timestamps, HyperFrames layout, and lint checks. It is smartest to pause briefly to approve facts and watch the live preview before final export.',
            },
            {
              question: 'Is making Reels in Google Antigravity really $0?',
              answer:
                'Yes for software fees. Antigravity offers a free individual tier with a weekly limit, and HyperFrames, FFmpeg, faster-whisper, and edge-tts are all free to install.',
            },
            {
              question: 'Do I need a dedicated GPU on my MacBook or Windows laptop?',
              answer:
                'No. For 20 to 60 second Reels, both faster-whisper and HyperFrames run comfortably on standard CPUs.',
            },
            {
              question: 'Can I skip Edge TTS and use my own voice?',
              answer:
                'Yes. Drop any .wav or .mp3 recording into voiceovers/ and run the shorter voiceover prompt above. You can also install piper-tts for offline narration.',
            },
            {
              question: 'What if I hit the weekly limit on the free Antigravity plan?',
              answer:
                'Autonomous agent actions pause until the weekly reset. Keeping edits batched into one prompt and checking the browser preview before rendering saves the most quota.',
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
          Whether you are on Windows, a MacBook, or Linux, putting these four free tools behind one reusable <code>.agents/rules/reel-style.md</code> file replaces hours of repetitive captioning and timeline setup. Run the auto-setup prompt once, test a single 30-second video, preview carefully, and refine your style rule as you go.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/blog/hyperframes-review/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm transition-colors"
          >
            <span>Read the HyperFrames guide</span>
          </Link>
          <a
            href="https://github.com/heygen-com/hyperframes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>HyperFrames on GitHub</span>
          </a>
        </div>
      </section>

      <AuthorBox />
    </div>
  );
}
