import React from 'react';
import Link from 'next/link';
import KeyTakeaways from '@/components/KeyTakeaways';
import Callout from '@/components/Callout';
import FAQ from '@/components/FAQ';
import AuthorBox from '@/components/AuthorBox';
import {
  ToolVerdictBox,
  CopyCommandButton,
} from '@/components/editorial';

const THREE_SHOT_TEMPLATE = `[Style & Format]
Art style: [e.g., modern Japanese 2D cel-shaded anime film, crisp line art, rich twilight/neon lighting, no watermarks, no on-screen subtitles or text]
Aspect ratio: [9:16 vertical for Reels/Shorts/TikTok OR 16:9 widescreen for YouTube]
Total duration: [e.g., 18-30 seconds to start, or up to 45 seconds]
Lighting & palette: [2-3 dominant colors + mood]

[Character Lock - Repeat Exact Traits]
Name: [Original character name - zero famous anime characters]
Age / build: [e.g., young adult, lean athletic build]
Hair & face: [exact color, cut, eye color, expression style]
Outfit: [top, jacket, gloves, pants, footwear - include exact colors]
Signature prop: [1 recognizable object that anchors continuity]
Voice tone: [e.g., calm, dry, natural American English voice]

[Location & Continuity]
Primary setting: [exact environment, weather, time of day, key background landmarks]
Consistent rule: Keep [hair/outfit/prop/weather] identical across all three shots. Maintain consistent screen direction and eyeline.

[Shot 1 - 0s to X Seconds: Calm Setup]
Framing & camera: [e.g., wide establishing shot, slow push-in or gentle pan right]
Action: [character sits/stands calmly doing 1 natural everyday action]
Lighting & detail: [key light source, steam/rain/wind texture]
Audio & SFX: [ambient background sound, subtle music mood, no dialogue yet OR 1 short quiet line]

[Shot 2 - X to Y Seconds: The Clash]
Transition & camera: [e.g., cut cleanly to low-angle dynamic tracking shot orbiting left]
Action: [clear opponent/obstacle enters; 1 readable cause-and-effect clash with sharp impact]
Physics & motion: [sparks, rain droplets, scarf/coat trail, weight on landing]
Audio & SFX: [energy/metal impact sound, footsteps, music swells dynamically]

[Shot 3 - Y to End: Surprise Twist + One Spoken Line]
Framing & camera: [e.g., medium close-up, slow pull-back or subtle push-in]
Twist action: [unexpected calm reversal - catching an object, revealing a secret item, dodging calmly]
Character expression: [exact micro-expression shift, e.g., confident subtle half-smirk]
Spoken dialogue (exact words, lip-synced): "[3 to 6 short words]"
Audio & SFX: [music drops briefly right before the line, clean ambient finish]

[Negative Guardrails]
No copyrighted characters, logos, real brand signs, sudden outfit changes, duplicate limbs, blurry flat backgrounds, random subtitles, or watermarks.`;

const KAI_WORKED_EXAMPLE = `[Style & Format]
Art style: Modern Japanese 2D cel-shaded anime film, crisp line work, atmospheric rain and skyline lighting, smooth high-frame animation feel, zero on-screen text, zero logos, zero watermarks.
Aspect ratio: 9:16 vertical (or 16:9 widescreen if editing inside a horizontal card).
Total duration: 24 seconds.
Lighting & palette: Cool slate blue and electric cobalt accents (#0055FF) contrasted with warm amber lantern glow.

[Character Lock - Repeat Exact Traits]
Name: Kai (100% original character).
Age / build: Young adult courier, lean agile build.
Hair & face: Messy jet-black hair, warm brown eyes, calm sharp features.
Outfit: Round white-rimmed tech goggles pushed up on forehead, matte charcoal hooded jacket with thin white seams, dark shirt underneath, fingerless dark gloves, dark cargo pants, flowing electric cobalt-blue scarf.
Signature prop: Sleek cylindrical silver data baton that glows cobalt blue along its side strip.
Voice tone: Calm, confident American English male voice in his early 20s.

[Location & Continuity]
Primary setting: Rainy twilight rooftop overlooking a misty futuristic city skyline with distant bridge towers (no readable signs or logos).
Consistent rule: Keep Kai's messy black hair, white-rimmed forehead goggles, charcoal jacket with white seams, fingerless gloves, and flowing cobalt scarf identical across all three shots.

[Shot 1 - 0s to 7s: Calm Setup]
Framing & camera: Wide establishing shot, slow smooth pan right past hanging warm paper lanterns.
Action: Kai sits calmly at a wooden rooftop tea stall counter holding a steaming ceramic cup with both gloved hands. His silver data baton rests flat on the counter beside him. His cobalt scarf lifts softly in the breeze.
Lighting & detail: Soft dusk fog over distant skyscrapers, warm steam curling from the teacup, light rain mist along the metal railing.
Audio & SFX: Gentle distant city hum, soft kettle hiss, light evening rain, understated ambient synth chord.

[Shot 2 - 7s to 17s: The Clash]
Transition & camera: Hard energetic cut to a narrow rain-slick neon alley below. Low-angle tracking camera moving dynamically alongside Kai as he leaps mid-air.
Action: A sleek faceless matte-silver security drone drops in and fires a crackling blue-white arc. Kai swings his glowing cobalt data baton forward, intercepting the arc mid-clash with bright sparks scattering outward. Raindrops deflect off the impact shockwave.
Physics & motion: Scarf whips dramatically backward, jacket flares from momentum, wet puddle reflections ripple under the clash.
Audio & SFX: Sharp electric crack, booming energy deflection, heavy rain patter, driving percussive beat swells right on impact.

[Shot 3 - 17s to 24s: Surprise Twist + One Spoken Line]
Transition & camera: Smooth cut back to the same rooftop railing from Shot 1, now with warm sunrise light breaking behind the skyline. Medium close-up, slow gentle push-in.
Twist action: Kai stands relaxed against the wet railing, casually spinning a detached matte-silver drone disk on the tip of his gloved index finger. His cobalt scarf trails steadily to the right in the morning wind. He gives a subtle confident half-smirk.
Spoken dialogue (exact words, lip-synced): "Missed me."
Audio & SFX: Driving beat cuts out right before the dialogue line, soft metallic disk spin, morning wind, clean crisp vocal delivery.

[Negative Guardrails]
No copyrighted anime characters, no headbands or armor swaps, no real brand logos, no floating subtitle captions, no outfit color shifts, no distorted hands or extra fingers, no watermarks.`;

const QA_CHECKLIST = [
  'Character lock held: Same hair, eyes, outfit colors, and prop across Shots 1, 2, and 3.',
  'No copyright overlap: Zero accidental resemblance to famous anime characters, outfits, or logos.',
  'Shot 1 opens cleanly: Calm setup reads immediately with no warped hands or awkward background faces.',
  'Shot 2 motion reads clearly: Action clash has readable screen direction and natural weight.',
  'Camera moves behaved: Slow pan stayed steady; tracking shot did not violently warp the background.',
  'Shot 3 twist landed: Closing visual reversal happens clearly without rushing past the final frame.',
  'Dialogue lip-sync works: Exact spoken words are intelligible, natural, and timed to the mouth.',
  'Music and SFX balanced: Sound effects hit on impact and background music does not drown out speech.',
  'Zero unwanted artifacts: No burned-in gibberish subtitles, random text banners, or extra limbs.',
  'Credit check done: Live 1080p credit cost fits your remaining monthly balance.',
];

export default function Kling45PreviewCapCutAnimeGuide() {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Build a 45-Second AI Anime Scene in CapCut With Kling 4.5 Preview',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Check Account Availability and Regional Credits',
        text: 'Open the CapCut Kling 4.5 Preview page in your browser or CapCut Web workspace and confirm Kling 4.5 Preview appears with its live US or regional credit cost.',
      },
      {
        '@type': 'HowToStep',
        name: 'Lock One Original Character (Optional Reference Frame)',
        text: 'Complete your Character Lock block before touching the prompt box, or upload one clean reference image under 30 MB (2:5 to 5:2 ratio) as your First Frame or First and Last Frames.',
      },
      {
        '@type': 'HowToStep',
        name: 'Start With 18 to 25 Seconds While Testing',
        text: 'Kling 4.5 Preview runs up to 45 seconds. Start around 18 to 25 seconds to test a complete 3-shot story arc without burning maximum credits on an untested prompt.',
      },
      {
        '@type': 'HowToStep',
        name: 'Paste the Full 3-Shot Prompt Template',
        text: 'Pick 9:16 for Instagram Reels, YouTube Shorts, and TikTok, or 16:9 for YouTube landscape. Wrap short spoken dialogue in quotes so lip-sync stays clear.',
      },
      {
        '@type': 'HowToStep',
        name: 'Run 480p Draft Mode First',
        text: 'Skip starting at 1080p. Generate a 480p preview to check framing, face and outfit continuity, clash motion, audio timing, and whether Shot 3 lands cleanly.',
      },
      {
        '@type': 'HowToStep',
        name: 'Fix One Variable Per Retry',
        text: 'Edit only the specific shot or phrase that broke instead of rewriting your whole prompt at once.',
      },
      {
        '@type': 'HowToStep',
        name: 'Render 1080p, Polish in CapCut, and Apply AI Labels',
        text: 'After the 480p draft passes the 10-point QA checklist, render at 1080p, trim or color-grade inside CapCut, and turn on Instagram or YouTube AI disclosure labels where required.',
      },
    ],
  };

  return (
    <div id="top" className="space-y-8 text-left leading-relaxed text-[var(--text-dark)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* Quick Answer (GEO & Google AI Overviews) */}
      <div className="p-5 rounded-2xl bg-[#F8F9FD] border-2 border-[var(--purple-main)]/30 text-xs sm:text-sm">
        <strong className="text-[var(--purple-main)] uppercase tracking-wider block font-extrabold text-[11px] mb-1">
          Quick Answer
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          <strong>Kling 4.5 Preview</strong>, launched on December 14, 2026 and integrated into <strong>CapCut</strong>, lets you generate <strong>3 to 45 seconds of AI video in a single pass</strong> using prompts up to <strong>16,000 tokens</strong>, native lip-synced dialogue, music, and sound effects. Draft at <strong>480p</strong> first to check character lock and pacing before paying credits for <strong>1080p</strong>. CapCut lists it under paid plans (<strong>Pro at $19.99/mo</strong> and <strong>Ultra at $79/mo</strong> in USD), with no unlimited free tier.
        </p>
      </div>

      {/* Opening */}
      <section className="space-y-4">
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Most AI video tools look great for five seconds. Cut to clip two, and the jacket turns purple, the hairline shifts, and the background feels like a different city. Stitching five short clips hides those seams for a montage, though it falls apart the moment you try to tell a real story.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          With <strong>Kling 4.5 Preview</strong> inside CapCut, one prompt can hold the setup, action, camera movement, sound design, and closing line for up to 45 seconds. You also pay real CapCut credits per run, so blindly generating 1080p clips gets expensive fast.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Below you get the copy-paste 3-Shot Prompt Template, a full worked example using an original character named Kai (no copyrighted anime IP), a 7-step CapCut walkthrough, USD credit pricing, a 10-point 480p Draft QA Checklist, and US copyright and disclosure rules for Instagram Reels, YouTube Shorts, and TikTok. <em>(Visiting from the <code>@vd_systems</code> Reel after commenting ANIME? Everything promised is right here.)</em>
        </p>
      </section>

      <KeyTakeaways
        points={[
          'Kling 4.5 Preview handles 3 to 45 seconds in 1-second steps, up to 16,000 prompt tokens, and native dialogue, music, and SFX.',
          'One longer pass holds face, outfit, lighting, and audio together far better than stitching disconnected 5-second clips.',
          'Follow the 3-shot arc: calm setup (Shot 1), dynamic clash (Shot 2), surprise twist with one spoken line (Shot 3).',
          'Always test at 480p Draft Mode first and pass the 10-point checklist before paying for 1080p.',
          'U.S. Copyright Office rules mean text prompts alone do not copyright raw AI clips, and copying famous anime characters risks takedowns.',
        ]}
      />

      {/* Hero Visual */}
      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#FAF8F2] shadow-xs">
        <picture>
          <source srcSet="/images/guides/kling-4-5-preview-capcut-ai-anime-guide.webp" type="image/webp" />
          <img
            src="/images/guides/kling-4-5-preview-capcut-ai-anime-guide.jpg"
            alt="Three-shot anime storyboard timeline showing a calm twilight rooftop, an electric cobalt clash, and a sunrise twist ending with a continuous audio waveform and 480p-to-1080p QA checkmark"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          One structured 3-shot prompt keeps character traits, lighting, and audio aligned from calm setup through the ending beat.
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
          <li><a href="#why-5s-breaks" className="hover:underline">Why 5-second clips break continuity</a></li>
          <li><a href="#specs" className="hover:underline">Kling 4.5 Preview specs</a></li>
          <li><a href="#comparison" className="hover:underline">5s stitching vs. one 45s pass</a></li>
          <li><a href="#template" className="hover:underline">Copy-paste 3-Shot Prompt Template</a></li>
          <li><a href="#example" className="hover:underline">Worked example: &quot;Kai&quot; + US demo</a></li>
          <li><a href="#step-by-step" className="hover:underline">Step-by-step CapCut workflow</a></li>
          <li><a href="#credits" className="hover:underline">Is it free? (480p vs. 1080p USD pricing)</a></li>
          <li><a href="#checklist" className="hover:underline">10-point 480p Draft QA Checklist</a></li>
          <li><a href="#prompt-comparison" className="hover:underline">One-line prompt vs. 3-shot list</a></li>
          <li><a href="#us-rules" className="hover:underline">US copyright &amp; AI disclosure rules</a></li>
          <li><a href="#alternatives" className="hover:underline">CapCut vs. Kling API vs. open source</a></li>
          <li><a href="#pros-cons" className="hover:underline">Pros and cons</a></li>
          <li><a href="#mistakes" className="hover:underline">7 common mistakes and fixes</a></li>
          <li><a href="#faqs" className="hover:underline">Frequently asked questions</a></li>
        </ol>
      </nav>

      {/* Verdict Box */}
      <ToolVerdictBox
        name="Kling 4.5 Preview in CapCut"
        verdict="A strong upgrade for multi-shot AI anime and product story clips up to 45 seconds, provided you write a clear shot list and test at 480p before spending credits on 1080p."
        pricingStatus="Paid"
        pricingDetail="Listed under CapCut Pro ($19.99/mo, 1,200 AI credits) and Ultra ($79/mo, 8,645 AI credits) in USD; no unlimited free tier."
        launchOrUpdateDate="Launched Dec 14, 2026"
        verifiedDate="December 26, 2026"
        handsOnStatus="Reviewed Docs & Demo"
        bestFor="US & global AI anime creators, vertical Reel/Shorts/TikTok storytellers, and small-brand product demo editors."
        strengths={[
          'Single-pass duration from 3 to 45 seconds in 1-second steps',
          'Up to 16,000 tokens for structured director-style shot lists',
          'Native lip-synced dialogue, music, ambience, and SFX',
          '480p Draft Mode cuts wasted credits before rendering 1080p',
        ]}
        limitations={[
          'Requires paid CapCut credit plans; long 1080p renders burn credits quickly',
          'Preview model can still skip beats or soften complex hand movement',
          'Rollout and exact credit deductions vary by region and account tier',
          'Using famous anime characters risks DMCA takedowns and blocks monetization',
        ]}
        freeAlternative={{
          name: 'Google Antigravity + HyperFrames free stack',
          note: 'for $0 motion-graphics Reels instead of generative anime video',
        }}
        officialUrl="https://www.capcut.com/tools/kling-4-5-preview"
        availabilityNote="Check your CapCut workspace to confirm Kling 4.5 Preview rollout and live credit cost in your country (US, India, and global tiers vary)."
      />

      {/* 1. Why 5s Breaks */}
      <section id="why-5s-breaks" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. Why do 5-second AI video clips keep breaking continuity?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          When you generate a scene five seconds at a time, each new prompt makes the model guess what happened one frame earlier. Small misses stack up quickly:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Face and outfit drift:</strong> Hairlines, jacket collars, scars, and goggles change slightly on every clip.</li>
          <li><strong>Broken lighting and geography:</strong> Rain vanishes, camera angles flip across the axis, or rooftop skylines swap shapes.</li>
          <li><strong>Disconnected audio:</strong> Music loops restart and background ambience snaps harshly at every cut.</li>
          <li><strong>Wasted rerolls:</strong> Fixing clip three often breaks how well it matches clips two and four.</li>
        </ul>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Running a single longer pass lets one prompt carry the setup, clash, camera choreography, sound design, and closing line together.
        </p>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 2. Specs Table */}
      <section id="specs" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. What are Kling 4.5 Preview&apos;s specs in CapCut?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          These specifications match the official{' '}
          <a href="https://www.capcut.com/tools/kling-4-5-preview" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] font-semibold hover:underline">
            CapCut Kling 4.5 Preview page
          </a>{' '}
          and{' '}
          <a href="https://kling.ai/dev/model-release/kling-4-5-preview" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] font-semibold hover:underline">
            Kling AI Open Platform release docs
          </a>{' '}
          as of December 26, 2026:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[580px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Spec</th>
                <th className="p-3.5 font-bold">Kling 4.5 Preview detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Launch date</td><td className="p-3.5">December 14, 2026</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Duration</td><td className="p-3.5"><strong>3 to 45 seconds</strong>, adjustable in 1-second steps</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Prompt limit</td><td className="p-3.5">Up to <strong>16,000 tokens</strong></td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Resolution workflow</td><td className="p-3.5"><strong>480p Draft</strong> first, then <strong>1080p</strong> final render</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Image inputs</td><td className="p-3.5">Up to 30 MB per image; 2:5 to 5:2 ratio; First Frame or First &amp; Last Frames</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Aspect ratios</td><td className="p-3.5"><code>21:9</code>, <code>16:9</code>, <code>4:3</code>, <code>1:1</code>, <code>3:4</code>, <strong><code>9:16</code></strong>, <code>Auto</code></td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Native audio</td><td className="p-3.5">Dialogue with lip-sync, music, ambient sound, action SFX</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Languages</td><td className="p-3.5">English, Hindi, Japanese, Korean, Spanish, French, German, Portuguese, Chinese, Arabic, Italian, Russian, Thai, Turkish, Vietnamese, Bengali, Urdu, Tamil, and more</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">API control option</td><td className="p-3.5">Precision Mode (stricter adherence to scripted shot order via API)</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          Feature rollout varies by country and account tier. Open CapCut first and confirm Kling 4.5 Preview appears in your workspace before paying for a plan upgrade.
        </p>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 3. Comparison */}
      <section id="comparison" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. 5-second stitching vs. one 45-second pass
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Factor</th>
                <th className="p-3.5 font-bold">Stitching 5s clips</th>
                <th className="p-3.5 font-bold">Single 45s pass (Kling 4.5 Preview)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Character consistency</td><td className="p-3.5">Drops every time a new clip starts</td><td className="p-3.5">Much steadier across the full arc</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Camera continuity</td><td className="p-3.5">Manual cuts hide mismatched angles</td><td className="p-3.5">Tracks, orbits, and pans flow continuously</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Dialogue &amp; SFX</td><td className="p-3.5">Layered separately after export</td><td className="p-3.5">Generated in sync with picture</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Editing time</td><td className="p-3.5">Heavy trimming, masking, audio fixes</td><td className="p-3.5">Light polish on the final timeline</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Upfront credit risk</td><td className="p-3.5">Spread across smaller retries</td><td className="p-3.5">Higher per full run if you skip 480p drafts</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Longer video length alone never rescues weak pacing. US Reels, Shorts, and TikTok viewers scroll within the first two seconds unless the opening frame promises movement or intrigue.
        </p>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 4. 3-Shot Template */}
      <section id="template" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. Copy-paste 3-Shot Prompt Template
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Typing <code>&quot;cool anime fight scene&quot;</code> ignores almost all of Kling 4.5 Preview&apos;s 16,000-token capacity. Treat the prompt like a compact director&apos;s shot list: lock character traits once, time each shot, and spell out audio cues. Replace every bracketed item below:
        </p>
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Copy-Paste 3-Shot Prompt Template
            </span>
            <CopyCommandButton text={THREE_SHOT_TEMPLATE} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{THREE_SHOT_TEMPLATE}</code>
          </pre>
        </div>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Each block tells the model what shifts (camera angle, tempo, tension) and what stays locked (hair, outfit, prop, setting). Saving dialogue for one short line in Shot 3 cuts lip-sync glitches and gives viewers a memorable ending.
        </p>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 5. Worked Example: Kai + US Product Demo */}
      <section id="example" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. Worked example: original character &quot;Kai&quot; (24 seconds)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Here is the full template filled out for <strong>Kai</strong>, an original rooftop courier character with zero copyrighted anime references and clear visual anchors:
        </p>
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Worked Example: Kai (24-Second 3-Shot Anime Scene)
            </span>
            <CopyCommandButton text={KAI_WORKED_EXAMPLE} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{KAI_WORKED_EXAMPLE}</code>
          </pre>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1">
            <strong className="text-[var(--purple-main)] block">US Shopify brand ad twist</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Swap anime action for a desk gadget launch: Shot 1 shows cable clutter at a home office desk in Seattle, Shot 2 orbits your magnetic dock snapping into place, and Shot 3 shows the clean desk with one short line: &quot;One cord left.&quot;
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-[var(--border-color)] space-y-1">
            <strong className="text-[#059669] block">Faceless storytelling Shorts twist</strong>
            <p className="text-[var(--text-muted)] leading-relaxed">
              Keep one recurring mascot across weekly episodes by pasting the exact same Character Lock paragraph every time, swapping only the location, obstacle, and closing twist.
            </p>
          </div>
        </div>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 6. Step-by-Step Guide */}
      <section id="step-by-step" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. How do you make an AI anime scene in CapCut step by step?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Walk through these seven steps in order so you lock framing and faces before burning 1080p credits:
        </p>
        <ol className="list-decimal pl-5 space-y-3 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Check account availability first.</strong> Open the{' '}
            <a href="https://www.capcut.com/tools/kling-4-5-preview" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] font-semibold hover:underline">
              CapCut Kling 4.5 Preview page
            </a>{' '}
            in your browser or CapCut Web workspace. Confirm the model appears in the video dropdown and inspect the live credit cost shown for your country.
          </li>
          <li><strong>Lock one original character (optional starting image).</strong> Fill out your Character Lock block before touching the prompt box. For tighter consistency, upload one clean reference image under 30 MB (<code>2:5</code> to <code>5:2</code> aspect ratio) as First Frame or First &amp; Last Frames.</li>
          <li><strong>Start at 18 to 25 seconds while testing.</strong> Kling 4.5 Preview runs up to 45 seconds in 1-second steps. Testing at 18 to 25 seconds proves your 3-shot story arc without paying full duration credits on an untested draft.</li>
          <li><strong>Paste the full 3-Shot Prompt Template.</strong> Choose <code>9:16</code> for Instagram Reels, YouTube Shorts, and TikTok, or <code>16:9</code> for horizontal YouTube videos. Put spoken dialogue inside quotes for tighter lip-sync.</li>
          <li><strong>Run 480p Draft Mode first.</strong> Skip jumping directly to 1080p. The 480p preview lets you check composition, face lock, clash physics, audio timing, and the closing beat at lower cost.</li>
          <li><strong>Fix one variable per retry.</strong> If Shot 2 feels muddy or Shot 3 cuts off early, adjust only that one shot. Rewriting the entire prompt makes it impossible to tell which edit solved the issue.</li>
          <li><strong>Render 1080p, finish in CapCut, and disclose AI content.</strong> Once the 480p draft passes the 10-point checklist below, render at 1080p, drop it into CapCut&apos;s timeline for light color or audio trims, and switch on platform AI labels before uploading.</li>
        </ol>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 7. Pricing & Credits */}
      <section id="credits" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          7. Is Kling 4.5 Preview free in CapCut? (480p vs. 1080p USD pricing)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          No. CapCut offers Kling 4.5 Preview under paid credit subscription tiers (USD pricing listed on December 26, 2026):
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Tier / setting</th>
                <th className="p-3.5 font-bold">USD pricing &amp; credits</th>
                <th className="p-3.5 font-bold">Best use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">CapCut Pro</td><td className="p-3.5">$19.99/mo, 1,200 monthly AI credits <em>(~28 videos estimated)</em></td><td className="p-3.5">Solo creators testing short 3-shot drafts</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">CapCut Ultra</td><td className="p-3.5">$79/mo, 8,645 monthly AI credits <em>(~205 videos estimated)</em></td><td className="p-3.5">High-volume Reels, Shorts, and client work</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">480p Draft</td><td className="p-3.5">Lower credit burn; softer preview detail</td><td className="p-3.5">Prompt testing, camera checks, timing, face lock</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">1080p Final</td><td className="p-3.5">Full HD sharpness; higher credit cost</td><td className="p-3.5">Only after the 480p draft passes QA</td></tr>
            </tbody>
          </table>
        </div>
        <Callout type="warning" title="Budget tips before clicking Generate">
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
            <li>Treat CapCut&apos;s &quot;~28 videos&quot; and &quot;~205 videos&quot; counts as rough estimates, not guarantees for full 45-second 1080p generations. Always read the live credit number on the Generate button.</li>
            <li>Per-second rates floating around social feeds (roughly $0.014/sec at 480p and $0.072/sec at 1080p) are unconfirmed on CapCut&apos;s official product page. Plan your budget from your own account screen.</li>
            <li>On Kling AI&apos;s Open Platform API workflow, a 480p draft returns a <code>draft_id</code> that stays valid for <strong>14 days</strong>, letting you upgrade that exact draft to 1080p with duration and aspect ratio locked. Inside CapCut Web, check whether upgrading reuses the draft seed or starts a new render.</li>
          </ul>
        </Callout>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 8. 480p Checklist */}
      <section id="checklist" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          8. The 10-point 480p Draft QA Checklist
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Save or screenshot this checklist before paying for a 1080p render. If two or more boxes fail, fix the prompt and run another 480p draft:
        </p>
        <div className="p-5 rounded-2xl bg-white border border-[var(--border-color)] shadow-xs">
          <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--text-dark)]">
            {QA_CHECKLIST.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="inline-block w-4 h-4 mt-0.5 rounded border-2 border-[var(--purple-main)]/60 flex-shrink-0" aria-hidden="true" />
                <span className="leading-relaxed text-[var(--text-muted)]">
                  <strong className="text-[var(--text-dark)]">{item.split(':')[0]}:</strong>
                  {item.split(':').slice(1).join(':')}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 9. One-Line vs 3-Shot */}
      <section id="prompt-comparison" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          9. One-line prompt vs. structured 3-shot list
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Element</th>
                <th className="p-3.5 font-bold">One-line prompt</th>
                <th className="p-3.5 font-bold">Structured 3-shot list</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Token use</td><td className="p-3.5"><code>~6</code> of <code>16,000</code> tokens (<code>0.04%</code>)</td><td className="p-3.5"><code>300-800+</code> clear tokens</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Pacing</td><td className="p-3.5">Model guesses when to clash and end</td><td className="p-3.5">You control setup, clash, and payoff</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Camera</td><td className="p-3.5">Random zooms or stiff framing</td><td className="p-3.5">Explicit pan, tracking, and close-up cues</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Character lock</td><td className="p-3.5">High chance of outfit or face drift</td><td className="p-3.5">Repeated visual anchors hold continuity</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Audio</td><td className="p-3.5">Generic noise</td><td className="p-3.5">Specific ambience, impact hits, and exact quote</td></tr>
              <tr><td className="p-3.5 font-semibold text-[var(--text-dark)]">Editability</td><td className="p-3.5">Hard to diagnose failures</td><td className="p-3.5">Easy to edit just the shot that missed</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Nobody needs to write 16,000 words. Write just enough clear structure so the model stops guessing on hair, outfits, camera moves, and audio.
        </p>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 10. US Copyright & AI Disclosure Rules */}
      <section id="us-rules" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          10. US copyright and AI disclosure rules for Reels, Shorts, and TikTok
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Creators monetizing content in the United States face two separate rules that viral tutorials routinely skip: copyright protection and platform disclosure labels.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li>
            <strong>Text prompts alone do not create US copyright:</strong> According to the{' '}
            <a href="https://www.copyright.gov/ai/" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] font-semibold hover:underline">
              U.S. Copyright Office AI guidance
            </a>
            , purely AI-generated video cannot be copyrighted in the US because human authorship is required, and detailed text prompts alone do not qualify. Original human scripts, voiceovers, editing, and sound mixing added afterward can still receive protection for the human-made parts.
          </li>
          <li>
            <strong>Skip famous anime IP:</strong> Prompting recognizable studio characters risks DMCA takedowns, strikes, and demonetized US brand deals. Always invent an original character with unique colors and props.
          </li>
          <li>
            <strong>Instagram / Meta labels:</strong> Per{' '}
            <a href="https://help.instagram.com/" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] font-semibold hover:underline">
              Instagram&apos;s Help Center
            </a>
            , Meta requires transparency labels on photorealistic AI video or realistic synthetic audio, and may auto-apply an &quot;AI info&quot; label from embedded metadata. Properly labeling neutral creative posts does not reduce normal reach.
          </li>
          <li>
            <strong>YouTube Shorts &amp; Studio disclosures:</strong> Under{' '}
            <a href="https://support.google.com/youtube/" target="_blank" rel="noopener noreferrer" className="text-[var(--purple-main)] font-semibold hover:underline">
              YouTube&apos;s altered or synthetic content policy
            </a>
            , creators must check &quot;yes&quot; when AI generates realistic people or scenes viewers could mistake for real footage. Clearly stylized 2D anime usually looks animated, yet disclosing AI use openly keeps long-term channel trust safe.
          </li>
        </ul>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 11. Alternatives Comparison */}
      <section id="alternatives" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          11. CapCut vs. Kling AI API vs. open-source video tools
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[640px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Workflow</th>
                <th className="p-3.5 font-bold">Pricing model</th>
                <th className="p-3.5 font-bold">Best fit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Kling 4.5 Preview in CapCut</td>
                <td className="p-3.5">Paid plans ($19.99/mo Pro, $79/mo Ultra)</td>
                <td className="p-3.5">Easiest browser workflow for 45s anime and story clips</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Kling AI Open Platform API</td>
                <td className="p-3.5">Usage-based API billing</td>
                <td className="p-3.5">Precision Mode and 14-day <code>draft_id</code> upgrade control</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">
                  <Link href="/blog/opentv-opendesign-review-free-vs-paid/" className="text-[var(--purple-main)] hover:underline">OpenTV by OpenDesign</Link>
                </td>
                <td className="p-3.5">$0 app (Apache-2.0) + BYOK model costs</td>
                <td className="p-3.5">Local folder ownership and shot-by-shot re-runs</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">
                  <Link href="/blog/free-ai-reels-google-antigravity-setup/" className="text-[var(--purple-main)] hover:underline">Google Antigravity + HyperFrames</Link>
                </td>
                <td className="p-3.5">$0 software stack</td>
                <td className="p-3.5">Faceless motion-graphics Reels, captions, and explainers</td>
              </tr>
            </tbody>
          </table>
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
              <li>Generates up to 45 seconds in one pass with steadier character continuity.</li>
              <li>Dialogue, music, and SFX arrive synced to picture.</li>
              <li>16,000-token prompts hold full chronological shot direction.</li>
              <li>480p Draft Mode cuts guesswork before paying for 1080p.</li>
              <li>Native 9:16 exports drop cleanly into Reels, Shorts, and TikTok.</li>
            </ul>
          </div>
          <div className="p-5 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] space-y-2">
            <strong className="text-[#991B1B] block">Cons</strong>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-800">
              <li>Requires paid credits; long 1080p runs spend balances fast.</li>
              <li>Preview model can still skip a beat or soften complex hand movement.</li>
              <li>Availability and credit costs vary between US, India, and global accounts.</li>
              <li>Copying copyrighted anime characters risks strikes and blocks ad monetization.</li>
              <li>Strong hook and story pacing still depend on you.</li>
            </ul>
          </div>
        </div>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 13. 7 Common Mistakes */}
      <section id="mistakes" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          13. Seven common mistakes (and quick fixes)
        </h2>
        <ol className="list-decimal pl-5 space-y-2.5 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Jumping straight to 1080p.</strong> <em>Fix:</em> Run 480p Draft Mode first every time you test a new scene or camera move.</li>
          <li><strong>Prompting famous anime characters.</strong> <em>Fix:</em> Invent one original character with distinct hair, jacket, and a signature prop so your video stays copyright-safe.</li>
          <li><strong>Writing a vague mood line.</strong> <em>Fix:</em> Split your prompt into timed blocks (Shot 1, Shot 2, Shot 3) with exact framing cues.</li>
          <li><strong>Cramming five spoken sentences into 20 seconds.</strong> <em>Fix:</em> Stick to one short line in Shot 3 for cleaner lip-sync and better retention.</li>
          <li><strong>Changing four variables after a weak draft.</strong> <em>Fix:</em> Edit one item per retry (camera angle, prop note, or timing) so you know what improved the clip.</li>
          <li><strong>Leaving audio blank.</strong> <em>Fix:</em> Name ambient noise, music shifts, and impact SFX inside every shot block.</li>
          <li><strong>Starting on a slow fade or logo.</strong> <em>Fix:</em> Open your Reel or Short on the strongest visual beat (or tease 1 to 2 seconds of Shot 2 first) so viewers stop scrolling.</li>
        </ol>
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* Internal Links */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[var(--border-color)] space-y-3">
        <h2 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">
          More AI video guides on Growth Stack Guide
        </h2>
        <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
          <Link href="/blog/opentv-opendesign-review-free-vs-paid/" className="text-[var(--purple-main)] hover:underline">
            OpenTV by OpenDesign review
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/openmontage-review/" className="text-[var(--purple-main)] hover:underline">
            OpenMontage review
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/hyperframes-review/" className="text-[var(--purple-main)] hover:underline">
            HyperFrames review
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/free-ai-reels-google-antigravity-setup/" className="text-[var(--purple-main)] hover:underline">
            Free AI Reels in Google Antigravity
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/topics/ai-tools-launches/" className="text-[var(--purple-main)] hover:underline">
            AI Tools &amp; Feature Updates hub
          </Link>
        </div>
      </section>

      {/* 14. FAQs */}
      <section id="faqs" className="space-y-4">
        <FAQ
          title="14. Frequently asked questions"
          includeSchema={false}
          items={[
            {
              question: 'Is Kling 4.5 Preview free in CapCut?',
              answer:
                'No. CapCut lists Kling 4.5 Preview under paid credit plans (Pro at $19.99/mo and Ultra at $79/mo in USD). Check your own account panel for any limited trial credits and live generation costs.',
            },
            {
              question: 'Can you really make a 45-second anime scene in one pass?',
              answer:
                'Yes. Both CapCut and Kling AI support single-pass video generation from 3 to 45 seconds in 1-second steps. Testing shorter 18 to 25 second drafts first saves credits while you dial in the prompt.',
            },
            {
              question: 'What is the best aspect ratio for Instagram Reels, Shorts, and TikTok?',
              answer:
                'Select 9:16 directly inside Kling 4.5 Preview for full-screen vertical posts, or 16:9 if you plan to place the clip inside a horizontal YouTube video.',
            },
            {
              question: 'Do you have to use all 16,000 prompt tokens?',
              answer:
                'No. 16,000 is the maximum limit. A focused 3-shot prompt around 300 to 800 tokens gives plenty of direction without conflicting instructions.',
            },
            {
              question: 'Does Kling 4.5 Preview generate dialogue in English and Hindi?',
              answer:
                'Yes. Kling AI lists both English and Hindi among supported dialogue languages, alongside Japanese, Korean, Spanish, French, German, Portuguese, Chinese, and more.',
            },
            {
              question: 'What is Precision Mode in Kling 4.5 Preview?',
              answer:
                'On Kling AI Open Platform API workflows, Precision Mode tells the model to follow scripted shot order more strictly. In CapCut, writing timed Shot 1, Shot 2, and Shot 3 blocks gives you most of that structure.',
            },
            {
              question: 'Can you copyright an AI anime video made in CapCut in the US?',
              answer:
                'Not the raw AI-generated footage alone. Under U.S. Copyright Office guidance, text prompts do not grant authorship rights, though original human scripts, voiceovers, editing, and sound mixing you add can be protected.',
            },
            {
              question: 'Should you label AI anime Reels and Shorts as AI-generated?',
              answer:
                'Follow Instagram and YouTube disclosure policies. Photorealistic AI video or realistic synthetic voice requires labeling, and openly marking stylized AI animation protects account trust over time.',
            },
          ]}
        />
        <p className="text-xs"><a href="#top" className="text-[var(--purple-main)] font-semibold hover:underline">Back to top</a></p>
      </section>

      {/* 15. Takeaways */}
      <section id="takeaways" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          15. Actionable takeaways
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li>Stop stitching 5-second clips when a scene needs steady faces, lighting, and sound.</li>
          <li>Treat 16,000 tokens like a timed shot list rather than a short mood caption.</li>
          <li>Lock one original character with exact colors and a prop to steer clear of copyright issues.</li>
          <li>Build around three beats: calm setup, dynamic clash, and a surprise twist with one spoken line.</li>
          <li>Draft at 480p, run the 10-point checklist, and render 1080p only once the draft works.</li>
        </ul>
      </section>

      {/* 16. Conclusion + Sources */}
      <section id="conclusion" className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-navy)] text-white space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
          16. Final thoughts and next step
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Clips going viral on social feeds only show the finished fight. Repeatability comes from the quiet setup work: one original character, three chronological shots, built-in sound cues, and a disciplined 480p-to-1080p check.
        </p>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Copy the 3-Shot Template in Section 4, swap in your own character, run one short 480p draft inside CapCut, and check all ten boxes before spending credits on 1080p.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://www.capcut.com/tools/kling-4-5-preview"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm transition-colors"
          >
            <span>Open Kling 4.5 Preview in CapCut</span>
          </a>
          <a
            href="https://kling.ai/dev/model-release/kling-4-5-preview"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>Kling AI Release Docs</span>
          </a>
          <a
            href="https://www.copyright.gov/ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>U.S. Copyright Office AI Guide</span>
          </a>
        </div>
        <div className="pt-3 border-t border-white/10 text-[11px] sm:text-xs text-slate-300 space-y-1">
          <strong className="text-white block">Official sources</strong>
          <ul className="list-disc pl-5 space-y-0.5">
            <li><a href="https://www.capcut.com/tools/kling-4-5-preview" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">CapCut: Kling 4.5 Preview</a></li>
            <li><a href="https://kling.ai/release-note/release-notes/Kling_4_5_Preview" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">Kling AI: Release Notes (Kling 4.5 Preview)</a></li>
            <li><a href="https://kling.ai/dev/model-release/kling-4-5-preview" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">Kling AI: Open Platform Model Release</a></li>
            <li><a href="https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">Kling AI: Launch Post (Dec 14, 2026)</a></li>
            <li><a href="https://www.copyright.gov/ai/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">U.S. Copyright Office: AI Copyrightability Guidance</a></li>
            <li><a href="https://help.instagram.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">Instagram Help Center</a> &amp; <a href="https://support.google.com/youtube/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">YouTube Help Center</a></li>
          </ul>
        </div>
      </section>

      <AuthorBox />
    </div>
  );
}
