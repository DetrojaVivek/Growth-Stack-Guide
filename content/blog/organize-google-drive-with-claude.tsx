import React from 'react';
import Link from 'next/link';
import KeyTakeaways from '@/components/KeyTakeaways';
import Callout from '@/components/Callout';
import FAQ from '@/components/FAQ';
import AuthorBox from '@/components/AuthorBox';
import { CopyCommandButton } from '@/components/editorial';

const PLAN_ONLY_PROMPT = `I want to organize a messy Google Drive folder: [Insert Folder Path, e.g., My Drive / Old_Stuff_TEST].

STRICT RULE: PLAN-ONLY MODE
Do NOT move, rename, modify, share, or delete any file yet.

Follow these 4 steps and stop:
1. Audit: List every accessible file in the folder. Read metadata and extractable text inside PDFs/Docs (especially vague names like scan0042.pdf, Untitled, or invoice (5).pdf) to figure out what each file is.
2. Folder Structure: Propose up to 7 top-level folders (for example: 01_Finance, 02_Projects, 03_Clients, 04_Legal, 05_Media, 06_Personal, 07_Archive) matched to the actual files you found.
3. Duplicate Check: Flag likely duplicates by matching names, file sizes, or content summaries. Label each one "REVIEW: DO NOT DELETE".
4. Migration Table: Output a table with these columns:
   - Current File Name
   - Suggested Name (format: YYYY-MM-DD_Category_ShortDescription.ext)
   - Target Folder
   - Confidence (High / Medium / Low, explaining why any item is Low)

Stop after the table and wait for my approval.`;

const REFINE_PROMPT = `Revise the plan below (still do NOT move, rename, or delete anything):
- Place any [2024 tax or invoice] files inside [01_Finance/2024].
- Route every "Low" confidence file into [00_To_Review] instead of guessing a folder.
- Output the updated migration table and note any files you cannot edit because of ownership or connector limits.`;

const EXECUTION_PROMPT = `I approve the revised plan ONLY for my backup copy inside [My Drive / Old_Stuff_TEST].
Create the folders and apply approved renames/moves step by step.
NEVER delete or trash any file. Move suspected duplicates into [00_To_Review/Duplicates].
When finished, return an audit log showing:
- Count of moved and renamed files
- Skipped files with exact error or permission reasons
- Final folder summary`;

const DUPLICATE_CHECK_PROMPT = `Review the suspected duplicates listed inside [00_To_Review/Duplicates] (read-only; do NOT delete anything).
Compare file dates, byte sizes, and readable content.
Output a table marking each pair as:
- Identical content (safe candidate for me to delete manually)
- Updated version (keep newest, verify older copy)
- Different files sharing a similar name (do not delete)
Explain any unreadable or scanned files honestly as "Needs manual check".`;

const APPS_SCRIPT_HELPER_PROMPT = `Turn the approved migration table above into a Google Apps Script with DRY_RUN = true enabled by default.
Rules:
- Operate strictly inside a single target folder ID constant I paste in.
- Log every proposed rename and folder move with Logger.log before modifying anything.
- Never call setTrashed(true) or delete any file.
- Catch permission errors per file and log the file name plus exact error message.
Finish with 3 short steps explaining how to paste and run it inside script.google.com.`;

const GCLOUD_ENABLE_DRIVEMCP = `gcloud services enable drivemcp.googleapis.com --project=PROJECT_ID`;

export default function OrganizeGoogleDriveWithClaudeArticle() {
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Organize Google Drive With Claude Safely Using Plan-Only Mode',
    step: [
      {
        '@type': 'HowToStep',
        name: 'Duplicate a Small Test Folder Inside My Drive',
        text: 'Copy 50 to 100 files into a backup folder such as My Drive / Old_Stuff_TEST so original files stay untouched while testing.',
      },
      {
        '@type': 'HowToStep',
        name: 'Run the Plan-Only Audit Prompt',
        text: 'Tell Claude not to move, rename, or delete anything yet, and ask for up to 7 proposed folders, duplicate flags, and a full migration table.',
      },
      {
        '@type': 'HowToStep',
        name: 'Review Low-Confidence Files and Refine',
        text: 'Move scanned or ambiguous files into 00_To_Review and confirm any folder rules before executing changes.',
      },
      {
        '@type': 'HowToStep',
        name: 'Apply Safely (Manually, Dry-Run Script, or Write-Scoped MCP)',
        text: 'Because Anthropic’s built-in connector only edits files Claude created, apply approved changes to legacy uploads manually, via a dry-run Google Apps Script, or via a write-scoped MCP server on your backup copy first.',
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
          Claude can read messy Google Drive folders, inspect text inside PDFs like <code>scan0042.pdf</code>, spot likely duplicates, and draft a clean migration table in minutes. Start in <strong>Plan-Only Mode</strong>, because Anthropic&apos;s built-in Google Drive connector can only move, share, or trash <strong>files that Claude created itself</strong>. To reorganize older uploads you added manually, follow Claude&apos;s approved table by hand, generate a dry-run Google Apps Script, or connect a write-scoped Google Drive MCP server (such as Google&apos;s official remote endpoint at <code>drivemcp.googleapis.com/mcp/v1</code>) on a backup copy inside <strong>My Drive</strong>.
        </p>
      </div>

      {/* Opening */}
      <section className="space-y-4">
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Every freelancer, founder, and office worker ends up with one dumping-ground folder labeled <code>Old stuff</code> packed with <code>invoice (5).pdf</code>, <code>final_v3_NEW.doc</code>, and <code>scan0042.pdf</code>. Sorting a hundred mystery files by hand eats an entire Sunday afternoon.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Social-media clips make it sound like Claude rearranges your whole Drive in one prompt, skipping the permission rule that stops most people on step two. Below is the honest split between Claude&apos;s native connector, Google&apos;s official remote MCP server, OAuth scopes, Shared Drive errors, and a copy-paste workflow that protects your files before anything moves.
        </p>
      </section>

      <KeyTakeaways
        points={[
          'Never ask an AI to delete files directly. Route suspected duplicates to 00_To_Review/Duplicates and confirm by hand.',
          'Anthropic’s native Google Drive connector can read your files, yet moving, sharing, or trashing is limited to files Claude created itself.',
          'Google’s official remote Drive MCP lives at https://drivemcp.googleapis.com/mcp/v1 (Streamable HTTP + OAuth 2.0) and inherits your own Drive access rights.',
          'Google Shared Drives require supportsAllDrives=true in API calls and frequently block automated parentId moves even for Managers.',
          'Google Drive Trash retains deleted files for 30 days, and you can revoke leftover OAuth tokens anytime at myaccount.google.com/permissions.',
        ]}
      />

      {/* Hero Visual */}
      <figure className="my-6 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#FAF8F2] shadow-xs">
        <picture>
          <source srcSet="/images/guides/organize-google-drive-with-claude.webp" type="image/webp" />
          <img
            src="/images/guides/organize-google-drive-with-claude.jpg"
            alt="Editorial illustration showing messy unlabeled files moving through a plan-first AI checklist into neat color-coded folders"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          Safe cleanup flow: audit messy files into a plan-only checklist first, review low-confidence items, then sort into color-coded folders.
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
          <li><a href="#connector-vs-mcp" className="hover:underline">Native connector vs. Drive MCP options</a></li>
          <li><a href="#oauth-scopes" className="hover:underline">OAuth scopes explained simply</a></li>
          <li><a href="#safety-checklist" className="hover:underline">Safety checklist before starting</a></li>
          <li><a href="#plan-first-workflow" className="hover:underline">Plan-first prompts (copy &amp; paste)</a></li>
          <li><a href="#example-output" className="hover:underline">Sample migration table output</a></li>
          <li><a href="#folder-taxonomy" className="hover:underline">7-folder starter layout</a></li>
          <li><a href="#apps-script" className="hover:underline">No-MCP option: dry-run Apps Script</a></li>
          <li><a href="#rollback" className="hover:underline">Troubleshooting &amp; rollback recovery</a></li>
          <li><a href="#faq" className="hover:underline">FAQ</a></li>
        </ol>
      </nav>

      {/* 1. Connector vs MCP */}
      <section id="connector-vs-mcp" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. Native connector vs. Google remote MCP vs. custom MCP
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Per{' '}
          <a
            href="https://support.claude.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            Anthropic&apos;s Google Drive connector documentation
          </a>
          , Claude can search, read, create, and list file revisions across your accessible Drive, and outside Auto mode it prompts for approval before write actions. Moving, sharing, and trashing pre-existing user uploads are restricted to files Claude created itself.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[660px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Connection method</th>
                <th className="p-3.5 font-bold">Read &amp; audit</th>
                <th className="p-3.5 font-bold">Modify older user uploads</th>
                <th className="p-3.5 font-bold">Shared Drive catch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Built-in Claude Drive connector</td>
                <td className="p-3.5">Yes</td>
                <td className="p-3.5">No: moving, sharing, and trashing apply only to files Claude created</td>
                <td className="p-3.5">Manual action needed in Drive UI</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">
                  Google official remote MCP (<code>drivemcp.googleapis.com/mcp/v1</code>)
                </td>
                <td className="p-3.5">Yes (Streamable HTTP + OAuth 2.0)</td>
                <td className="p-3.5">Governed by granted OAuth scopes and user permissions</td>
                <td className="p-3.5">Requires Workspace admin / Cloud project setup</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Custom or open-source Drive MCP</td>
                <td className="p-3.5">Yes</td>
                <td className="p-3.5">Possible with write scopes; test on a backup copy first</td>
                <td className="p-3.5">Must pass <code>supportsAllDrives=true</code>; org rules still block some moves</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[var(--text-dark)]">Plan-only audit + manual / Apps Script</td>
                <td className="p-3.5">Yes</td>
                <td className="p-3.5">Safe: you review every move or preview with <code>DRY_RUN = true</code></td>
                <td className="p-3.5">Cleanest path on Workspace accounts</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          Administrators configuring Google&apos;s official remote endpoint inside Google Cloud must create an OAuth 2.0 client and enable the service (see{' '}
          <a
            href="https://modelcontextprotocol.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            Model Context Protocol docs
          </a>{' '}
          and{' '}
          <a
            href="https://developers.google.com/workspace/drive/api/guides/about-sdk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            Google Drive API docs
          </a>
          ):
        </p>
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Admin Setup: Enable Google Remote Drive MCP Service
            </span>
            <CopyCommandButton text={GCLOUD_ENABLE_DRIVEMCP} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{GCLOUD_ENABLE_DRIVEMCP}</code>
          </pre>
        </div>
      </section>

      {/* 2. OAuth Scopes */}
      <section id="oauth-scopes" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. Google OAuth scopes explained in plain English
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          When you connect an AI app or custom MCP server, Google asks you to approve an{' '}
          <a
            href="https://developers.google.com/workspace/drive/api/guides/api-specific-auth"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            OAuth scope
          </a>
          . Three names show up most often:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li><code>drive.readonly</code>: Lets the app read and search files without changing anything. Ideal for auditing messy folders.</li>
          <li><code>drive.file</code>: Per-file access. The app can create, edit, move, or trash only files it created or files you explicitly opened through it. That rule explains why older uploads cannot be rearranged automatically.</li>
          <li><code>drive</code>: Full read/write access across Drive. Powerful, so reserve it only for trusted tools or your own tested scripts and revoke access once finished.</li>
        </ul>
      </section>

      {/* 3. Safety Checklist */}
      <section id="safety-checklist" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. Safety checklist before running a single prompt
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[var(--text-muted)]">
          <li>Duplicate your target folder first (for example, <code>My Drive / Old_Stuff_TEST</code>) so original files stay untouched while testing.</li>
          <li>Limit your first run to 50 to 100 files inside <strong>My Drive</strong>. Skip testing directly on a 1,000-file team Shared Drive.</li>
          <li>Exclude sensitive documents (passwords, private API keys, government ID scans, confidential client NDAs) unless your paid workspace agreement explicitly permits processing them.</li>
        </ul>
      </section>

      {/* 4. Plan-First Prompts */}
      <section id="plan-first-workflow" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. Plan-first prompts (copy and paste in order)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          In Claude web or Desktop, connect Google Drive under <strong>Settings &gt; Connectors</strong> (keep approval prompts on so nothing writes silently), then run these prompts one step at a time:
        </p>

        <div className="space-y-4">
          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
            <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
              <span className="text-[11px] font-mono font-semibold text-slate-300">
                Prompt 1: Plan-Only Audit (Always First)
              </span>
              <CopyCommandButton text={PLAN_ONLY_PROMPT} label="Copy" />
            </div>
            <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
              <code>{PLAN_ONLY_PROMPT}</code>
            </pre>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
            <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
              <span className="text-[11px] font-mono font-semibold text-slate-300">
                Prompt 2: Refine Rules Before Approval
              </span>
              <CopyCommandButton text={REFINE_PROMPT} label="Copy" />
            </div>
            <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
              <code>{REFINE_PROMPT}</code>
            </pre>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
            <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
              <span className="text-[11px] font-mono font-semibold text-slate-300">
                Prompt 3: Execute on Backup Copy (Write-Scoped MCP Only)
              </span>
              <CopyCommandButton text={EXECUTION_PROMPT} label="Copy" />
            </div>
            <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
              <code>{EXECUTION_PROMPT}</code>
            </pre>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
            <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
              <span className="text-[11px] font-mono font-semibold text-slate-300">
                Prompt 4: Verify Duplicates Read-Only Before Deleting Manually
              </span>
              <CopyCommandButton text={DUPLICATE_CHECK_PROMPT} label="Copy" />
            </div>
            <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
              <code>{DUPLICATE_CHECK_PROMPT}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* 5. Example Output Table */}
      <section id="example-output" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. What a clean migration table looks like (illustrative example)
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[660px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3 font-bold">Current name</th>
                <th className="p-3 font-bold">Suggested name</th>
                <th className="p-3 font-bold">Target folder</th>
                <th className="p-3 font-bold">Confidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr>
                <td className="p-3 font-mono text-xs text-[var(--text-dark)]">invoice (5).pdf</td>
                <td className="p-3 font-mono text-xs">2026-03-14_Acme_Invoice_402.pdf</td>
                <td className="p-3 font-mono text-xs">01_Finance/2026</td>
                <td className="p-3 text-[#065F46] font-semibold">High</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-xs text-[var(--text-dark)]">invoice (5) copy.pdf</td>
                <td className="p-3 font-mono text-xs">REVIEW: DO NOT DELETE</td>
                <td className="p-3 font-mono text-xs">00_To_Review/Duplicates</td>
                <td className="p-3 text-[#B45309] font-semibold">Medium (same size)</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-xs text-[var(--text-dark)]">scan0042.pdf</td>
                <td className="p-3 font-mono text-xs">Needs OCR / manual check</td>
                <td className="p-3 font-mono text-xs">00_To_Review</td>
                <td className="p-3 text-[#991B1B] font-semibold">Low (image-only scan)</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-xs text-[var(--text-dark)]">contract_final_FINAL.pdf</td>
                <td className="p-3 font-mono text-xs">2026-02-08_ClientA_MSA_Signed.pdf</td>
                <td className="p-3 font-mono text-xs">04_Legal</td>
                <td className="p-3 text-[#065F46] font-semibold">High</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          For freelancers keeping client assets and invoices neat long term, pair this Drive layout with our{' '}
          <Link href="/blog/client-onboarding-system/" className="text-[var(--purple-main)] font-semibold hover:underline">
            client onboarding system
          </Link>{' '}
          and{' '}
          <Link href="/blog/track-freelance-income-expenses-notion/" className="text-[var(--purple-main)] font-semibold hover:underline">
            Notion freelance income and expense tracker
          </Link>
          .
        </p>
      </section>

      {/* 6. 7-Folder Layout */}
      <section id="folder-taxonomy" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. Seven-folder starter layout
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-[var(--border-color)] bg-white shadow-xs">
          <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[580px]">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] text-[var(--text-dark)]">
              <tr>
                <th className="p-3.5 font-bold">Folder</th>
                <th className="p-3.5 font-bold">Contents</th>
                <th className="p-3.5 font-bold">Naming pattern</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-muted)]">
              <tr><td className="p-3 font-mono text-[var(--text-dark)]">01_Finance</td><td className="p-3">Invoices, receipts, bank exports, tax forms</td><td className="p-3 font-mono text-xs">2026-03-14_Acme_Invoice_402.pdf</td></tr>
              <tr><td className="p-3 font-mono text-[var(--text-dark)]">02_Projects</td><td className="p-3">Active drafts, specs, checklists</td><td className="p-3 font-mono text-xs">2026-04-02_SiteRedesign_Brief.docx</td></tr>
              <tr><td className="p-3 font-mono text-[var(--text-dark)]">03_Clients</td><td className="p-3">Deliverables, proposals, meeting notes</td><td className="p-3 font-mono text-xs">2026-02-19_ClientA_Proposal_v2.pdf</td></tr>
              <tr><td className="p-3 font-mono text-[var(--text-dark)]">04_Legal</td><td className="p-3">NDAs, leases, contracts, warranties</td><td className="p-3 font-mono text-xs">2026-03-14_Home_Lease_Signed.pdf</td></tr>
              <tr><td className="p-3 font-mono text-[var(--text-dark)]">05_Media</td><td className="p-3">Source photos, raw video, graphics</td><td className="p-3 font-mono text-xs">2026-05-01_ProductShoot_Hero.png</td></tr>
              <tr><td className="p-3 font-mono text-[var(--text-dark)]">06_Personal</td><td className="p-3">Travel bookings, medical, study</td><td className="p-3 font-mono text-xs">2026-06-11_Flight_Receipt.pdf</td></tr>
              <tr><td className="p-3 font-mono text-[var(--text-dark)]">07_Archive</td><td className="p-3">Past calendar years and zip backups</td><td className="p-3 font-mono text-xs">2023_OldStuff_Backup.zip</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          Keep <code>00_To_Review</code> at the top as a temporary holding bin for unreadable scans and suspected duplicates.
        </p>
      </section>

      {/* 7. Apps Script */}
      <section id="apps-script" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          7. No MCP? Generate a dry-run Google Apps Script
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          If you skip setting up a custom MCP server, paste this follow-up prompt so Claude turns your approved table into a Google Apps Script you can preview inside{' '}
          <a
            href="https://script.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--purple-main)] font-semibold hover:underline"
          >
            script.google.com
          </a>
          . Leaving <code>DRY_RUN = true</code> prints every planned rename and move in the execution log before changing a single file.
        </p>
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0B0E1A]">
          <div className="flex items-center justify-between px-4 py-2 bg-[#141829] border-b border-white/10">
            <span className="text-[11px] font-mono font-semibold text-slate-300">
              Bonus Prompt: Dry-Run Google Apps Script Generator
            </span>
            <CopyCommandButton text={APPS_SCRIPT_HELPER_PROMPT} label="Copy" />
          </div>
          <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap">
            <code>{APPS_SCRIPT_HELPER_PROMPT}</code>
          </pre>
        </div>
      </section>

      {/* 8. Troubleshooting & Rollback */}
      <section id="rollback" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          8. Troubleshooting errors and rolling back changes
        </h2>
        <Callout type="warning" title="Four common roadblocks and fixes">
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
            <li>
              <strong>Cannot move or rename existing uploads:</strong> Normal for Anthropic&apos;s built-in connector. Use the migration table by hand, run a dry-run Apps Script, or use a write-scoped MCP server on your test copy.
            </li>
            <li>
              <strong>File not found / permission denied in a Shared Drive:</strong> API requests targeting Shared Drives must pass <code>supportsAllDrives=true</code>, and organizational ownership rules still block many automated <code>parentId</code> moves even for Managers.
            </li>
            <li>
              <strong>Rollback within 30 days:</strong> Google Drive keeps trashed items for <strong>30 days</strong> before permanent deletion, and the Activity panel (the <code>i</code> icon in Drive) tracks rename and move history so you can undo mistakes quickly.
            </li>
            <li>
              <strong>Revoking leftover access:</strong> Once cleanup wraps up, visit{' '}
              <a
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--purple-main)] font-semibold hover:underline"
              >
                myaccount.google.com/permissions
              </a>{' '}
              and remove any third-party MCP or script permissions you no longer need.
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
          <Link href="/blog/freellmapi-setup-guide-truth/" className="text-[var(--purple-main)] hover:underline">
            FreeLLMAPI setup and reality check
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/chatgpt-photo-editing-slash-codes/" className="text-[var(--purple-main)] hover:underline">
            ChatGPT photo editing slash codes
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/blog/browser-use-explained/" className="text-[var(--purple-main)] hover:underline">
            browser-use AI automation guide
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/topics/ai-agents/" className="text-[var(--purple-main)] hover:underline">
            AI Agents &amp; Task Workflows hub
          </Link>
          <span className="text-slate-300">|</span>
          <Link href="/tools/claude/" className="text-[var(--purple-main)] hover:underline">
            Claude review and plans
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
              question: 'Can Claude move and rename existing files in Google Drive automatically?',
              answer:
                'With Anthropic’s built-in Google Drive connector, Claude can only move, share, or trash files that it created itself. Pre-existing user uploads need manual sorting from Claude’s plan table, a dry-run Google Apps Script, or a write-scoped Google Drive MCP server tested on a backup copy.',
            },
            {
              question: 'What is Google’s official remote Drive MCP URL?',
              answer:
                'Google hosts its official remote Drive MCP endpoint at https://drivemcp.googleapis.com/mcp/v1 using Streamable HTTP and OAuth 2.0. Workspace admins or developers enable it inside a Google Cloud project via gcloud services enable drivemcp.googleapis.com --project=PROJECT_ID.',
            },
            {
              question: 'Why does moving files fail inside a Google Workspace Shared Drive?',
              answer:
                'Shared Drives require supportsAllDrives=true on API calls and enforce stricter organizational ownership and parentId permission rules. Even Manager roles often hit permission errors during automated moves.',
            },
            {
              question: 'Should I let Claude delete duplicate files automatically?',
              answer:
                'No. Route suspected duplicates to 00_To_Review/Duplicates and inspect dates, byte sizes, and content summaries before deleting anything yourself.',
            },
            {
              question: 'Can I recover files if a script puts them in Trash by mistake?',
              answer:
                'Yes for 30 days. Google Drive retains trashed files for 30 days before permanent deletion, and the Activity panel logs recent renames and moves. Even so, test inside a backup folder first.',
            },
            {
              question: 'Can Claude read scanned PDFs like scan0042.pdf?',
              answer:
                'Only when the PDF contains selectable text or OCR has already run. Image-only scans should stay marked as Low confidence inside 00_To_Review instead of letting the model guess a name.',
            },
          ]}
        />
      </section>

      {/* Bottom line */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-navy)] text-white space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
          Where to start safely
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Let Claude handle the tedious reading, naming, and folder design while you stay in charge of moving and deleting. Duplicate one small folder inside My Drive, run Prompt 1 in Plan-Only Mode, and revoke extra OAuth permissions when you wrap up.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://support.claude.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--primary-yellow)] hover:bg-[var(--primary-yellow-hover)] text-[var(--text-dark)] font-bold text-xs sm:text-sm transition-colors"
          >
            <span>Claude Support Docs</span>
          </a>
          <a
            href="https://developers.google.com/workspace/drive/api/guides/about-sdk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>Google Drive API Docs</span>
          </a>
          <a
            href="https://modelcontextprotocol.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm transition-colors"
          >
            <span>Official MCP Docs</span>
          </a>
        </div>
      </section>

      <AuthorBox />
    </div>
  );
}
