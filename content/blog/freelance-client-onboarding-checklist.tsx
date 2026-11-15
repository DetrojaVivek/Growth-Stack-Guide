import React from 'react';
import Link from 'next/link';
import type { BlogPostMeta } from '@/lib/types';
import KeyTakeaways from '@/components/KeyTakeaways';
import FrameworkBox from '@/components/FrameworkBox';
import ChecklistBlock from '@/components/ChecklistBlock';
import DecisionTree from '@/components/DecisionTree';
import Callout from '@/components/Callout';
import ProductRecommendation from '@/components/ProductRecommendation';
import FAQ from '@/components/FAQ';
import AuthorBox from '@/components/AuthorBox';
import {
  ClipboardCheck,
  FileCheck2,
  Lock,
  Mail,
  Calendar,
  Layers,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Send,
  FolderOpen,
} from 'lucide-react';

export const meta: BlogPostMeta = {
  slug: 'freelance-client-onboarding-checklist',
  title: 'Free Freelance Client Onboarding Checklist and Templates',
  description:
    'A practical, copyable client onboarding system for freelancers: intake questionnaire, welcome email, asset checklist, access tracker, and kickoff agenda.',
  date: '2026-11-15',
  updatedAt: '2026-11-15',
  author: 'Vivek',
  category: 'freelancer-systems',
  tags: [
    'client-onboarding',
    'onboarding-checklist',
    'freelance-contracts',
    'client-intake',
    'freelance-ops',
    'kickoff-meeting',
    'freelancer-systems',
  ],
  targetAudience: 'both',
  problemSolved:
    'Starting freelance projects without signed scope, clear approvers, or payment confirmation leads to dropped assets, scope creep, and payment disputes.',
  intentLevel: 'implementation',
  depthLevel: 5,
  originalValueElements: ['checklist', 'framework', 'decision-tree', 'practical-example'],
  qualityScore: 99,
  featuredImage: '/images/guides/freelance-client-onboarding-checklist.jpg',
  readingTime: 13,
  contentType: 'blog',
  relatedProducts: ['client-kickoff-kit', 'client-pulse'],
  relatedResources: ['ai-creator-productivity-kit', 'solopreneur-weekly-review-checklist'],
};

export default function FreelanceClientOnboardingChecklistArticle() {
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    dateModified: meta.updatedAt,
    author: { '@type': 'Person', name: 'Vivek' },
    publisher: {
      '@type': 'Organization',
      name: 'Growth Stack Guide',
      url: 'https://growthstackguide.com',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://growthstackguide.com/blog/${meta.slug}/`,
    },
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Onboard a New Freelance Client Step-by-Step',
    description:
      'A structured 10-step client onboarding process for solo freelancers and independent contractors, from contract execution to project kickoff.',
    totalTime: 'PT30M',
    estimatedCost: {
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: '0',
    },
    step: [
      {
        '@type': 'HowToStep',
        name: 'Step 1: Confirm Project Fit & Goals',
        text: 'Restate the client objective, confirm deliverables, and ensure alignment with your service scope.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-1`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 2: Finalize Scope & Written Agreement',
        text: 'Execute a written statement of work outlining exact deliverables, exclusions, revisions, and payment terms.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-2`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 3: Confirm Payment Terms & Billing Contacts',
        text: 'Record the billing contact, confirm invoice due dates, and verify initial deposits or start conditions.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-3`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 4: Identify Decision-Makers & Final Approvers',
        text: 'Establish who has final approval authority and who will consolidate team feedback.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-4`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 5: Send Tailored Client Intake Questionnaire',
        text: 'Send a focused questionnaire requesting project background, audience context, and success criteria.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-5`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 6: Collect Brand Files & Core Assets',
        text: 'Request only the files, guidelines, and content required for the active deliverables.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-6`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 7: Request & Verify Secure Account Access',
        text: 'Obtain named-user access using least-privilege permissions and password managers instead of plain email.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-7`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 8: Agree on Communication & Review Cadence',
        text: 'Set realistic response expectations, update frequency, and guidelines for revision requests.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-8`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 9: Set Up Clean Project Workspace',
        text: 'Organize project folders, enter milestone deadlines, and prepare initial deliverable drafts.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-9`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 10: Run Kickoff Meeting & Verify Readiness',
        text: 'Host a focused 20-minute kickoff, recap decisions in writing, and confirm that all start conditions are met.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-10`,
      },
    ],
  };

  return (
    <div className="space-y-8 text-left leading-relaxed text-[var(--text-dark)]">
      {/* 1. Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* 2. Quick Answer Box (Position Zero / GEO Target) */}
      <div className="p-5 rounded-2xl bg-[#F8F9FD] border-2 border-[var(--purple-main)]/30 text-xs sm:text-sm">
        <strong className="text-[var(--purple-main)] uppercase tracking-wider block font-extrabold text-[11px] mb-1">
          Quick Answer: What to Confirm Before Starting Any Client Project
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          Freelance client onboarding is the structured alignment process that moves a project from verbal agreement to active delivery. Before starting billable work, verify four non-negotiable pillars: a written statement of work with explicit exclusions, agreed payment terms (including initial deposits or billing milestones), designated decision-makers who consolidate feedback, and secure access to required assets and platforms.
        </p>
      </div>

      {/* 3. Key Takeaways */}
      <KeyTakeaways
        points={[
          'Never begin delivery work on a verbal agreement: document deliverables, review rounds, and payment terms in a written Statement of Work (SOW).',
          'Identify the single final approver early: working with multiple stakeholders without a consolidated decision-maker is the leading cause of unpaid revision loops.',
          'Never share or accept passwords in plain text over email or Slack: use named-user invitations or a secure password manager with least-privilege permissions.',
          'US Form W-9 is requested by clients who need your taxpayer identification number for applicable IRS information reporting; it is not a universal form required for every engagement.',
          'Use a 3-state readiness gate (Ready / Waiting / Blocked) so you and your client always know whether milestones are unblocked or delayed by missing inputs.',
        ]}
      />

      {/* 4. Featured Visual (Figure 1: Core System Overview) */}
      <figure className="my-8 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#0F172A] shadow-xs">
        <picture>
          <source srcSet="/images/guides/freelance-client-onboarding-checklist.webp" type="image/webp" />
          <img
            src="/images/guides/freelance-client-onboarding-checklist.jpg"
            alt="Freelance client onboarding checklist and template pack: agreement, intake, assets, access, and kickoff roadmap"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3.5 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          Figure 1: The Master Freelance Client Onboarding Architecture — Standardizing agreement, intake, access, and kickoff.
        </figcaption>
      </figure>

      {/* Section 1: What is Onboarding */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. What Is Client Onboarding for Freelancers?
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Every freelancer recognizes this scenario: a prospect emails you and says, &ldquo;Looks great, let&rsquo;s get started Monday!&rdquo;
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          You open your laptop on Monday morning, ready to create deliverables. But suddenly you hit friction: You don&rsquo;t have the vector logo files. You don&rsquo;t know who signs off on creative drafts. You aren&rsquo;t sure where to send the initial invoice. And you don&rsquo;t have logins to their staging environment.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Instead of doing high-value creative or technical work, you spend five days chasing down passwords, clarifying scope, and waiting on emails. That delay is not bad luck; it is a lack of an <strong>onboarding system</strong>.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          <strong>Client onboarding</strong> is the structured transition period between an accepted proposal and active deliverable execution. Its purpose is simple: align expectations, collect essential inputs, establish communication boundaries, and confirm that all contractual start conditions have been satisfied before billable clock starts.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)] shadow-xs">
            <h3 className="font-heading font-bold text-sm text-[var(--text-dark)] mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Client Acquisition (Before Onboarding)
            </h3>
            <ul className="space-y-1 text-xs text-[var(--text-muted)]">
              <li>• Inbound lead qualification and discovery calls</li>
              <li>• Reviewing client portfolio samples and project fit</li>
              <li>• Delivering the custom proposal and price quote</li>
              <li>• Negotiating commercial terms and milestones</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)] shadow-xs">
            <h3 className="font-heading font-bold text-sm text-[var(--text-dark)] mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              Client Onboarding (The Bridge to Delivery)
            </h3>
            <ul className="space-y-1 text-xs text-[var(--text-muted)]">
              <li>• Executing the signed agreement &amp; billing terms</li>
              <li>• Sending the project intake questionnaire</li>
              <li>• Collecting brand files, copy, and secure platform access</li>
              <li>• Conducting the 20-minute alignment kickoff meeting</li>
            </ul>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-muted)] pt-2">
          If you want to centralize these client assets in a shareable Notion workspace, review our companion guide on{' '}
          <Link href="/blog/client-onboarding-system/" className="text-[var(--purple-main)] font-semibold underline hover:text-[var(--purple-dark)]">
            building an automated Notion client portal
          </Link>{' '}
          and our tutorial on{' '}
          <Link href="/blog/free-notion-crm-for-freelancers/" className="text-[var(--purple-main)] font-semibold underline hover:text-[var(--purple-dark)]">
            setting up a free freelance Notion CRM
          </Link>.
        </p>
      </section>

      {/* Section 2: The 10-Step Workflow */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. The 10-Step Freelance Client Onboarding Workflow
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Follow this 10-step sequence with every new client. While some administrative steps occur concurrently, keeping them organized into four distinct phases protects your schedule and prevents unpaid scope creep:
        </p>

        {/* Figure 2: Process Roadmap */}
        <figure className="my-8 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#0F172A] shadow-xs">
          <picture>
            <source srcSet="/images/guides/freelance-client-onboarding-process.webp" type="image/webp" />
            <img
              src="/images/guides/freelance-client-onboarding-process.jpg"
              alt="The 10-step freelance client onboarding roadmap from agreement to kickoff"
              width={1200}
              height={675}
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </picture>
          <figcaption className="p-3.5 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
            Figure 2: The 10-Step Freelance Client Onboarding Process — Structured into 4 operational phases.
          </figcaption>
        </figure>

        {/* Step 1 */}
        <div id="step-1" className="space-y-2 pt-2">
          <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)] text-xs font-bold flex items-center justify-center">1</span>
            Step 1: Confirm Project Fit and Agreed Outcome
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Before exchanging contracts, restate the core business problem in writing. What does a successful deliverable achieve for the client? Confirm that the timeline matches your capacity and that the deliverable directly aligns with your agreed service tier.
          </p>
        </div>

        {/* Step 2 */}
        <div id="step-2" className="space-y-2 pt-2">
          <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)] text-xs font-bold flex items-center justify-center">2</span>
            Step 2: Finalize Scope and Written Agreement
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Every paid engagement requires a written agreement or Statement of Work (SOW). A checklist is an operational tool, not a substitute for legal protection. Ensure your agreement defines:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[var(--text-dark)]">
            <li><strong>Exact Deliverables:</strong> Format, specifications, and volume (e.g. &ldquo;Three 1,500-word blog posts&rdquo; rather than &ldquo;content marketing support&rdquo;).</li>
            <li><strong>Explicit Exclusions:</strong> What is specifically <em>not</em> included (e.g. ad spend management, custom photography licensing, backend hosting costs).</li>
            <li><strong>Revision Boundaries:</strong> Number of review rounds included (standard: 2 rounds of consolidated feedback) and hourly rates for out-of-scope revisions.</li>
            <li><strong>Change-Order Clause:</strong> How scope additions are quoted and approved before work begins.</li>
          </ul>
        </div>

        {/* Step 3 */}
        <div id="step-3" className="space-y-2 pt-2">
          <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)] text-xs font-bold flex items-center justify-center">3</span>
            Step 3: Confirm Payment and Billing Arrangements
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Confirm invoice recipients, billing addresses, and accepted payment methods (ACH, Stripe, wire transfer). If your agreement stipulates an upfront deposit (e.g. 50% upon signing), ensure the funds clear before commencing delivery work. If you run into payment delays down the line, reference our proven{' '}
            <Link href="/blog/freelance-overdue-invoice-email-scripts/" className="text-[var(--purple-main)] font-semibold underline hover:text-[var(--purple-dark)]">
              freelance overdue invoice email scripts
            </Link>.
          </p>

          <Callout
            type="tip"
            title="US Tax Documentation Note (IRS Form W-9)"
            content="If your client is a US business paying you $600 or more in a calendar year, their finance department will typically request IRS Form W-9 to obtain your correct Taxpayer Identification Number (TIN or SSN) for end-of-year 1099-NEC information reporting. Have a current, signed W-9 PDF ready to supply upon request, but note that not every client requires it immediately. (Official IRS reference: irs.gov/forms-pubs/about-form-w-9)."
          />
        </div>

        {/* Step 4 */}
        <div id="step-4" className="space-y-2 pt-2">
          <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)] text-xs font-bold flex items-center justify-center">4</span>
            Step 4: Identify the People and Decision-Makers
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Establish the single point of contact responsible for consolidating team notes and issuing final deliverable approvals. When multiple stakeholders give contradictory feedback over email, delivery stalls. Demand a single consolidated feedback source.
          </p>
        </div>

        {/* Step 5 */}
        <div id="step-5" className="space-y-2 pt-2">
          <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)] text-xs font-bold flex items-center justify-center">5</span>
            Step 5: Send the Client Intake Questionnaire
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Dispatch a focused intake questionnaire. Ask only questions that directly shape deliverable execution: target audience demographics, competitors, stylistic preferences, and success criteria. (Copy the exact questionnaire template in Section 4 below).
          </p>
        </div>

        {/* Step 6 */}
        <div id="step-6" className="space-y-2 pt-2">
          <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)] text-xs font-bold flex items-center justify-center">6</span>
            Step 6: Collect Files, Content, and Brand Assets
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Provide a dedicated Google Drive, Dropbox, or Notion folder for file uploads. Specify required formats up front (e.g., SVG/EPS vector logos, raw uncompressed product imagery, commercial font licenses).
          </p>
        </div>

        {/* Step 7 */}
        <div id="step-7" className="space-y-2 pt-2">
          <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)] text-xs font-bold flex items-center justify-center">7</span>
            Step 7: Request and Verify Account Access Safely
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Never ask clients to email passwords or text multifactor authentication (MFA) codes. Request individual named-user invitations (e.g. adding your professional email to Google Analytics, Shopify, or GitHub). If direct credentials are unavoidable, use a secure password manager like 1Password, Bitwarden, or Dashlane with least-privilege permissions.
          </p>
        </div>

        {/* Step 8 */}
        <div id="step-8" className="space-y-2 pt-2">
          <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)] text-xs font-bold flex items-center justify-center">8</span>
            Step 8: Agree on Communication and Feedback Channels
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Establish healthy communication rules: specify primary channels (email or Slack), standard office hours (e.g., Monday–Friday, 9:00 AM – 5:00 PM EST), realistic response windows (within 24 business hours), and the format for submitting review markups.
          </p>
        </div>

        {/* Step 9 */}
        <div id="step-9" className="space-y-2 pt-2">
          <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)] text-xs font-bold flex items-center justify-center">9</span>
            Step 9: Set Up the Project Workspace and Delivery Timeline
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Initialize your internal project tracker. Log milestone delivery targets, draft due dates, and schedule client review windows. For an organized financial and task setup, see{' '}
            <Link href="/blog/track-freelance-income-expenses-notion/" className="text-[var(--purple-main)] font-semibold underline hover:text-[var(--purple-dark)]">
              our Notion system to track freelance finances and projects
            </Link>.
          </p>
        </div>

        {/* Step 10 */}
        <div id="step-10" className="space-y-2 pt-2">
          <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[var(--purple-light)] text-[var(--purple-main)] text-xs font-bold flex items-center justify-center">10</span>
            Step 10: Run the Kickoff Meeting and Confirm Readiness
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Host a focused 20-minute kickoff call. Review open dependencies, confirm next milestones, answer outstanding questions, and send a concise written recap within two hours of meeting conclusion.
          </p>
        </div>
      </section>

      {/* Section 3: Master Checklist */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. The Master Freelancer Client Onboarding Checklist
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Use this interactive master checklist for every client project. Check off items as they clear to ensure zero dropped dependencies:
        </p>

        {/* Interactive ChecklistBlock */}
        <ChecklistBlock
          title="Master Freelance Client Onboarding Checklist"
          items={[
            {
              text: 'Phase A: Agreement & Payment Signed',
              description: 'Signed Statement of Work (SOW), agreed payment schedule, billing contact email, and upfront deposit cleared.',
            },
            {
              text: 'Phase B: Key Contacts & Responsibilities Recorded',
              description: 'Primary day-to-day contact identified, final sign-off approver designated, and billing recipient logged.',
            },
            {
              text: 'Phase C: Client Intake Questionnaire Completed',
              description: 'Target audience defined, core project objectives restated, reference benchmarks supplied, and style parameters set.',
            },
            {
              text: 'Phase D: Core Assets & Brand Materials Received',
              description: 'Vector logo files, commercial font licenses, brand style guides, and baseline copy stored in project folder.',
            },
            {
              text: 'Phase E: Secure Platform Access Tested & Verified',
              description: 'Named-user invites accepted for CMS, analytics, or repos; credentials verified via password manager with least-privilege roles.',
            },
            {
              text: 'Phase F: Communication & Review Rules Established',
              description: 'Primary messaging channel confirmed, 24-hr response window agreed, and 2-round consolidated revision policy set.',
            },
            {
              text: 'Phase G: Kickoff Call Conducted & Written Recap Sent',
              description: '20-minute kickoff agenda reviewed, open questions assigned, first milestone deadline locked, and recap emailed.',
            },
          ]}
        />
      </section>

      {/* Section 4: 7 Copyable Templates */}
      <section className="space-y-6">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. Free Client Onboarding Templates You Can Copy
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Copy and paste these seven battle-tested templates directly into your email client, Notion workspace, or Google Docs:
        </p>

        {/* Template 1: Intake Questionnaire */}
        <div className="p-5 rounded-2xl bg-white border border-[var(--border-color)] shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--purple-main)] flex items-center gap-1.5">
              <ClipboardCheck className="w-4 h-4" />
              Template 1: Client Intake Questionnaire
            </span>
            <span className="text-[11px] text-[var(--text-muted)] font-mono">Copyable Text</span>
          </div>
          <div className="p-4 rounded-xl bg-[#FAF8F2] text-xs font-mono text-[var(--text-dark)] space-y-3 overflow-x-auto">
            <p><strong>[CLIENT INTAKE QUESTIONNAIRE]</strong></p>
            <p><strong>1. Organization &amp; Contacts:</strong><br />
            • Business / Brand Name:<br />
            • Primary Day-to-Day Contact (Name &amp; Email):<br />
            • Final Sign-Off Approver (Name &amp; Role):<br />
            • Accounts Payable / Billing Contact (Email):
            </p>
            <p><strong>2. Core Project Objectives:</strong><br />
            • What primary business problem does this project solve?<br />
            • Who is the exact target customer or end user?<br />
            • What does a successful deliverable look like 30 days after launch?
            </p>
            <p><strong>3. Scope &amp; Creative Parameters:</strong><br />
            • What specific deliverables are included in our agreement?<br />
            • Share 2–3 reference examples you admire (and what you like about them):<br />
            • Are there specific styles, phrasing, or approaches we must avoid?
            </p>
            <p><strong>4. Assets &amp; Technical Constraints:</strong><br />
            • Where are your brand files, vector logos, and fonts hosted?<br />
            • What platforms or technical environments will this deliverable touch?<br />
            • Are there strict dependencies or hard calendar deadlines we must respect?
            </p>
          </div>
        </div>

        {/* Template 2: Welcome Email */}
        <div className="p-5 rounded-2xl bg-white border border-[var(--border-color)] shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--purple-main)] flex items-center gap-1.5">
              <Mail className="w-4 h-4" />
              Template 2: New Client Welcome Email
            </span>
            <span className="text-[11px] text-[var(--text-muted)] font-mono">Email Template</span>
          </div>
          <div className="p-4 rounded-xl bg-[#FAF8F2] text-xs font-mono text-[var(--text-dark)] space-y-2 overflow-x-auto">
            <p><strong>Subject:</strong> Welcome aboard — Next steps for [Project Name]</p>
            <p>Hi [Client First Name],</p>
            <p>I&rsquo;m excited to partner with [Company Name] on [Project Name]! To ensure we hit the ground running smoothly, here are our four setup items before kickoff:</p>
            <p>
            1. <strong>Agreement &amp; Invoice:</strong> Please review and sign our SOW here [Link] and confirm initial deposit payment [Link].<br />
            2. <strong>Project Brief Questionnaire:</strong> Complete our short 5-minute intake brief here [Link].<br />
            3. <strong>Brand Assets &amp; Access:</strong> Drop your vector logos, fonts, and guidelines into our shared folder here [Folder Link].<br />
            4. <strong>Kickoff Call:</strong> Pick a 20-minute window that suits you this week via my calendar [Scheduling Link].
            </p>
            <p>Our target date for initial delivery is [Target Date], subject to having initial assets in place. If you have any questions before our call, reply directly to this thread.</p>
            <p>Best regards,<br />[Your Name] | [Your Title / Agency]</p>
          </div>
        </div>

        {/* Template 3: Asset Request Table */}
        <div className="p-5 rounded-2xl bg-white border border-[var(--border-color)] shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--purple-main)] flex items-center gap-1.5">
              <FolderOpen className="w-4 h-4" />
              Template 3: Client File &amp; Asset Request Table
            </span>
            <span className="text-[11px] text-[var(--text-muted)] font-mono">Shared Sheet Format</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] font-bold">
                <tr>
                  <th className="p-2.5">Asset Requested</th>
                  <th className="p-2.5">Exact Format Needed</th>
                  <th className="p-2.5">Responsible Owner</th>
                  <th className="p-2.5">Target Due Date</th>
                  <th className="p-2.5">Current Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-dark)]">
                <tr>
                  <td className="p-2.5">Vector Primary Logo</td>
                  <td className="p-2.5 text-[var(--text-muted)]">.SVG or .EPS transparent</td>
                  <td className="p-2.5">[Client Contact]</td>
                  <td className="p-2.5">[Date]</td>
                  <td className="p-2.5 text-amber-600 font-bold">Pending</td>
                </tr>
                <tr>
                  <td className="p-2.5">Brand Style Guidelines</td>
                  <td className="p-2.5 text-[var(--text-muted)]">PDF / Web guide (HEX codes)</td>
                  <td className="p-2.5">[Client Contact]</td>
                  <td className="p-2.5">[Date]</td>
                  <td className="p-2.5 text-emerald-600 font-bold">Received</td>
                </tr>
                <tr>
                  <td className="p-2.5">Commercial Font Files</td>
                  <td className="p-2.5 text-[var(--text-muted)]">.WOFF2 / .TTF with licenses</td>
                  <td className="p-2.5">[Client Contact]</td>
                  <td className="p-2.5">[Date]</td>
                  <td className="p-2.5 text-amber-600 font-bold">Pending</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Template 4: Access Request Tracker */}
        <div className="p-5 rounded-2xl bg-white border border-[var(--border-color)] shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--purple-main)] flex items-center gap-1.5">
              <Lock className="w-4 h-4" />
              Template 4: Secure Account Access Request Checklist
            </span>
            <span className="text-[11px] text-[var(--text-muted)] font-mono">Security SOP</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] font-bold">
                <tr>
                  <th className="p-2.5">Platform / Tool</th>
                  <th className="p-2.5">Minimum Role Required</th>
                  <th className="p-2.5">Invitation Email</th>
                  <th className="p-2.5">Tested &amp; Verified?</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-dark)]">
                <tr>
                  <td className="p-2.5">Content Management System (CMS)</td>
                  <td className="p-2.5 text-[var(--text-muted)]">Editor or Developer</td>
                  <td className="p-2.5">your-email@domain.com</td>
                  <td className="p-2.5 text-emerald-600 font-bold">Yes (Verified)</td>
                </tr>
                <tr>
                  <td className="p-2.5">Google Analytics 4 / Search Console</td>
                  <td className="p-2.5 text-[var(--text-muted)]">Viewer or Marketer</td>
                  <td className="p-2.5">your-email@domain.com</td>
                  <td className="p-2.5 text-amber-600 font-bold">Awaiting Invite</td>
                </tr>
                <tr>
                  <td className="p-2.5">Staging Environment Hosting</td>
                  <td className="p-2.5 text-[var(--text-muted)]">Collaborator (Least privilege)</td>
                  <td className="p-2.5">your-email@domain.com</td>
                  <td className="p-2.5 text-rose-600 font-bold">Blocked (MFA)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Template 5: Kickoff Agenda */}
        <div className="p-5 rounded-2xl bg-white border border-[var(--border-color)] shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--purple-main)] flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              Template 5: 20-Minute Kickoff Meeting Agenda
            </span>
            <span className="text-[11px] text-[var(--text-muted)] font-mono">Meeting SOP</span>
          </div>
          <div className="p-4 rounded-xl bg-[#FAF8F2] text-xs font-mono text-[var(--text-dark)] space-y-2">
            <p><strong>[20-MINUTE CLIENT KICKOFF MEETING AGENDA]</strong></p>
            <p><strong>00:00 – 05:00 | Goals &amp; Success Definition:</strong> Restate project outcomes and core KPIs.</p>
            <p><strong>05:00 – 10:00 | Scope &amp; Milestones:</strong> Review deliverables, exclusions, and key review checkpoints.</p>
            <p><strong>10:00 – 15:00 | Approvals &amp; Missing Inputs:</strong> Confirm final approver and audit missing asset items.</p>
            <p><strong>15:00 – 20:00 | First Action &amp; Next Checkpoint:</strong> Assign immediate first task and lock date for next milestone draft.</p>
          </div>
        </div>

        {/* Template 6: First-Week Plan */}
        <div className="p-5 rounded-2xl bg-white border border-[var(--border-color)] shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--purple-main)] flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              Template 6: First-Week Project Delivery Plan
            </span>
            <span className="text-[11px] text-[var(--text-muted)] font-mono">Workflow Schedule</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] font-bold">
                <tr>
                  <th className="p-2.5">Milestone Checkpoint</th>
                  <th className="p-2.5">Freelancer Action</th>
                  <th className="p-2.5">Client Action</th>
                  <th className="p-2.5">Tangible Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-dark)]">
                <tr>
                  <td className="p-2.5 font-bold">Day 1 (Kickoff)</td>
                  <td className="p-2.5">Review brief and conduct kickoff</td>
                  <td className="p-2.5">Sign SOW and grant platform access</td>
                  <td className="p-2.5 text-[var(--text-muted)]">Written kickoff recap</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold">Day 2–3 (Build)</td>
                  <td className="p-2.5">Execute first milestone draft</td>
                  <td className="p-2.5">Supply missing secondary brand assets</td>
                  <td className="p-2.5 text-[var(--text-muted)]">Initial draft delivery</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold">Day 4–5 (Review)</td>
                  <td className="p-2.5">Implement revision batch #1</td>
                  <td className="p-2.5">Consolidated feedback from approver</td>
                  <td className="p-2.5 text-[var(--text-muted)]">Final approved milestone</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Template 7: Weekly Update */}
        <div className="p-5 rounded-2xl bg-white border border-[var(--border-color)] shadow-xs space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--purple-main)] flex items-center gap-1.5">
              <Send className="w-4 h-4" />
              Template 7: Weekly Client Status Update
            </span>
            <span className="text-[11px] text-[var(--text-muted)] font-mono">Friday Check-In</span>
          </div>
          <div className="p-4 rounded-xl bg-[#FAF8F2] text-xs font-mono text-[var(--text-dark)] space-y-2 overflow-x-auto">
            <p><strong>Subject:</strong> [Project Name] — Status Update [Date]</p>
            <p>Hi [Client First Name],</p>
            <p>Here is our weekly progress summary for [Project Name]:</p>
            <p>
            • <strong>Completed This Week:</strong> [List finished deliverables]<br />
            • <strong>Currently In Progress:</strong> [Active work in production]<br />
            • <strong>Waiting On / Blockers:</strong> [Specify missing asset, owner name, and requested due date]<br />
            • <strong>Next Week&rsquo;s Milestones:</strong> [Upcoming delivery checkpoints]
            </p>
            <p>Have a great weekend!<br />[Your Name]</p>
          </div>
        </div>
      </section>

      {/* Section 5: Customizations by Service */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. Tailoring Onboarding to Your Freelance Service
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Do not send a generic 10-page questionnaire. Tailor your onboarding assets to your specific specialization:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)] shadow-xs space-y-1.5">
            <h3 className="font-heading font-bold text-sm text-[var(--text-dark)]">
              🎨 Designers &amp; Brand Strategists
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Focus on vector logos (.SVG/.EPS), exact Pantone or HEX color codes, commercial typography licensing, wireframe references, and strict 2-round visual revision boundaries.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)] shadow-xs space-y-1.5">
            <h3 className="font-heading font-bold text-sm text-[var(--text-dark)]">
              ✍️ Freelance Writers &amp; Copywriters
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Prioritize audience persona briefs, tone-of-voice documentation, competitor references, direct contact with subject-matter experts (SMEs), and factual verification sign-offs.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)] shadow-xs space-y-1.5">
            <h3 className="font-heading font-bold text-sm text-[var(--text-dark)]">
              💻 Web Developers &amp; Engineers
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Require staging server access, GitHub/GitLab repo collaborator invites, API sandbox keys, database schema dumps, and written rollback responsibilities.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)] shadow-xs space-y-1.5">
            <h3 className="font-heading font-bold text-sm text-[var(--text-dark)]">
              📈 Growth Marketers &amp; Media Buyers
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Require GA4/Search Console viewer permissions, ad account manager rights, conversion pixel access, existing campaign baseline data, and weekly reporting expectations.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Common Mistakes */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. Common Client Onboarding Mistakes to Avoid
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Even experienced service providers stumble into these five onboarding pitfalls:
        </p>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)]">
            <h3 className="font-heading font-bold text-sm text-rose-600 mb-1">
              Mistake 1: Starting Work on a &ldquo;Let&rsquo;s Do It&rdquo; Email
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              An informal email is not a contract. Without a signed SOW defining deliverables and payment schedules, you leave yourself completely unprotected if scope expands or invoices stall.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)]">
            <h3 className="font-heading font-bold text-sm text-rose-600 mb-1">
              Mistake 2: Failing to Designate the Final Approver
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              The project manager who hires you is rarely the CEO or marketing director who approves the final budget. If feedback arrives from three different executives, pause work until they designate a single consolidated reviewer.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)]">
            <h3 className="font-heading font-bold text-sm text-rose-600 mb-1">
              Mistake 3: Storing Passwords in Plain-Text Emails or Slack
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Requesting login credentials via unencrypted email exposes both you and your client to security liability. Always use authenticated user invitations or an encrypted password vault.
            </p>
          </div>
        </div>
      </section>

      {/* Section 7: Project Readiness Decision Gate */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          7. The 3-State Project Readiness Decision Gate
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          How do you know with 100% certainty that a client engagement is genuinely ready to begin? Before starting your work calendar, run every new project through this simple 3-state decision gateway:
        </p>

        {/* Figure 3: Readiness Gate */}
        <figure className="my-8 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#0F172A] shadow-xs">
          <picture>
            <source srcSet="/images/guides/freelance-project-readiness-tracker.webp" type="image/webp" />
            <img
              src="/images/guides/freelance-project-readiness-tracker.jpg"
              alt="3-state project readiness tracker showing Ready, Waiting on client, and Blocked columns"
              width={1200}
              height={675}
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </picture>
          <figcaption className="p-3.5 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
            Figure 3: The 3-State Project Readiness Gate — Eliminating false starts and schedule confusion.
          </figcaption>
        </figure>

        {/* DecisionTree Component */}
        <DecisionTree
          title="Project Readiness Decision Matrix"
          description="Assess current project status before booking billable hours."
          branches={[
            {
              condition: 'Signed SOW on file, deposit cleared, essential assets received, and approver designated',
              recommendation: '🟢 READY TO START: Launch Milestone 1',
              rationale: 'All critical dependencies are verified. You can proceed at full speed without administrative roadblocks.',
              tag: 'Unblocked',
            },
            {
              condition: 'Agreement signed, but client has not yet returned the questionnaire or vector brand assets',
              recommendation: '🟡 WAITING ON CLIENT: Schedule Follow-Up',
              rationale: 'Do not start delivery on guesses. Email the client with a specific asset due date before committing calendar hours.',
              tag: 'Dependency Pending',
            },
            {
              condition: 'Client disputes a scope exclusion, changes approvers, or deposit invoice remains unpaid past start date',
              recommendation: '🔴 BLOCKED: Pause Delivery Immediately',
              rationale: 'Continuing work during a commercial or scope dispute leads to unbillable revisions. Clarify terms in writing before proceeding.',
              tag: 'Immediate Pause',
            },
          ]}
        />
      </section>

      {/* Monetization: Product Recommendation */}
      <ProductRecommendation
        title="Client Kickoff Kit — Turnkey Onboarding Suite"
        tagline="The complete, pre-built client onboarding and project portal system in Notion. Start every client engagement with professional confidence in under 60 seconds."
        priceDisplay="$19"
        productSlug="client-kickoff-kit"
        gumroadUrl="https://growthstackhub1.gumroad.com/l/client-kickoff-kit"
        features={[
          'Ready-to-Duplicate Client Onboarding Portal in Notion',
          'Automated Asset Request & Access Verification Pipeline',
          'Interactive Scope Boundary & Revisions Agreement Module',
          'Plug-and-Play Welcome Email & Weekly Check-In Swipe File',
        ]}
      />

      {/* Section 8: FAQ */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          8. Frequently Asked Questions
        </h2>
        <FAQ
          items={[
            {
              question: 'What should a freelancer collect from a new client before starting?',
              answer:
                'Before starting billable delivery work, collect four core items: a signed statement of work (defining deliverables and review rounds), agreed payment details (including any upfront deposit), designated decision-maker contact information, and necessary brand assets and secure platform access.',
            },
            {
              question: 'Should freelancers onboard a client before or after signing a contract?',
              answer:
                'Full client onboarding happens strictly after signing a contract or statement of work. Preliminary discovery calls and portfolio reviews happen beforehand, but you should never request proprietary access or start project setup without an executed agreement.',
            },
            {
              question: 'Do freelancers always need to charge an upfront deposit?',
              answer:
                'While industry best practice for project-based engagements is collecting a 30% to 50% upfront deposit before commencing work, payment terms depend on your specific agreement. Some ongoing retainers bill on the 1st of the month, while enterprise clients may require net-30 terms.',
            },
            {
              question: 'Should every US freelancer proactively send a Form W-9 to every client?',
              answer:
                'No. IRS Form W-9 is provided to clients who request it for tax reporting purposes (such as issuing a Form 1099-NEC for payments exceeding $600). Have a completed W-9 ready in your records, but provide it when requested by your client’s finance team.',
            },
            {
              question: 'What if a client delays sending their brand files or assets?',
              answer:
                'If a client delays sending necessary files, notify them in writing that the project milestone timeline will shift day-for-day with the delay. Never guess or work with low-resolution assets without formal client confirmation.',
            },
            {
              question: 'Can I use Notion or Google Docs for client onboarding?',
              answer:
                'Yes. A simple shared Notion page or Google Drive folder is one of the most effective, zero-cost ways to organize questionnaires, asset uploads, and milestone tracking without requiring paid software subscriptions.',
            },
          ]}
        />
      </section>

      {/* Author Bio */}
      <AuthorBox />
    </div>
  );
}
