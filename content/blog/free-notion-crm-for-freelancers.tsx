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
  Users,
  Briefcase,
  FolderKanban,
  Clock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Layers,
  Database,
  GitFork,
  Calendar,
  Sparkles,
} from 'lucide-react';

export const meta: BlogPostMeta = {
  slug: 'free-notion-crm-for-freelancers',
  title: 'How to Build a Free Notion CRM for Freelancers (Step-by-Step)',
  description:
    'A practical tutorial for solo freelancers to build a zero-cost client management system in Notion: contacts, sales pipeline, confirmed projects, and follow-ups.',
  date: '2026-11-15',
  updatedAt: '2026-11-15',
  author: 'Vivek',
  category: 'notion-systems',
  tags: [
    'notion-crm',
    'free-notion-crm',
    'freelance-crm',
    'client-management',
    'notion-pipeline',
    'freelancer-tools',
    'notion-systems',
  ],
  targetAudience: 'both',
  problemSolved:
    'Client inquiries, proposal follow-ups, and active project deliverables get lost across scattered emails, spreadsheets, and sticky notes without a centralized pipeline.',
  intentLevel: 'implementation',
  depthLevel: 5,
  originalValueElements: ['framework', 'checklist', 'decision-tree', 'comparison-matrix', 'practical-example'],
  qualityScore: 99,
  featuredImage: '/images/guides/free-notion-crm-for-freelancers.jpg',
  readingTime: 12,
  contentType: 'blog',
  relatedProducts: ['client-pulse', 'client-kickoff-kit'],
  relatedResources: ['ai-creator-productivity-kit', 'solopreneur-weekly-review-checklist'],
};

export default function FreeNotionCrmArticle() {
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
    name: meta.title,
    description: meta.description,
    totalTime: 'PT25M',
    estimatedCost: {
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: '0',
    },
    step: [
      {
        '@type': 'HowToStep',
        name: 'Step 1: Create Main CRM Dashboard',
        text: 'Create a root Notion page called Freelance CRM with organized section placeholders for incoming leads, active deals, live projects, and follow-ups.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-1`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 2: Build the Contacts Database',
        text: 'Set up your primary rolodex with properties for Name, Email, Company, Contact Type, Relationship Status, and Last Contacted Date.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-2`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 3: Create Deals & Sales Pipeline',
        text: 'Build a dedicated Deals database with stage properties and a Kanban board grouped by pipeline stage to track opportunities from lead to won.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-3`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 4: Connect Contacts and Deals with Relations',
        text: 'Configure a two-way Notion Relation property between Deals and Contacts to view every opportunity inside the client record.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-4`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 5: Create the Freelance Projects Database',
        text: 'Build a separate Projects database linked to Contacts to manage confirmed deliverables, milestones, and deadlines without cluttering sales leads.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-5`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 6: Build the Follow-Up Management System',
        text: 'Establish a lightweight Follow-Up database with Due Date properties and filtered views for Due Today, Upcoming, and Overdue.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-6`,
      },
      {
        '@type': 'HowToStep',
        name: 'Step 7: Connect Everything to the Unified CRM Dashboard',
        text: 'Embed filtered linked views of all four databases into your main dashboard for seamless daily client management.',
        url: `https://growthstackguide.com/blog/${meta.slug}/#step-7`,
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
          Quick Answer: Building a Free Notion CRM
        </strong>
        <p className="text-[var(--text-dark)] leading-relaxed">
          You can build a reliable, zero-cost freelance CRM in Notion&rsquo;s Free plan by creating four modular databases: <strong>Contacts</strong> (people and companies), <strong>Deals</strong> (open sales opportunities), <strong>Projects</strong> (confirmed deliverables), and <strong>Follow-Ups</strong> (scheduled action items). Connecting them via two-way Notion Relations and displaying filtered linked views on a single dashboard provides a complete client operating system without paying for expensive sales software.
        </p>
      </div>

      {/* 3. Key Takeaways */}
      <KeyTakeaways
        points={[
          'Separating Deals from Projects is critical: open sales opportunities belong in a pipeline, while confirmed paid client work belongs in a project execution database.',
          'Notion’s Free plan provides unlimited databases and pages with custom properties, with a 5 MB file upload limit per file.',
          'Notion relations connect records across databases without data duplication, letting you see every past deal and project inside a contact page.',
          'A date-filtered view in Notion is not an automatic email bot: reminders require you to check your dashboard or manually log touchpoints.',
          'A 15-minute Friday review ritual keeps your CRM clean and prevents missed follow-ups without complex, fragile automations.',
        ]}
      />

      {/* 4. Featured Visual (Figure 1: Core System Architecture) */}
      <figure className="my-8 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#0F172A] shadow-xs">
        <picture>
          <source srcSet="/images/guides/free-notion-crm-for-freelancers.webp" type="image/webp" />
          <img
            src="/images/guides/free-notion-crm-for-freelancers.jpg"
            alt="How to Build a Free Notion CRM for Freelancers: Step-by-Step 4-database architecture showing Contacts, Deals, Projects, and Follow-Ups"
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </picture>
        <figcaption className="p-3.5 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
          Figure 1: The Core 4-Database Freelance CRM Architecture in Notion — Modular, lightweight, and 100% free.
        </figcaption>
      </figure>

      {/* Section 1: What is a Notion CRM */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          1. What Is a Notion CRM (And What Can It Actually Manage?)
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          <strong>CRM</strong> stands for <em>Customer Relationship Management</em>. For venture-backed enterprises, a CRM is a massive software suite (like Salesforce or HubSpot Enterprise) used by fifty-person sales teams to log cold calls, track multi-stage lead scoring, and run algorithmic revenue forecasting.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          For a solo freelancer, independent consultant, or one-person service business, that kind of software is expensive overkill. Solo operators do not need complex lead scoring; they need a clean, dependable system that answers four basic operational questions:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-[var(--text-dark)]">
          <li><strong>Who are my contacts?</strong> (Clients, past collaborators, prospect emails, and referral partners).</li>
          <li><strong>What deals are currently in discussion?</strong> (Inbound inquiries, sent proposals, and active negotiations).</li>
          <li><strong>What client projects are active right now?</strong> (Deadlines, agreed scope, and milestone deliverables).</li>
          <li><strong>Who do I need to follow up with today?</strong> (Prospects waiting on proposals, past clients due for a check-in, or milestone reviews).</li>
        </ul>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          A <strong>Notion CRM</strong> is a custom client-management workspace built inside Notion using relational databases. Because Notion allows you to link records together, you can connect a person to their open sales opportunity, their confirmed project, and their next scheduled communication without copying and pasting data across five different spreadsheets.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)] shadow-xs">
            <h3 className="font-heading font-bold text-sm text-[var(--text-dark)] mb-1 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              What This Free Notion CRM Can Do
            </h3>
            <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
              <li>• Store detailed client contact information and notes</li>
              <li>• Track open deals through a visual drag-and-drop Kanban pipeline</li>
              <li>• Link confirmed projects directly to client records</li>
              <li>• Surface daily follow-ups on your morning dashboard</li>
              <li>• Run 100% free without monthly SaaS software bills</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)] shadow-xs">
            <h3 className="font-heading font-bold text-sm text-[var(--text-dark)] mb-1 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              What It Does Not Do (Honest Limits)
            </h3>
            <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
              <li>• It does not automatically send cold emails or drip sequences</li>
              <li>• It does not automatically dial phone numbers or log audio calls</li>
              <li>• It will not update deal stages unless you change them</li>
              <li>• It will not generate leads out of thin air</li>
              <li>• It requires manual discipline to maintain data cleanliness</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Prerequisites & Free Plan Verification */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          2. What You Need Before Building Your Notion CRM
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Before creating databases, make sure you understand the tools and current plan boundaries. Everything demonstrated in this tutorial is built strictly within Notion&rsquo;s standard Free tier.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-[var(--text-dark)]">
          <li><strong>A Free Notion Account:</strong> Notion&rsquo;s official Free plan includes unlimited databases, pages, and custom properties for individual use.</li>
          <li><strong>Desktop Browser or Desktop App:</strong> Setting up database relations and board grouping is significantly faster on a computer screen than on a mobile device. Once built, you can easily view and update your CRM on the mobile app.</li>
          <li><strong>Understanding File Limits:</strong> The Free plan has a 5 MB file upload limit per file. This is plenty for PDF contracts or client intake briefs, but avoid uploading raw high-res video assets directly into database records.</li>
          <li><strong>Database Automations Note:</strong> Native multi-step database automations (e.g., auto-creating records or triggering emails) are paid Notion features. On the Free plan, you can connect basic Slack notifications, but deal progression and project creation are handled manually. As you will see, manual transitions take under 30 seconds and keep solo workflows clean.</li>
        </ul>
      </section>

      {/* Section 3: Architecture Planning */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          3. Plan Your 4-Database Freelance CRM Architecture
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          The single biggest mistake freelancers make when building a CRM in Notion is cramming everything into a single table. They create one massive database with thirty columns: contact info, deal stage, invoice amount, project deadline, and task checklist.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          That approach breaks down quickly. A single client might hire you for three different projects over two years. If your database only tracks contacts, where do you log the second project? If it only tracks projects, where do you keep the client&rsquo;s contact information?
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          The clean, scalable solution is a <strong>4-Database Relational Architecture</strong>:
        </p>

        {/* FrameworkBox Component */}
        <FrameworkBox
          title="The 4-Database Freelance CRM Framework"
          badge="Relational Architecture"
          description="Four specialized databases connected through two-way relations to eliminate data duplication."
          steps={[
            {
              title: '1. Contacts Database (The Rolodex)',
              description: 'Stores people and organizations: names, emails, company websites, relationship status, and contact history.',
            },
            {
              title: '2. Deals Database (The Sales Pipeline)',
              description: 'Tracks open sales opportunities: estimated deal value, service type, proposal status, and next action step.',
            },
            {
              title: '3. Projects Database (Confirmed Execution)',
              description: 'Manages paid client deliverables: start dates, milestone deadlines, agreed scope, and delivery status.',
            },
            {
              title: '4. Follow-Ups Database (Relationship Radar)',
              description: 'Schedules specific touchpoints: proposal check-ins, check-in dates, and overdue follow-up reminders.',
            },
          ]}
        />

        {/* Figure 2: Architecture Diagram */}
        <figure className="my-8 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#0F172A] shadow-xs">
          <picture>
            <source srcSet="/images/guides/notion-freelance-crm-database-structure.webp" type="image/webp" />
            <img
              src="/images/guides/notion-freelance-crm-database-structure.jpg"
              alt="Diagram showing the 4 relational databases in a free Notion CRM: Contacts, Deals, Projects, and Follow-Ups connected to a central dashboard"
              width={1200}
              height={675}
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </picture>
          <figcaption className="p-3.5 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
            Figure 2: Relational linkage map — Contacts link to Deals, Projects, and Follow-Ups for complete client context.
          </figcaption>
        </figure>
      </section>

      {/* Step 1: Create Dashboard */}
      <section id="step-1" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          4. Step 1 – Create Your Main CRM Dashboard Page
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Let&rsquo;s start building. Open Notion and follow these initial setup steps:
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-[var(--text-dark)]">
          <li>Click <strong>+ Add a page</strong> in your Notion sidebar.</li>
          <li>Title the page: <code>Freelance CRM</code>.</li>
          <li>Add a suitable icon (such as 💼 or 🏢) and an optional clean banner cover.</li>
          <li>Click the <code>...</code> menu at the top-right corner of the page and toggle <strong>Full width</strong> on. This gives your dashboard room to display multi-column views and Kanban boards cleanly.</li>
          <li>Create two empty sections on the page using headings:
            <ul className="list-disc pl-5 mt-1 space-y-1 text-[var(--text-muted)]">
              <li><code>## ⚡ Action Center</code> (where your daily follow-ups and active deals will live).</li>
              <li><code>## 📦 Master Databases</code> (a toggle list or bottom section where the actual underlying databases are housed).</li>
            </ul>
          </li>
        </ol>

        <Callout
          type="tip"
          title="Best Practice: Keep Master Databases in a Dedicated Section"
          content="Always create your raw databases inside a toggle list called '📦 Master Databases' at the bottom of your dashboard, or on a private subpage. Then, use '/linked view of database' to show filtered views on your main dashboard. This protects your original databases from accidental deletion or messy layout shifts."
        />
      </section>

      {/* Step 2: Contacts Database */}
      <section id="step-2" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          5. Step 2 – Create Your Contacts Database
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Inside your master databases area, type <code>/database inline</code> and title it <strong>Contacts</strong>.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          This database acts as your permanent rolodex. Add the exact properties outlined in the specification table below:
        </p>

        {/* Property Table */}
        <div className="overflow-x-auto my-4 rounded-xl border border-[var(--border-color)]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] font-heading font-bold text-[var(--text-dark)]">
              <tr>
                <th className="p-3">Property Name</th>
                <th className="p-3">Notion Property Type</th>
                <th className="p-3">Options / Configuration</th>
                <th className="p-3">Exact Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-dark)]">
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Name</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Title</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Primary record key</td>
                <td className="p-3 text-xs">Person&rsquo;s full name or company name</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Email</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Email</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Direct email input</td>
                <td className="p-3 text-xs">One-click email client launching</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Company</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Text</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Free text input</td>
                <td className="p-3 text-xs">Client organization or brand</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Contact Type</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Select</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Lead, Active Client, Past Client, Partner</td>
                <td className="p-3 text-xs">High-level categorization for filtered views</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Lead Source</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Select</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Referral, LinkedIn, Website, Upwork, Cold Outreach</td>
                <td className="p-3 text-xs">Tracks which channels bring you real opportunities</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Relationship Status</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Status</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Warm Lead, Active Contract, Dormant, Unresponsive</td>
                <td className="p-3 text-xs">Indicates relationship health at a glance</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Last Contacted</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Date</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">YYYY-MM-DD</td>
                <td className="p-3 text-xs">Date of the most recent call, email, or touchpoint</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Notes</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Text</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Short contextual notes</td>
                <td className="p-3 text-xs">Key context, preferences, or personal details</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] pt-2">
          Useful Views to Add in Contacts:
        </h3>
        <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[var(--text-dark)]">
          <li><strong>Active Clients:</strong> Filter where <code>Contact Type = Active Client</code>.</li>
          <li><strong>Open Leads:</strong> Filter where <code>Contact Type = Lead</code>.</li>
          <li><strong>Past Clients:</strong> Filter where <code>Contact Type = Past Client</code> (useful for quarterly check-ins).</li>
        </ul>
      </section>

      {/* Step 3: Deals & Sales Pipeline */}
      <section id="step-3" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          6. Step 3 – Create Your Deals and Sales Pipeline
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Now create your second inline database: <strong>Deals</strong>.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          While Contacts tracks people, <strong>Deals</strong> tracks the actual sales opportunities. If a client reaches out asking for a website redesign proposal, that proposal is an opportunity with a monetary value, a current stage, and a next action.
        </p>

        {/* Deals Property Table */}
        <div className="overflow-x-auto my-4 rounded-xl border border-[var(--border-color)]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] font-heading font-bold text-[var(--text-dark)]">
              <tr>
                <th className="p-3">Property Name</th>
                <th className="p-3">Notion Property Type</th>
                <th className="p-3">Options / Format</th>
                <th className="p-3">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-dark)]">
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Deal Name</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Title</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Text (e.g. &ldquo;Apex Q1 Web Redesign&rdquo;)</td>
                <td className="p-3 text-xs">Descriptive opportunity title</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Service</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Select</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Web Design, SEO Retainer, Copywriting, Consulting</td>
                <td className="p-3 text-xs">Classifies the service being proposed</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Deal Value</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Number</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Format: US Dollar ($)</td>
                <td className="p-3 text-xs">Proposed or agreed financial scope</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Pipeline Stage</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Select</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">1-New Lead, 2-Contacted, 3-Discovery, 4-Proposal Sent, 5-Negotiation, 6-Won, 7-Lost</td>
                <td className="p-3 text-xs">Core column grouping for your sales Kanban board</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Proposal Date</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Date</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Date format</td>
                <td className="p-3 text-xs">When the formal quote or scope was delivered</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Follow-Up Date</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Date</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Target date</td>
                <td className="p-3 text-xs">Scheduled date to check in if no reply</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Next Action</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Text</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Action text</td>
                <td className="p-3 text-xs">Concrete next step (e.g. &ldquo;Send revised scope draft&rdquo;)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] pt-2">
          How to Create the Visual Kanban Board View:
        </h3>
        <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-[var(--text-dark)]">
          <li>Inside the Deals database, click <strong>+ Add view</strong> and select <strong>Board</strong>.</li>
          <li>Click the <strong>Group</strong> settings and select <strong>Pipeline Stage</strong>.</li>
          <li>Arrange the columns from left to right: <code>1-New Lead → 2-Contacted → 3-Discovery → 4-Proposal Sent → 5-Negotiation → 6-Won → 7-Lost</code>.</li>
          <li>Under <strong>Properties to show on card</strong>, toggle on <strong>Deal Value</strong>, <strong>Service</strong>, and <strong>Next Action</strong>.</li>
        </ol>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          Now you have an interactive sales pipeline. When a prospect agrees to a discovery call or receives a proposal, you simply drag their card to the next column.
        </p>
      </section>

      {/* Step 4: Connect Relations */}
      <section id="step-4" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          7. Step 4 – Connect Contacts and Deals with Relations
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Right now, your Contacts and Deals databases are separate islands. Here is where the power of Notion comes in: connecting them with a <strong>Relation property</strong>.
        </p>

        <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-[var(--text-dark)]">
          <li>Open your <strong>Deals</strong> database.</li>
          <li>Click the <strong>+</strong> button at the far right of the table headers to add a new property.</li>
          <li>Select <strong>Relation</strong> from the property type menu.</li>
          <li>Under &ldquo;Select a database,&rdquo; search for and click your <strong>Contacts</strong> database.</li>
          <li><strong>Crucial Step:</strong> Toggle on <strong>Show on Contacts</strong>. This creates a reciprocal relation. Notion will ask what to name the property on the Contacts database—name it <code>Deals</code>.</li>
          <li>Click <strong>Add relation</strong>.</li>
        </ol>

        <Callout
          type="tip"
          title="What This Accomplishes in Everyday Use"
          content="When you open any contact record (e.g. 'Sarah Jenkins'), you will see a 'Deals' section listing every proposal or project you have ever discussed with her. You never have to wonder, 'What did I quote this client six months ago?' It is linked right on their page."
        />
      </section>

      {/* Step 5: Projects Database */}
      <section id="step-5" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          8. Step 5 – Create Your Freelance Projects Database
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          A common mistake is keeping active client work inside the Deals pipeline under a &ldquo;Won&rdquo; column. As you deliver projects, that column fills up with dozens of cards, cluttering your active sales pipeline.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Create a third inline database called <strong>Projects</strong>. This is where confirmed, paid work lives:
        </p>

        {/* Projects Property Table */}
        <div className="overflow-x-auto my-4 rounded-xl border border-[var(--border-color)]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] font-heading font-bold text-[var(--text-dark)]">
              <tr>
                <th className="p-3">Property Name</th>
                <th className="p-3">Notion Type</th>
                <th className="p-3">Configuration</th>
                <th className="p-3">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-dark)]">
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Project Name</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Title</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Text (e.g. &ldquo;Website Rebrand Phase 1&rdquo;)</td>
                <td className="p-3 text-xs">Active deliverable title</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Client</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Relation</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Link to <strong>Contacts</strong> database</td>
                <td className="p-3 text-xs">Associates the project with the paying client</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Project Status</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Status</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Not Started, In Progress, In Review, Completed</td>
                <td className="p-3 text-xs">Tracks current execution stage</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Deadline</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Date</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Milestone date</td>
                <td className="p-3 text-xs">Hard deliverable due date</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Project Budget</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Number</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Format: Currency ($)</td>
                <td className="p-3 text-xs">Agreed contract fee for milestone tracking</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Priority</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Select</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">High, Medium, Low</td>
                <td className="p-3 text-xs">Daily focus triage</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Step 6: Follow-Up System */}
      <section id="step-6" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          9. Step 6 – Build a Follow-Up Management System
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Most lost freelance revenue does not happen because a proposal was rejected; it happens because the freelancer sent a proposal, waited five days, got busy with client work, and never followed up.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Create your fourth database: <strong>Follow-Ups</strong>.
        </p>

        {/* Follow-Ups Property Table */}
        <div className="overflow-x-auto my-4 rounded-xl border border-[var(--border-color)]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] font-heading font-bold text-[var(--text-dark)]">
              <tr>
                <th className="p-3">Property Name</th>
                <th className="p-3">Notion Type</th>
                <th className="p-3">Options</th>
                <th className="p-3">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-dark)]">
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Follow-Up Action</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Title</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">e.g. &ldquo;Check in on Q1 Web Proposal&rdquo;</td>
                <td className="p-3 text-xs">Specific touchpoint task</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Contact</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Relation</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Relation to <strong>Contacts</strong></td>
                <td className="p-3 text-xs">Identifies the exact recipient</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Related Deal</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Relation</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Relation to <strong>Deals</strong></td>
                <td className="p-3 text-xs">Ties the follow-up to the open opportunity</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Due Date</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Date</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Calendar Date</td>
                <td className="p-3 text-xs">Scheduled execution day</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Status</td>
                <td className="p-3 text-[var(--purple-main)] font-mono text-xs">Select</td>
                <td className="p-3 text-xs text-[var(--text-muted)]">Pending, Completed, Rescheduled</td>
                <td className="p-3 text-xs">Follow-up state</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)] pt-2">
          The 3 Filtered Follow-Up Views Every Freelancer Needs:
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)]">
            <h4 className="font-bold text-xs text-emerald-700 uppercase tracking-wider mb-1">
              View 1: Due Today
            </h4>
            <p className="text-xs text-[var(--text-muted)]">
              Filter: <code>Due Date is Today</code> AND <code>Status is Pending</code>. Check this first every morning.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)]">
            <h4 className="font-bold text-xs text-blue-700 uppercase tracking-wider mb-1">
              View 2: Upcoming (Next 7 Days)
            </h4>
            <p className="text-xs text-[var(--text-muted)]">
              Filter: <code>Due Date is within the next 1 week</code> AND <code>Status is Pending</code>. Helps you plan outreach.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)]">
            <h4 className="font-bold text-xs text-rose-700 uppercase tracking-wider mb-1">
              View 3: Overdue
            </h4>
            <p className="text-xs text-[var(--text-muted)]">
              Filter: <code>Due Date is before Today</code> AND <code>Status is Pending</code>. Flags dropped balls immediately.
            </p>
          </div>
        </div>
      </section>

      {/* Step 7: Dashboard Assembly */}
      <section id="step-7" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          10. Step 7 – Connect Everything to the Unified CRM Dashboard
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          With all four master databases built, you now bring them onto your main <code>Freelance CRM</code> dashboard using Notion&rsquo;s <strong>Linked Views</strong>.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          In your top <strong>⚡ Action Center</strong> section, assemble these four views:
        </p>

        <ol className="list-decimal pl-5 space-y-3 text-xs sm:text-sm text-[var(--text-dark)]">
          <li>
            <strong>Top Left: Follow-Ups Due Today (List View)</strong>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Type <code>/linked view of database</code>, select <strong>Follow-Ups</strong>, choose <strong>List</strong> layout, and apply the <code>Due Date is Today</code> filter. This gives you a clear morning to-do list.
            </p>
          </li>
          <li>
            <strong>Top Right: Active Client Projects (Table View)</strong>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Type <code>/linked view of database</code>, select <strong>Projects</strong>, filter where <code>Project Status is In Progress</code>, and sort by <code>Deadline Ascending</code>.
            </p>
          </li>
          <li>
            <strong>Middle Section: Open Sales Pipeline (Board View)</strong>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Add a linked view of <strong>Deals</strong> as a <strong>Board</strong> view grouped by <strong>Pipeline Stage</strong>. Filter out <code>Won</code> and <code>Lost</code> deals so your active board stays lean and readable.
            </p>
          </li>
          <li>
            <strong>Bottom Section: Recent Inquiries & Warm Contacts (Table View)</strong>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Add a linked view of <strong>Contacts</strong> showing records created in the last 30 days, sorted by <code>Last Contacted Descending</code>.
            </p>
          </li>
        </ol>
      </section>

      {/* Section 8: Daily & Weekly Cadence */}
      <section id="step-8" className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          11. Step 8 – The Daily & Weekly Operating Cadence
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          The best CRM in the world is useless if you don&rsquo;t open it. The reason most solo operators abandon Notion setups is that they design an over-engineered monster that takes 45 minutes of daily admin.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Here is the exact 3-step daily triage protocol and 15-minute Friday review that keeps your freelance pipeline moving forward with minimal effort:
        </p>

        {/* Figure 3: Workflow Diagram */}
        <figure className="my-8 rounded-2xl overflow-hidden border border-[var(--border-color)] bg-[#0F172A] shadow-xs">
          <picture>
            <source srcSet="/images/guides/freelance-lead-to-project-workflow.webp" type="image/webp" />
            <img
              src="/images/guides/freelance-lead-to-project-workflow.jpg"
              alt="Freelance client lifecycle workflow from initial inquiry to contacts, deals pipeline, won project, and milestone delivery"
              width={1200}
              height={675}
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </picture>
          <figcaption className="p-3.5 text-center text-xs text-[var(--text-muted)] border-t border-[var(--border-color)] bg-white">
            Figure 3: The 6-Stage Freelance Client Lifecycle — From initial inquiry to completed project delivery.
          </figcaption>
        </figure>

        <h3 className="font-heading font-bold text-base sm:text-lg text-[var(--text-dark)]">
          The Daily 2-Minute Morning Triage:
        </h3>
        <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-[var(--text-dark)]">
          <li>Open your <strong>Freelance CRM</strong> dashboard at the start of your workday.</li>
          <li>Check the <strong>Follow-Ups Due Today</strong> list. If an action is due, send the message and mark the item completed.</li>
          <li>If a new email inquiry came in yesterday, add the person to <strong>Contacts</strong> and create an open card in <strong>Deals</strong>. This takes approximately 60 seconds.</li>
        </ol>

        {/* ChecklistBlock Component */}
        <ChecklistBlock
          title="The 15-Minute Friday CRM Review Ritual"
          items={[
            {
              text: 'Clear the Overdue Follow-Ups list',
              description: 'Check in with prospects or reschedule touchpoints for next week.',
            },
            {
              text: 'Update active Deals pipeline stages',
              description: 'Move advanced opportunities to Proposal Sent or Won; drag stalled leads to Lost.',
            },
            {
              text: 'Audit upcoming Project deadlines',
              description: 'Review client deliverables due next week and flag any potential milestone blockers.',
            },
            {
              text: 'Transition Won deals to Projects',
              description: 'For any accepted proposal, create the matching Project record with agreed deliverables.',
            },
            {
              text: 'Log contact notes from recent calls',
              description: 'Jot down any key verbal agreements or scope shifts into the client’s Contact page.',
            },
          ]}
        />
      </section>

      {/* Section 9: Common Mistakes */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          12. Common Notion CRM Mistakes to Avoid
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Through hundreds of freelance workspace audits, we see solo operators repeat the same five mistakes when building in Notion. Avoid these traps:
        </p>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)]">
            <h3 className="font-heading font-bold text-sm text-[var(--text-dark)] mb-1 text-rose-600">
              Mistake 1: Relying on &ldquo;Imaginary Automations&rdquo;
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Putting a date into a Notion property does <em>not</em> send an automatic email to your prospect. Notion is a structured database, not an automated email marketing server. Treat your views as an operational dashboard that you review, not as an autonomous sales robot.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)]">
            <h3 className="font-heading font-bold text-sm text-[var(--text-dark)] mb-1 text-rose-600">
              Mistake 2: Storing Unqualified Inquiries Directly in Deals
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Someone asking &ldquo;What are your rates?&rdquo; on Instagram or LinkedIn is a lead, not an active deal. Only create a card in <strong>Deals</strong> when there is an agreed scope of work or an upcoming discovery call. This keeps your pipeline conversion metrics meaningful.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)]">
            <h3 className="font-heading font-bold text-sm text-[var(--text-dark)] mb-1 text-rose-600">
              Mistake 3: Leaving Stalled Proposals in Negotiation Indefinitely
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              If a prospect has not replied after three follow-up attempts over three weeks, drag the deal to <code>Lost</code>. Cluttering your board with dead opportunities creates false optimism about your pipeline revenue.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[var(--border-color)]">
            <h3 className="font-heading font-bold text-sm text-[var(--text-dark)] mb-1 text-rose-600">
              Mistake 4: Over-Engineering with Complex Formulas
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              You do not need nested <code>if()</code> formulas, automated weighted pipeline probability calculations, or custom SVG progress bars to close freelance clients. Keep your properties lean and readable.
            </p>
          </div>
        </div>
      </section>

      {/* Section 10: Limitations & Comparison */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          13. Limitations of Using Notion as a Freelance CRM
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Let&rsquo;s be honest: Notion is a flexible workspace, not dedicated CRM software. To decide if this free setup is right for your business, review how it compares against dedicated CRM platforms:
        </p>

        {/* Comparison Matrix Table */}
        <div className="overflow-x-auto my-4 rounded-xl border border-[var(--border-color)]">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-[#FAF8F2] border-b border-[var(--border-color)] font-heading font-bold text-[var(--text-dark)]">
              <tr>
                <th className="p-3">Core Capability</th>
                <th className="p-3">Free Notion CRM</th>
                <th className="p-3">Dedicated CRM (HubSpot / Pipedrive)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-[var(--text-dark)]">
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Monthly Software Cost</td>
                <td className="p-3 text-emerald-600 font-bold">$0 / month (Free tier)</td>
                <td className="p-3 text-rose-600 font-bold">$15 to $50+ / user / month</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Contact & Lead Management</td>
                <td className="p-3">Full custom database properties</td>
                <td className="p-3">Standard contact fields & automatic social lookup</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Project Execution Linkage</td>
                <td className="p-3 text-emerald-600 font-bold">Native (Projects DB linked to Client)</td>
                <td className="p-3 text-[var(--text-muted)]">Requires separate tool (Asana, ClickUp, Trello)</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Outbound Email Sequencing</td>
                <td className="p-3 text-rose-600">Manual (No native email automation)</td>
                <td className="p-3 text-emerald-600">Automated drip sequences & open tracking</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Two-Way Email Sync</td>
                <td className="p-3 text-rose-600">Manual copy-paste of key notes</td>
                <td className="p-3 text-emerald-600">Automatic Gmail/Outlook thread syncing</td>
              </tr>
              <tr className="hover:bg-gray-50/50">
                <td className="p-3 font-semibold">Invoicing & Payment Gateways</td>
                <td className="p-3 text-[var(--text-muted)]">Manual logging (use Stripe/Wave/QuickBooks)</td>
                <td className="p-3 text-[var(--text-muted)]">Integrated quotes & merchant processing</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* DecisionTree Component */}
        <DecisionTree
          title="CRM Decision Matrix: Notion vs. Dedicated Tool"
          description="How to determine whether this free Notion setup is right for your business stage."
          branches={[
            {
              condition: 'Solo freelancer handling 2 to 10 active clients simultaneously with customized service packages',
              recommendation: 'Use Free Notion CRM',
              rationale: 'Keeps contacts, proposals, and project delivery together in one zero-cost dashboard without monthly SaaS overhead.',
              tag: 'Ideal for Solo Operators',
            },
            {
              condition: 'Agency or high-volume sales team with multiple reps running automated cold email outreach sequences',
              recommendation: 'Use a Dedicated Sales CRM (HubSpot or Close)',
              rationale: 'High-volume outbound requires automated inbox syncing, dialers, and team activity auditing that Notion does not provide natively.',
              tag: 'Scale Upgrade',
            },
          ]}
        />
      </section>

      {/* Optional Monetization / Product Recommendation */}
      <ProductRecommendation
        title="Client Pulse — Anti-Neglect Relationship CRM"
        tagline="The pre-configured, lightweight Notion CRM built specifically for solo freelancers to prevent client neglect and maintain healthy pipelines."
        priceDisplay="$7"
        productSlug="client-pulse"
        gumroadUrl="https://growthstackhub1.gumroad.com/l/client-pulse-crm"
        features={[
          'Automated 14-Day Inactivity Radar (surfaces clients you haven’t spoken to)',
          'Pre-built 4-Database Architecture with tested two-way relations',
          'Standardized Zoom Meeting Notes & Decision Log Hub',
          'Clean One-Click Duplicate setup ready in under 60 seconds',
        ]}
      />

      {/* Section 11: FAQ */}
      <section className="space-y-4">
        <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-[var(--text-dark)]">
          14. Frequently Asked Questions
        </h2>
        <FAQ
          items={[
            {
              question: 'Can I truly build and run this CRM in Notion for free?',
              answer:
                'Yes. Notion’s Free plan includes unlimited databases, pages, and custom properties. You do not need a paid Notion Plus subscription to build or use this 4-database architecture.',
            },
            {
              question: 'How do I track freelance leads in Notion without cluttering active clients?',
              answer:
                'By keeping Contacts and Deals separate. Incoming inquiries are entered into Contacts with Contact Type set to "Lead". Once there is a qualified opportunity, a card is created in Deals. This keeps your active client directory distinct from casual inquiries.',
            },
            {
              question: 'Can Notion automatically send follow-up emails to prospects?',
              answer:
                'No. Notion is a workspace database, not an automated email marketing server. In this free setup, the Follow-Ups database schedules your planned touchpoints and surfaces them on your dashboard, but you manually send the actual email or message.',
            },
            {
              question: 'Can I use this Notion CRM on my phone?',
              answer:
                'Yes. While building and configuring relational databases is much easier on a desktop computer, once set up, the Notion mobile app (iOS and Android) lets you view follow-ups, look up client phone numbers, and drag deals across Kanban stages seamlessly.',
            },
            {
              question: 'Is Notion better than HubSpot for a solo freelancer?',
              answer:
                'For most solo freelancers, yes. HubSpot’s free tier is filled with marketing upsells and is built for dedicated sales teams. Notion allows you to manage the entire client relationship—from proposal to project delivery notes—in one private, zero-cost workspace.',
            },
            {
              question: 'What happens when a deal is Won? Does it automatically create a project?',
              answer:
                'In Notion’s Free plan, transitioning a Won deal into an active Project is a manual step that takes approximately 30 seconds. You move the deal stage to "Won", open your Projects database, add a new project, and link it to the client contact.',
            },
          ]}
        />
      </section>

      {/* Author Bio */}
      <AuthorBox />
    </div>
  );
}
