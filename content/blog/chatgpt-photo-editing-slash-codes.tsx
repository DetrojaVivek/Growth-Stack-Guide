import React from 'react';
import Link from 'next/link';
import KeyTakeaways from '@/components/KeyTakeaways';
import Callout from '@/components/Callout';
import FAQ from '@/components/FAQ';
import AuthorBox from '@/components/AuthorBox';
import { CopyCommandButton } from '@/components/editorial';

const MACRO_DICTIONARY_PROMPT = `When I upload a photo with these shorthand codes, treat them as strict editing rules:

- /identitylock: Keep the exact face, bone structure, eyes, nose, jawline, skin tone, hair, glasses or moles, and natural expression from the uploaded photo. Change ONLY what I ask (background, outfit, or lighting). Do not beautify, age-shift, or reshape the face.
- /studioquality: Replace flat light with soft 45-degree directional key light, subtle rim separation, natural soft shadows, and balanced color matched to the head angle.
- /upscale: Aim for crisp edges, sharp focus on eyes and clothing, and visible skin pores and natural grain. Do not smooth or airbrush skin.
- /poseonly: Keep original posture, shoulder angle, and hand position unchanged.

Reply "CODES LOADED" once saved.`;

const CUSTOM_LIBRARY_BUILDER_PROMPT = `Help me write a personal photo-editing shorthand dictionary under 1,200 characters so it fits inside ChatGPT Free Custom Instructions (1,500-character limit).
My main photo type is: [e.g., LinkedIn headshots / e-commerce product photos / YouTube thumbnails].
Include 4 slash codes tailored to that use case, keep plain direct wording, ban beauty smoothing words, and end with: Reply "CODES LOADED".`;

const SINGLE_SHOT_FALLBACK = `Edit instructions:
1. Target change: [one change only, e.g., replace the wrinkled shirt with a dark navy blazer].
2. Lighting and backdrop: [specific light direction and backdrop color; avoid vague words like "better" or "cooler"].
3. Preserve clause: Keep the exact facial features, proportions, skin tone, visible pores, glasses, hair, and expression from the uploaded photo unchanged. Do not apply beauty filters or digital smoothing.`;

const COMBINED_EXAMPLES = [
  {
    label: 'Background swap (clean studio headshot)',
    prompt:
      'Replace the bedroom background with a plain charcoal studio backdrop (#3A3D42) and light background blur. /identitylock /studioquality',
  },
  {
    label: 'Outfit change (LinkedIn or portfolio)',
    prompt:
      'Swap the graphic t-shirt for a navy blazer over a plain white crew-neck tee. Match lighting to the original background. /identitylock /poseonly',
  },
  {
    label: 'Light and sharpness cleanup',
    prompt:
      'Keep the exact outfit and room. Lift muddy indoor shadows, balance white tone, and sharpen edges without smoothing skin. /identitylock /studioquality /upscale',
  },
];

export default function ChatGptPhotoEditingSlashCodesArticle() {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Set Up Custom Photo Editing Slash Codes in ChatGPT',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Check Your ChatGPT Plan Limit and Location',
        text: 'Open Settings, Personalization, and Custom instructions (Free and Go plans allow up to 1,500 characters; Plus, Pro, Business, Enterprise, and Education plans allow up to 5,000 characters), or open a new dedicated chat so rules do not affect coding or writing threads.',
      },
      {
        '@type': 'HowToStep',
        name: 'Paste the Macro Dictionary',
        text: 'Add the plain-English rules defining /identitylock, /studioquality, /upscale, and /poseonly, which stays under 1,000 characters so it fits on both free and paid plans.',
      },
      {
        '@type': 'HowToStep',
        name: 'Upload a Clear Original Photo',
        text: 'Start with a sharp, well-lit, front-facing photo free of heavy filters or sunglasses.',
      },
      {
        '@type': 'HowToStep',
        name: 'Request One Specific Edit at a Time',
        text: 'Write one clear target change paired with your defined codes. If a face starts drifting after two or three replies, open a fresh chat and re-upload the untouched original.',
      },
    ],
  };

  return (
    <div className="space-y-8 text-left leading-relaxed text-[var(--text-dark)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* Quick Answer for Search & AI Engines */}
      <div className="p-5 rounded-2xl bg-[#F8F9FD] border-2 border-[var(--purple-main)]/30 text-xs sm:text-sm">
        <strong className="text-[var(--purple-main)] uppercase tracking-wider block font-extrabold text-[11px] mb-1">
          Quick Answer
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          Slash codes like <strong><code>/identitylock</code></strong>, <strong><code>/studioquality</code></strong>, and <strong><code>/upscale</code></strong> are <strong>not built-in ChatGPT commands</strong>. Typing them alone in a new chat runs no hidden mode. They become useful shortcuts only after you define each tag inside <strong>Custom Instructions</strong> (1,500-character limit on Free/Go, 5,000 on Plus/Pro/Business/Enterprise/Education) or paste the dictionary as Message #1 in a dedicated photo chat. Even then, conversational editing redraws the image instead of locking pixels, so small facial drift can still happen.
        </p>
      </div>

      {/* Opening */}
      <section className="space-y-4">
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Short videos love promising secret &quot;cheat codes&quot; for ChatGPT photo editing. You type <code>/identitylock</code> hoping for a crisp LinkedIn headshot, wait twenty seconds, and get back a stranger wearing your glasses with waxy skin.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          The useful habit behind those reels still holds up once you strip away the myth. Defining short tags in plain English saves retyping the same facial-preservation rules over and over, as long as you know where to paste them and when to walk away from conversational editing altogether.
        </p>
      </section>

      <KeyTakeaways
        points={[
          'OpenAI does not ship /identitylock, /studioquality, or /upscale as native commands.',
          'The macro dictionary below stays under 1,000 characters, so it fits inside both Free/Go (1,500 chars) and paid (5,000 chars) Custom Instructions limits.',
          'Dedicated chats or ChatGPT Projects keep photo rules from interfering with writing, math, or coding prompts.',
          'Skip words like "enhance", "flawless", or "make handsome" because they trigger smoothed, generic faces.',
          'ChatGPT embeds C2PA Content Credentials and SynthID provenance signals in generated/edited images; do not strip them intentionally.',
        ]}
      />

      {/* Hero Visual */}
      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#FAF8F2] shadow-xs">
        <picture>
          <source srcSet="/images/guides/chatgpt-photo-editing-slash-codes.webp" type="image/webp" />
          <img
            src="/images/guides/chatgpt-photo-editing-slash-codes.jpg"
            alt="Illustration of a framed portrait with a separate lock badge connected to studio lighting, sharpness lens, custom instructions sliders, and backdrop swatches"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          Once defined in Custom Instructions or Message #1, shorthand codes map to repeatable rules for facial consistency, light direction, and natural texture.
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
          <li><a href="#real-or-fake" className="hover:underline">Are slash codes real or fake?</a></li>
          <li><a href="#identity-drift" className="hover:underline">Why ChatGPT alters faces</a></li>
          <li><a href="#where-to-save" className="hover:underline">Custom Instructions limits by plan</a></li>
          <li><a href="#setup-prompt" className="hover:underline">Copy-paste macro dictionary</a></li>
          <li><a href="#examples" className="hover:underline">Before/after and 3 live examples</a></li>
          <li><a href="#troubleshooting" className="hover:underline">Troubleshooting table</a></li>
          <li><a href="#masked-tools" className="hover:underline">Masked editors for exact pixels</a></li>
          <li><a href="#c2pa" className="hover:underline">C2PA metadata and privacy checks</a></li>
          <li><a href="#faq" className="hover:underline">FAQ</a></li>
        </ol>
      </nav>

      {/* 1. Real or Fake */}
      <section id="real-or-fake" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. Are ChatGPT photo slash codes real or fake?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          OpenAI has zero built-in parser for <code>/identitylock</code>, <code>/studioquality</code>, or <code>/upscale</code>. Paste them into a brand-new account and the model simply reads those English words and guesses what you want.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          They become predictable once you assign each code a clear paragraph inside{' '}
          <a
            href="https://help.openai.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            ChatGPT Custom Instructions
          </a>{' '}
          (or at the top of a dedicated chat). After that, typing two short tags expands into exact lighting, texture, and facial rules without retyping 100 words every time.
        </p>
      </section>

      {/* 2. Why drift happens */}
      <section id="identity-drift" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. Why ChatGPT keeps changing your face
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Photoshop protects untouched layers so original pixels stay byte-for-byte identical. ChatGPT&apos;s image models (documented in the{' '}
          <a
            href="https://platform.openai.com/docs/guides/image-generation"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            OpenAI image generation guide
          </a>
          ) regenerate the whole frame contextually instead. Three habits cause most bad edits:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li>Vague praise words like &quot;enhance,&quot; &quot;flawless,&quot; or &quot;make professional&quot; pull the model toward airbrushed magazine skin.</li>
          <li>Stacking four or five edits inside one conversation feeds each slightly changed face back into the next turn, compounding drift.</li>
          <li>Small traits (thin glasses, moles, eyebrow shape, stubble) drop out unless your prompt names them directly.</li>
        </ul>
      </section>

      {/* 3. Where to Save + Plan Limits */}
      <section id="where-to-save" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. Where to save your rules (and character limits by plan)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          OpenAI enforces different Custom Instructions character limits depending on your account tier. Pick the storage spot that matches how often you edit photos:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Where you put the rules</th>
                <th className="p-3.5 font-bold">Character cap</th>
                <th className="p-3.5 font-bold">Pros</th>
                <th className="p-3.5 font-bold">Watch out for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Custom Instructions (Free / Go)</td>
                <td className="p-3.5 font-mono">1,500 chars</td>
                <td className="p-3.5">Active across every new chat automatically</td>
                <td className="p-3.5">Applies globally, so keep rules scoped to photo uploads</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Custom Instructions (Plus / Pro / Work)</td>
                <td className="p-3.5 font-mono">5,000 chars</td>
                <td className="p-3.5">Plenty of room for extra codes (like product-shot rules)</td>
                <td className="p-3.5">Still global unless scoped to &quot;When I upload a photo&quot;</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Message #1 in a dedicated chat</td>
                <td className="p-3.5">Standard prompt</td>
                <td className="p-3.5">Zero effect on coding, writing, or research chats</td>
                <td className="p-3.5">Need to re-paste whenever you start a fresh thread</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">ChatGPT Project / Custom GPT</td>
                <td className="p-3.5">Plan dependent</td>
                <td className="p-3.5">Best for frequent creators; keeps rules neatly isolated</td>
                <td className="p-3.5">Available features vary by account tier</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Macro Dictionary */}
      <section id="setup-prompt" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. Copy-paste macro dictionary (fits on Free plans)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Go to <strong>Profile icon &gt; Settings &gt; Personalization &gt; Custom instructions</strong> and paste the block below (778 characters, leaving plenty of room inside Free/Go&apos;s 1,500-character limit), or paste it as Message #1 in a fresh photo chat:
        </p>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Macro Dictionary (Custom Instructions or Message #1)
            </span>
            <CopyCommandButton text={MACRO_DICTIONARY_PROMPT} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{MACRO_DICTIONARY_PROMPT}</code>
          </pre>
        </div>

        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Want codes tailored to e-commerce products, wedding portraits, or YouTube thumbnails instead of headshots? Paste this builder prompt into ChatGPT or Claude so it drafts your custom dictionary under 1,200 characters automatically:
        </p>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              AI Prompt: Generate Your Own Custom Slash-Code Rules
            </span>
            <CopyCommandButton text={CUSTOM_LIBRARY_BUILDER_PROMPT} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{CUSTOM_LIBRARY_BUILDER_PROMPT}</code>
          </pre>
        </div>
      </section>

      {/* 5. Examples */}
      <section id="examples" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. Weak prompt vs. rule-backed examples
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] space-y-1.5">
            <strong className="text-[#991B1B] block">Weak prompt (causes drift)</strong>
            <p className="font-mono text-slate-800">&quot;Make this look super professional and enhance my face. /identitylock /upscale&quot;</p>
            <p className="text-slate-600 text-xs">No background specified, vague &quot;enhance&quot; triggers skin smoothing, and raw codes carry no rules if undefined.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-1.5">
            <strong className="text-[#065F46] block">Specific prompt (much steadier)</strong>
            <p className="font-mono text-slate-800">&quot;Replace the cluttered room with a plain charcoal studio wall (#3A3D42) and light blur. /identitylock /studioquality&quot;</p>
            <p className="text-slate-600 text-xs">States one concrete target, names a hex shade, skips beauty buzzwords, and expands defined macros.</p>
          </div>
        </div>

        <div className="space-y-3">
          {COMBINED_EXAMPLES.map((item) => (
            <div key={item.label} className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
              <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
                <span className="text-[11px] font-mono font-semibold text-slate-300">
                  {item.label}
                </span>
                <CopyCommandButton text={item.prompt} label="Copy" />
              </div>
              <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
                <code>{item.prompt}</code>
              </pre>
            </div>
          ))}
        </div>

        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          If you only edit one photo every few months, skip Custom Instructions and paste this single-shot block alongside your upload:
        </p>

        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Single-Shot Fallback Formula
            </span>
            <CopyCommandButton text={SINGLE_SHOT_FALLBACK} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{SINGLE_SHOT_FALLBACK}</code>
          </pre>
        </div>
      </section>

      {/* 6. Troubleshooting */}
      <section id="troubleshooting" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. Fixing common photo-edit glitches
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[600px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Glitch</th>
                <th className="p-3.5 font-bold">Usual cause</th>
                <th className="p-3.5 font-bold">Fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Stranger face</td>
                <td className="p-3.5">No explicit facial anchors or too many edits in one prompt</td>
                <td className="p-3.5">Define <code>/identitylock</code> first and change only one element</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Plastic or waxy skin</td>
                <td className="p-3.5">Buzzwords such as &quot;enhance,&quot; &quot;smooth,&quot; or &quot;flawless&quot;</td>
                <td className="p-3.5">Request visible pores, natural grain, and original lighting tone</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Worse drift on reply 3+</td>
                <td className="p-3.5">Each reply regenerates from the previously altered output</td>
                <td className="p-3.5">Open a fresh chat and re-upload the untouched original image</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Glasses, beard, or mole gone</td>
                <td className="p-3.5">Small traits get averaged away</td>
                <td className="p-3.5">Spell them out directly (&quot;keep thin black rectangular glasses&quot;)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Blurry or stretched upscale</td>
                <td className="p-3.5">Expecting pixel-doubling from a chat model</td>
                <td className="p-3.5">Use a dedicated upscaler after generating the scene</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. Masked editors */}
      <section id="masked-tools" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          7. When to switch to masked editing instead
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          For ID badges, passport crops, visa forms, or paid commercial client shoots where every facial pixel must stay untouched, skip conversational chat redraws completely. Use layer- and mask-based tools where your face remains locked outside the selected region:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-[var(--text-muted)]">
          <li><strong>Photoshop Generative Fill (paid):</strong> Industry standard for precise masked background swaps and layer control.</li>
          <li><strong>Photopea (free in browser, ad-supported):</strong> Opens PSD files directly in Chrome without installing software.</li>
          <li><strong>GIMP or Krita (free, open-source desktop):</strong> Full local layer editing and masking with zero cloud uploads.</li>
        </ul>
      </section>

      {/* 8. C2PA & Privacy */}
      <section id="c2pa" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          8. C2PA metadata, SynthID, and photo privacy
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          OpenAI embeds{' '}
          <a
            href="https://c2pa.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            C2PA Content Credentials
          </a>{' '}
          (along with SynthID watermarks) in images exported from ChatGPT and its API across PNG, JPEG, WebP, and GIF formats. You can inspect provenance signals using{' '}
          <a
            href="https://openai.com/verify/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            openai.com/verify
          </a>
          . Keep in mind that social apps, format conversions, and screenshots often strip C2PA headers, yet OpenAI advises against intentionally removing AI provenance labels.
        </p>
        <Callout type="warning" title="Consent and backup checklist">
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Only upload portraits you own or have permission to edit, never submit sensitive identity documents just to clean up a background, and keep an untouched original copy safely backed up. If your image library is scattered across unlabeled cloud folders, try our{' '}
            <Link href="/blog/organize-google-drive-with-claude/" className="text-[var(--purple-main)] font-semibold hover:underline">
              plan-first Google Drive cleanup guide with Claude
            </Link>
            .
          </p>
        </Callout>
      </section>

      {/* Internal Links */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[var(--border-color)] space-y-3">
        <h2 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">
          Related guides on Growth Stack Guide
        </h2>
        <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-semibold">
          <Link href="/tools/chatgpt/" className="text-[var(--purple-main)] hover:underline">
            ChatGPT review and free-tier notes
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/best-ai-writing-tools-freelancers-2026/" className="text-[var(--purple-main)] hover:underline">
            ChatGPT vs. Claude vs. other tools
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/free-ai-reels-google-antigravity-setup/" className="text-[var(--purple-main)] hover:underline">
            Free AI Reels setup guide
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/topics/ai-tools-launches/" className="text-[var(--purple-main)] hover:underline">
            AI Tools &amp; Feature Updates hub
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/topics/free-ai-tools/" className="text-[var(--purple-main)] hover:underline">
            Free &amp; Practical AI Tools hub
          </Link>
        </div>
      </section>

      {/* 9. FAQ */}
      <section id="faq" className="space-y-4">
        <FAQ
          title="Frequently asked questions"
          includeSchema={false}
          items={[
            {
              question: 'Are /identitylock, /studioquality, and /upscale built-in ChatGPT commands?',
              answer:
                'No. OpenAI does not ship those slash codes natively. They work as shorthand shortcuts only after you define them inside Custom Instructions or paste the dictionary into your chat.',
            },
            {
              question: 'Does the macro dictionary fit inside ChatGPT Free Custom Instructions?',
              answer:
                'Yes. Free and Go plans allow up to 1,500 characters in Custom Instructions (Plus, Pro, Business, Enterprise, and Education allow 5,000). The dictionary in this guide is under 1,000 characters.',
            },
            {
              question: 'Why does ChatGPT still alter my face slightly with /identitylock?',
              answer:
                'Conversational image editing regenerates the frame rather than masking locked pixels. A clear preserve rule reduces identity drift, yet pixel-identical consistency is never guaranteed.',
            },
            {
              question: 'Should I save the rules in Custom Instructions or paste them per chat?',
              answer:
                'Use Custom Instructions if you edit photos often and keep the wording scoped to uploaded photos. Paste the prompt as Message #1 in a dedicated chat if you only edit occasionally and want coding or writing threads untouched.',
            },
            {
              question: 'Can /upscale replace dedicated upscaling software?',
              answer:
                'No. Inside ChatGPT it asks for sharper edges and finer texture during generation rather than deterministically enlarging resolution without altering facial details.',
            },
            {
              question: 'Does ChatGPT embed C2PA metadata into edited photos?',
              answer:
                'Yes. OpenAI embeds C2PA Content Credentials (alongside SynthID watermarks) on generated and edited images in PNG, JPEG, WebP, and GIF formats. You can inspect provenance via openai.com/verify.',
            },
          ]}
        />
      </section>

      {/* Bottom line */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-navy)] text-white space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
          Next step
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Paste the dictionary above once into Custom Instructions (or a dedicated photo chat), change one element per message, and start a clean thread from your untouched original whenever the face drifts. For zero-drift portrait work, switch to a masked layer editor.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://help.openai.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm transition-colors"
          >
            <span>OpenAI Help Center</span>
          </a>
          <a
            href="https://openai.com/verify/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>Verify Content Credentials</span>
          </a>
        </div>
      </section>

      <AuthorBox />
    </div>
  );
}
