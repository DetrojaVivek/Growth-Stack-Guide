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

const SOURCE_CLONE_COMMANDS = `git clone --depth 1 --single-branch --branch main https://github.com/nexu-io/opentv.git
cd opentv
npm ci
npm run build`;

const START_STUDIO_COMMANDS = `npm start
# Open http://127.0.0.1:41730 in your browser

# Test that the MCP connection responds cleanly (secrets are hidden)
npm run mcp:check -- --transport both`;

const FIRST_VIDEO_PROMPT = `Use OpenTV MCP tools and the opentv://skills/short-drama guide to plan a 25-second 9:16 vertical product teaser for a ceramic pour-over coffee mug.
Keep one consistent prop and warm morning kitchen lighting across 4 short shots.
First call opentv_doctor to confirm FFmpeg and my active model provider work.
Show me the storyboard and estimated shot list before spending any video-generation credits.`;

export default function OpenTvOpenDesignReviewArticle() {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Install OpenTV Desktop and Connect an AI Coding Agent',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Download the Desktop Installer (No Coding Required)',
        text: 'Open the v0.1.13 release page on GitHub and download the matching installer for macOS Apple Silicon (arm64.dmg), macOS Intel (x64.dmg), or Windows x64 (win-x64-setup.exe).',
      },
      {
        '@type': 'HowToStep',
        name: 'Choose How You Will Pay for AI Media',
        text: 'Either paste your own API key (BYOK) inside Settings > Model Manager, or sign in to an OpenDesign Go Plus/Pro/Max workspace for bundled image and video credits.',
      },
      {
        '@type': 'HowToStep',
        name: 'Create a Project Outside Git Folders',
        text: 'Keep projects inside the default ~/OpenTVProjects folder on your computer so raw clips, scripts, and exports stay organized and easy to back up.',
      },
      {
        '@type': 'HowToStep',
        name: 'Optional: Connect Claude Code, Codex, Cursor, or Antigravity',
        text: 'Install Node.js 22.19+ and FFmpeg, build from source, run npm run setup -- --host claude (or codex, cursor, agy, opencode), and verify with npm run mcp:check.',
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
          <strong>OpenTV</strong> (<code>nexu-io/opentv</code>, Apache-2.0) is a free, local-first desktop AI video studio built by the OpenDesign team. You save money on monthly studio subscriptions and own your project folders on your computer. The catch: <strong>AI video generation itself is not free today.</strong> You still pay for image, video, and voice renders through your own API keys (BYOK) or paid OpenDesign Go plans. Its main page highlights &quot;210+ templates,&quot; while its own Shipped Today table lists <strong>4 built-in templates</strong> right now.
        </p>
      </div>

      {/* Opening: Problem + Content Promise */}
      <section className="space-y-4">
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          If you have ever burned half your monthly AI video credits because Shot 3 had a weird hand or the wrong face, you already know why closed browser tools get expensive fast. Worse, once you cancel that subscription, your prompts, character references, and timeline often stay trapped inside someone else&apos;s cloud app.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          When <strong>OpenTV</strong> launched on December 23, 2026, social feeds immediately called it a &quot;free Higgsfield killer with 210+ viral templates and $0/sec AI video.&quot; Within two days, the GitHub repo climbed past <strong>2,534 stars and 498 forks</strong>.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Before you download a 190 MB installer or plug in a credit card, here is a plain-English beginner guide covering what works today, what is still on the roadmap, how much generating videos costs, what computer hardware you need, and step-by-step install instructions written so non-technical creators can follow along easily.
        </p>
      </section>

      <KeyTakeaways
        points={[
          'The OpenTV desktop app and local FFmpeg export are $0 (Apache-2.0). AI image, video, and voice models still cost money via BYOK API keys or OpenDesign Go credits.',
          'The README headline mentions 210+ workflows, while its Shipped Today table confirms 4 built-in templates right now (with Top 100 templates and one-click $0/sec local GPU video still on the Roadmap).',
          'All project folders stay on your own computer (~/OpenTVProjects by default), and you can re-run a single bad shot without regenerating surrounding scenes.',
          'Native installers (v0.1.13) work on macOS (Apple Silicon and Intel) and Windows x64 with zero coding required. Linux requires building from source.',
          'Version 0.1.13 added Manual shots (write your own storyboard without calling a text model), ImagineArt BYOK keys, and custom local ComfyUI image workflows.',
        ]}
      />

      {/* Hero Visual */}
      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#FAF8F2] shadow-xs">
        <picture>
          <source srcSet="/images/guides/opentv-opendesign-review-free-vs-paid.webp" type="image/webp" />
          <img
            src="/images/guides/opentv-opendesign-review-free-vs-paid.jpg"
            alt="Illustration of a four-shot connected AI video canvas where only Shot 3 refreshes before exporting the timeline from a local folder to an MP4 video"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          OpenTV separates the studio from the AI models: fix a single bad shot on your canvas, then export the finished MP4 from your own local folder using FFmpeg.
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
          <li><a href="#plain-english" className="hover:underline">What OpenTV does (no jargon)</a></li>
          <li><a href="#shipped-vs-roadmap" className="hover:underline">Shipped today vs. roadmap</a></li>
          <li><a href="#real-costs" className="hover:underline">Free vs. paid pricing (USD)</a></li>
          <li><a href="#hardware" className="hover:underline">Computer &amp; GPU requirements</a></li>
          <li><a href="#beginner-install" className="hover:underline">Step-by-step install (non-tech friendly)</a></li>
          <li><a href="#agent-setup" className="hover:underline">Optional: connect Claude Code or Codex</a></li>
          <li><a href="#real-examples" className="hover:underline">Real-life creator examples</a></li>
          <li><a href="#vs-cloud" className="hover:underline">OpenTV vs. Higgsfield &amp; Runway</a></li>
          <li><a href="#pros-cons" className="hover:underline">Pros, cons, and license check</a></li>
          <li><a href="#common-mistakes" className="hover:underline">Common mistakes to avoid</a></li>
          <li><a href="#who-for" className="hover:underline">Who should use or skip it</a></li>
          <li><a href="#faq" className="hover:underline">FAQ</a></li>
        </ol>
      </nav>

      {/* Repo Snapshot + Verdict Card */}
      <section className="space-y-4">
        <GitHubRepoCard
          repoName="OpenTV by OpenDesign"
          ownerRepo="nexu-io/opentv"
          githubUrl="https://github.com/nexu-io/opentv"
          summary="Apache-2.0 local-first AI video studio with a shot-by-shot node canvas, local FFmpeg timeline export, BYOK routing, and 50 MCP tools for local coding agents."
          license="Apache-2.0"
          stack="Electron Desktop / Node.js 22.19+ / FFmpeg / MCP / BYOK"
          setupDifficulty="Intermediate"
          runMode="Local & Cloud"
          lastVerified="December 25, 2026"
          quickstartCommand="https://github.com/nexu-io/opentv/releases"
          securityNote="Software code is Apache-2.0, while the NOTICE file lists third-party and upstream attributions. Verify bundled template media rights before running paid client ads."
        />

        <ToolVerdictBox
          name="OpenTV (v0.1.13)"
          verdict="Promising open-source video studio if you want local folder ownership, shot-by-shot re-runs, and agent control via Claude Code or Codex. Skip it for now if you expected free unlimited video generation with zero setup."
          pricingStatus="Freemium"
          pricingDetail="App and local FFmpeg exports are $0 (Apache-2.0). AI image, video, and voice renders require BYOK API keys or paid OpenDesign Go plans."
          launchOrUpdateDate="Launched Dec 23, 2026 (v0.1.13 Dec 24)"
          verifiedDate="December 25, 2026"
          handsOnStatus="Reviewed Docs & Demo"
          bestFor="US & global AI video creators, UGC ad teams, comic/short-drama makers, and Claude Code/Codex users."
          strengths={[
            'Re-run a single flawed shot without paying to regenerate the whole video',
            'Plain local project folders (~/OpenTVProjects) plus .opentv.zip backups',
            '50 headless MCP tools connect directly to Claude Code, Codex, Cursor, and Antigravity',
            'Manual shots in v0.1.13 let you write storyboards without spending text-model credits',
          ]}
          limitations={[
            'Early v0.1.x software launched Dec 23; expect rough edges and fast changes',
            '4 built-in templates shipped today (vs. 210+ workflows headline)',
            'One-click local $0/sec MiniMax H3 video generation is still on the roadmap',
            'Paid API or subscription bills apply for generating new AI clips',
          ]}
          freeAlternative={{
            name: 'HyperFrames + Google Antigravity free stack',
            note: '100% $0 software option if you make motion-graphics Reels instead of cinematic AI video',
          }}
          officialUrl="https://open-design.ai/"
          availabilityNote="Desktop installers for macOS and Windows x64; Linux builds from source. Global BYOK availability depends on each API provider."
        />
      </section>

      {/* 1. Plain English Explainer */}
      <section id="plain-english" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. What OpenTV does (explained in simple words)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Think of OpenTV as a video desk on your computer that plugs into any AI engine you choose. Most paid AI video websites lock the desk and the engine together: you pay a monthly fee for both, and if you stop paying, your workspace goes away.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Here are the four quick terms you will see around OpenTV, translated into everyday English:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Node canvas:</strong> Instead of one long chat prompt, your video sits on a board as linked boxes (Script, Character Sheet, Shot 1, Shot 2, Voiceover, Final Video). If Shot 3 looks wrong, you click &quot;re-run&quot; only on Shot 3 while Shots 1, 2, and 4 stay safe.</li>
          <li><strong>BYOK (Bring Your Own Key):</strong> You sign up directly with an AI model provider (like MiniMax or ImagineArt), paste your private API key into OpenTV, and pay that provider only for what you render.</li>
          <li><strong>FFmpeg:</strong> A free background tool that stitches your video clips, voiceover, and subtitles into one finished <code>final.mp4</code> file inside your folder at $0 cost.</li>
          <li><strong>MCP (Model Context Protocol):</strong> A bridge that lets coding assistants like Claude Code, Codex, or Cursor control your OpenTV board using plain-English commands.</li>
        </ul>
      </section>

      {/* 2. Shipped Today vs Roadmap */}
      <section id="shipped-vs-roadmap" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. Shipped today vs. still on the roadmap
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Because OpenTV is only days old, its README mixes features working right now with big goals planned for future updates. Checking OpenTV&apos;s own comparison table saves a lot of disappointment:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[640px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Area</th>
                <th className="p-3.5 font-bold">Working today</th>
                <th className="p-3.5 font-bold">Still on the roadmap</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Templates</td>
                <td className="p-3.5"><strong>4 built-in templates</strong>, Save Any Canvas, and <code>.opentv.zip</code> sharing</td>
                <td className="p-3.5">Top 100 short-drama, comic, and ad templates</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Local $0/s GPU video</td>
                <td className="p-3.5">BYOK + OpenDesign Go desktop app; separate local ComfyUI image workflows</td>
                <td className="p-3.5">One-click local MiniMax H3 / ComfyUI video generation</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Agent sync</td>
                <td className="p-3.5">OpenDesign Go login, <code>npm run setup</code>, and 50 MCP tools</td>
                <td className="p-3.5">Desktop <code>cc-switch</code> sync and extra host apps</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">3D blockout &amp; VLM</td>
                <td className="p-3.5">Dedicated text, script, and director LLM nodes</td>
                <td className="p-3.5">Frame reading, auto-subtitles, Blender/Sculta 3D previz</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Plugins</td>
                <td className="p-3.5">Built-in Skills and MCP Resources</td>
                <td className="p-3.5">Notion/Feishu/web-novel plugins and Skill Marketplace</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          Release <code>v0.1.13</code> (published December 24, 2026) also added <strong>Manual shots</strong> so you can type every camera angle and line yourself without paying for a text model, <strong>ImagineArt</strong> BYOK support (requires public HTTPS image/video links for inputs), and custom local <strong>ComfyUI</strong> image workflows. You may notice the root <code>package.json</code> still says <code>0.1.3</code> while the installer release tag is <code>v0.1.13</code>; that is common when desktop apps release fixes quickly.
        </p>
      </section>

      {/* 3. Real Costs */}
      <section id="real-costs" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. Free vs. paid: what you spend in USD
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Split your costs into three clear buckets so there are no surprise card charges:
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>OpenTV desktop app and FFmpeg exports:</strong> <code>$0</code>.</li>
          <li><strong>Your AI coding agent (optional):</strong> Claude Code, Codex, or Cursor bills separately if you connect one.</li>
          <li><strong>Generating AI images, video clips, and voiceovers:</strong> Required whenever you render new media. Choose direct BYOK API keys or an OpenDesign Go plan below.</li>
        </ol>

        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[620px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">OpenDesign Go plan</th>
                <th className="p-3.5 font-bold">Monthly billing</th>
                <th className="p-3.5 font-bold">Yearly billing option</th>
                <th className="p-3.5 font-bold">What unlocks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Free (BYOK)</td>
                <td className="p-3.5 font-semibold text-[#065F46]">$0</td>
                <td className="p-3.5 font-semibold text-[#065F46]">$0</td>
                <td className="p-3.5">Desktop app + bring your own API keys (no bundled credits)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Go</td>
                <td className="p-3.5">$10 / mo</td>
                <td className="p-3.5">$7 / mo ($84 yr 1, renews $120/yr)</td>
                <td className="p-3.5">Text and coding model credits only (no flagship image/video bundle)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Go Plus</td>
                <td className="p-3.5">$20 / mo</td>
                <td className="p-3.5">Discounted annual option at checkout</td>
                <td className="p-3.5">Adds image and video models plus larger credit pool</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Go Pro</td>
                <td className="p-3.5">$100 / mo</td>
                <td className="p-3.5">Discounted annual option at checkout</td>
                <td className="p-3.5">Larger credit pool and higher concurrency for regular creators</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Go Max</td>
                <td className="p-3.5">$200 / mo</td>
                <td className="p-3.5">Discounted annual option at checkout</td>
                <td className="p-3.5">Maximum credit pool and 50 concurrent tasks for small teams</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Going the BYOK route instead? OpenTV&apos;s README lists sample per-second and per-image provider rates such as <code>MiniMax H3 Dev</code> (<code>$0.015/s</code>), <code>MiniMax H3 Max Turbo</code> (<code>$0.024/s</code>), <code>HappyWan</code> (<code>$0.045/s</code>), <code>MAGI-2</code> (<code>$0.080/s</code>), <code>Kling v3.0 Pro</code> (<code>$0.095/s</code>), <code>GPT Image 2.5 Flare</code> (<code>$0.003/img</code>), and <code>Nano Banana 3</code> (<code>$0.017/img</code>). First-month or seasonal promos fluctuate on{' '}
          <a
            href="https://open-design.ai/pricing/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            open-design.ai/pricing
          </a>
          , so check the live checkout screen before subscribing.
        </p>

        <Callout type="warning" title="Take viral revenue and 10x cheaper numbers with salt">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Vendor rates reflect clean one-shot drafts. Real videos take retakes, lip-sync passes, and upscaling, so final bills run higher than raw per-second prices. Likewise, claims about &quot;$100K short dramas&quot; or &quot;1M+ views&quot; are promotional examples, not typical creator results.
          </p>
        </Callout>
      </section>

      {/* 4. Hardware Reality */}
      <section id="hardware" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. Do you need an expensive computer or GPU?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          It depends on whether you generate videos in the cloud (BYOK / OpenDesign Go) or locally on your own graphics card:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Everyday laptop (no big GPU):</strong> Works smoothly for the OpenTV canvas, Manual shots, BYOK cloud renders, and local FFmpeg MP4 export.</li>
          <li><strong>Windows PC for local ComfyUI / future MiniMax H3:</strong> Expect at least <strong>12 to 16 GB VRAM</strong> (NVIDIA RTX 3060/4060 class with offloading) as a tight floor, and <strong>16 to 24 GB+ VRAM plus 64 GB RAM</strong> for comfortable speeds.</li>
          <li><strong>Mac (Apple Silicon M-series):</strong> 16 GB unified memory handles light quantized tests; <strong>32 to 128 GB unified memory</strong> fits heavier local work far better. Intel Macs are not suited for local AI video generation.</li>
        </ul>
      </section>

      {/* 5. Beginner Install Guide */}
      <section id="beginner-install" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. Step-by-step beginner install (zero coding needed)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          If you have never used a terminal or GitHub before, stick with the desktop app installer. It works just like installing Zoom or Slack.
        </p>

        <WorkflowStepBlock
          title="Install OpenTV v0.1.13 in four easy steps"
          subtitle="Pick the file matching your laptop or desktop computer."
          prerequisites={[
            'Windows 10/11 (64-bit) or macOS (Apple Silicon M1/M2/M3/M4 or Intel)',
            'About 1 GB free disk space for the app and test videos',
            'One API key (BYOK) or an OpenDesign Go Plus account to generate clips',
          ]}
          steps={[
            {
              title: 'Open the official GitHub Releases page',
              description:
                'Go to github.com/nexu-io/opentv/releases and find v0.1.13 (do not download installers from random blog mirrors).',
            },
            {
              title: 'Download the file for your computer',
              description:
                'Mac with M1/M2/M3/M4 chip: OpenTV-0.1.13-mac-arm64.dmg (~198 MB). Older Intel Mac: OpenTV-0.1.13-mac-x64.dmg (~206 MB). Windows PC: OpenTV-0.1.13-win-x64-setup.exe (~188 MB).',
            },
            {
              title: 'Open the installer and create your first project folder',
              description:
                'Run the installer and leave the project folder at its default (~/OpenTVProjects). That keeps every raw shot, voiceover, and finished MP4 in one tidy place on your hard drive.',
            },
            {
              title: 'Connect one provider key (or sign in) and test Manual shots first',
              description:
                'Open Settings > Model Manager to add your API key (or sign in to OpenDesign Go). Before spending money on video renders, add a Manual shot storyboard in v0.1.13 to learn the layout risk-free.',
              humanCheck:
                'Start with one 5-second test shot so you see the exact credit cost before rendering a full sequence.',
            },
          ]}
        />
      </section>

      {/* 6. Optional Agent / MCP Setup */}
      <section id="agent-setup" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. Optional: connect Claude Code, Codex, Cursor, or Antigravity
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          You can skip this section completely if you only want the visual desktop app. Power users and Linux users who want an AI coding assistant to control the OpenTV canvas automatically need <strong>Node.js 22.19+</strong>, <strong>Git</strong>, and <strong>FFmpeg / FFprobe</strong> installed first.
        </p>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Step 1: Clone, Install, and Build From Source
            </span>
            <CopyCommandButton text={SOURCE_CLONE_COMMANDS} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{SOURCE_CLONE_COMMANDS}</code>
          </pre>
        </div>

        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Next, run the setup command for your coding tool. It creates <code>~/.opentv/run-mcp.mjs</code>, registers the 50 MCP tools with a 20-minute (1,200s) render timeout so long clips do not cut off at 60 seconds, and checks the connection. Add <code>--dry-run</code> first if you want to preview config edits before writing them:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Coding agent</th>
                <th className="p-3.5 font-bold">Command</th>
                <th className="p-3.5 font-bold">Config file updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">Claude Code</td><td className="p-3 font-mono text-xs">npm run setup -- --host claude</td><td className="p-3 font-mono text-xs">~/.claude.json</td></tr>
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">Codex CLI</td><td className="p-3 font-mono text-xs">npm run setup -- --host codex</td><td className="p-3 font-mono text-xs">~/.codex/config.toml</td></tr>
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">Antigravity (agy)</td><td className="p-3 font-mono text-xs">npm run setup -- --host agy</td><td className="p-3 font-mono text-xs">~/.gemini/config/mcp_config.json</td></tr>
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">Cursor</td><td className="p-3 font-mono text-xs">npm run setup -- --host cursor</td><td className="p-3 font-mono text-xs">~/.cursor/mcp.json</td></tr>
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">OpenCode</td><td className="p-3 font-mono text-xs">npm run setup -- --host opencode</td><td className="p-3 font-mono text-xs">~/.config/opencode/opencode.json</td></tr>
              <tr><td className="p-3 font-semibold text-[var(--text-dark)]">WorkBuddy / Others</td><td className="p-3 font-mono text-xs">npm run setup -- --host workbuddy</td><td className="p-3 text-xs">Prints ready-to-paste JSON config</td></tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Step 2: Start Studio &amp; Verify MCP Connection
            </span>
            <CopyCommandButton text={START_STUDIO_COMMANDS} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{START_STUDIO_COMMANDS}</code>
          </pre>
        </div>

        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Once connected, open a fresh chat in your coding agent and paste this starter prompt so it plans safely before spending credits:
        </p>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Copy-Paste First Prompt (Plans Before Spending Credits)
            </span>
            <CopyCommandButton text={FIRST_VIDEO_PROMPT} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{FIRST_VIDEO_PROMPT}</code>
          </pre>
        </div>
      </section>

      {/* 7. Real-Life Examples */}
      <section id="real-examples" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          7. Three real-life creator examples
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <strong className="text-[var(--purple-main)] block">UGC product ad (US Shopify brand)</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Lock one product image on the canvas, generate 3 different opening hooks (Shots 1a, 1b, 1c) while keeping the body and offer shots identical, and export three MP4 ad variants locally via FFmpeg.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <strong className="text-[#059669] block">Short drama or motion comic</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Pin character and outfit reference sheets on the board so episodes share the same cast. Write dialogue using Manual shots first, then re-run only awkward expressions or camera pans.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1.5">
            <strong className="text-[#2563EB] block">Faceless tutorial channel</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Draft a 4-shot visual intro inside OpenTV for B-roll, then pair it with our{' '}
              <Link href="/blog/free-ai-reels-google-antigravity-setup/" className="text-[var(--purple-main)] font-semibold hover:underline">
                free Google Antigravity + HyperFrames setup
              </Link>{' '}
              for crisp captions and motion graphics at $0 software cost.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Comparison vs Cloud Studios */}
      <section id="vs-cloud" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          8. OpenTV vs. closed cloud AI video apps (Higgsfield, Runway)
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[620px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Factor</th>
                <th className="p-3.5 font-bold">Closed cloud studios</th>
                <th className="p-3.5 font-bold">OpenTV (nexu-io/opentv)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Setup speed</td><td className="p-3.5">Instant in any web browser</td><td className="p-3.5">Desktop installer + API key (+ optional MCP)</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Project ownership</td><td className="p-3.5">Stored on vendor cloud</td><td className="p-3.5">Plain local folders on your computer</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">App subscription</td><td className="p-3.5">Monthly fee / expiring credits</td><td className="p-3.5">$0 Apache-2.0 desktop software</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Model billing</td><td className="p-3.5">Bundled platform credit rates</td><td className="p-3.5">Direct BYOK pay-per-use or OpenDesign Go</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Coding-agent control</td><td className="p-3.5">Mostly manual web clicks</td><td className="p-3.5">50 MCP tools for local coding agents</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Polish &amp; stability</td><td className="p-3.5">Mature and beginner friendly</td><td className="p-3.5">New v0.1.x release; expect occasional bugs</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 9. Pros, Cons & License */}
      <section id="pros-cons" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          9. Pros, cons, and commercial license check
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-5 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2">
            <strong className="text-[#065F46] block">Pros</strong>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-800">
              <li>Free Apache-2.0 software and $0 local FFmpeg mastering.</li>
              <li>Re-running one shot saves credits compared with regenerating entire scenes.</li>
              <li>Local folders and <code>.opentv.zip</code> archives protect you from vendor lock-in.</li>
              <li>Strong MCP support for developers already using Claude Code, Codex, or Cursor.</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] space-y-2">
            <strong className="text-[#991B1B] block">Cons</strong>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-800">
              <li>Confusing gap between marketing headlines (210+ workflows, $0/s) and shipped features (4 templates, paid APIs).</li>
              <li>Brand-new <code>v0.1.x</code> release; expect fast updates and occasional rough UI edges.</li>
              <li>Harder setup than browser-only tools if you want local ComfyUI or MCP automation.</li>
              <li>Model charges still add up fast when iterating on high-resolution video shots.</li>
            </ul>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          <strong>License check:</strong> OpenTV&apos;s software code is under the{' '}
          <a
            href="https://github.com/nexu-io/opentv/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            Apache License 2.0
          </a>
          , allowing personal and commercial use. Its{' '}
          <a
            href="https://github.com/nexu-io/opentv/blob/main/NOTICE"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            NOTICE file
          </a>{' '}
          credits upstream OpenDesign/OpenGame assets and third-party notices, so review individual template media rights before running paid client ads or reselling starter assets.
        </p>
      </section>

      {/* 10. Common Mistakes */}
      <section id="common-mistakes" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          10. Five common mistakes beginners make
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Buying the cheapest Go plan for video:</strong> The $10/mo ($7/mo yearly) Go tier covers text and coding credits only. You need Go Plus or BYOK API keys for images and video.</li>
          <li><strong>Expecting instant $0/sec offline video on a regular laptop:</strong> One-click local MiniMax H3 is still on the roadmap, and local AI video needs heavy VRAM or Apple Silicon unified memory.</li>
          <li><strong>Saving projects inside the Git checkout:</strong> Keep projects in <code>~/OpenTVProjects</code> so updating OpenTV never deletes your video drafts.</li>
          <li><strong>Running a full 10-shot render on your first try:</strong> Test one short clip first and check the provider&apos;s balance page (especially with ImagineArt) so retries do not surprise you.</li>
          <li><strong>Skipping the backup zip:</strong> Export a quick <code>.opentv.zip</code> copy before testing major canvas changes or updating between early <code>v0.1.x</code> builds.</li>
        </ul>
      </section>

      {/* 11. Who For */}
      <section id="who-for" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          11. Who should try OpenTV (and who should wait)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Try OpenTV if you already use Claude Code, Codex, or Cursor, build multi-shot ads or short stories, and want direct API control plus local file ownership. If you prefer an open-source multi-pipeline CLI system with Python and Remotion/HyperFrames, compare it against our{' '}
          <Link href="/blog/openmontage-review/" className="text-[var(--purple-main)] font-semibold hover:underline">
            OpenMontage review
          </Link>
          .
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Wait for future releases if you want zero setup, instant free AI video with no API keys, or a library of 100+ polished templates ready straight out of the box.
        </p>
      </section>

      {/* Internal Links Hub */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[var(--border-color)] space-y-3">
        <h2 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">
          Related AI video &amp; workflow guides
        </h2>
        <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
          <Link href="/blog/openmontage-review/" className="text-[var(--purple-main)] hover:underline">
            OpenMontage review
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/hyperframes-review/" className="text-[var(--purple-main)] hover:underline">
            HyperFrames HTML-to-video review
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/free-ai-reels-google-antigravity-setup/" className="text-[var(--purple-main)] hover:underline">
            Free AI Reels in Google Antigravity
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/motionsites-claude-skill-review-setup/" className="text-[var(--purple-main)] hover:underline">
            MotionSites Claude Skill review
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/topics/ai-automation-future/" className="text-[var(--purple-main)] hover:underline">
            AI Automation &amp; Future Tech hub
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/topics/open-source-github/" className="text-[var(--purple-main)] hover:underline">
            Open-Source AI &amp; GitHub hub
          </Link>
        </div>
      </section>

      {/* 12. FAQ */}
      <section id="faq" className="space-y-4">
        <FAQ
          title="Frequently asked questions about OpenTV"
          includeSchema={false}
          items={[
            {
              question: 'Is OpenTV really free to use?',
              answer:
                'The OpenTV desktop app, infinite canvas, and local FFmpeg exporter are free under Apache-2.0. Generating new AI images, video clips, and voiceovers costs money via your own API keys (BYOK) or paid OpenDesign Go plans.',
            },
            {
              question: 'Why does OpenTV say 210+ templates when the table says 4?',
              answer:
                'The README headline markets 210+ workflows, while its own Shipped Today vs. Roadmap table lists 4 built-in templates plus Save Any Canvas and .opentv.zip as shipped today, with Top 100 templates still on the roadmap.',
            },
            {
              question: 'Can I run OpenTV completely offline for $0/sec?',
              answer:
                'Not out of the box yet. One-click local MiniMax H3 video generation is listed on the roadmap. You can connect custom local ComfyUI image workflows today if your PC has 12 to 24 GB+ VRAM (or 32 GB+ unified memory on Apple Silicon).',
            },
            {
              question: 'Which operating systems does OpenTV support?',
              answer:
                'Release v0.1.13 provides ready-to-install desktop apps for macOS (Apple Silicon and Intel) and Windows x64. Linux users need to clone the repository and build from source using Node.js 22.19+ and FFmpeg.',
            },
            {
              question: 'Do I need to know coding to try OpenTV?',
              answer:
                'No for the desktop app and Manual shots. You only need terminal commands if you run on Linux or want to connect local coding agents like Claude Code, Codex, or Cursor over MCP.',
            },
            {
              question: 'Is OpenTV better than Higgsfield or Runway?',
              answer:
                'Cloud platforms are faster and simpler for non-technical beginners. OpenTV appeals more to creators and teams who want local file ownership, shot-by-shot edits, agent automation via 50 MCP tools, and direct BYOK API pricing.',
            },
          ]}
        />
      </section>

      {/* Strong Conclusion & CTA */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-navy)] text-white space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
          Bottom line
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Ignore the &quot;$0/sec Higgsfield killer&quot; headlines and judge OpenTV for what ships today: a clean, Apache-2.0 desktop canvas that keeps your folders local, lets you re-run one shot at a time, and plugs smoothly into coding agents. Download v0.1.13, test a single Manual shot storyboard before connecting a paid API key, and keep a backup zip as the project matures.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://github.com/nexu-io/opentv/releases"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm transition-colors"
          >
            <span>Download OpenTV v0.1.13</span>
          </a>
          <a
            href="https://github.com/nexu-io/opentv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>View Repo on GitHub</span>
          </a>
          <a
            href="https://open-design.ai/pricing/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>OpenDesign Go Pricing</span>
          </a>
        </div>
      </section>

      <AuthorBox />
    </div>
  );
}
