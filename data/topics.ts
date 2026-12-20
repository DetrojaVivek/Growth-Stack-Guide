import { TopicPillar, TopicPillarSlug } from '@/lib/types';

export const CORE_PILLAR_SLUGS: TopicPillarSlug[] = [
  'ai-tools-launches',
  'free-ai-tools',
  'open-source-github',
  'ai-agents',
  'ai-coding',
  'ai-automation-future',
];

export const LEGACY_PILLAR_SLUGS: TopicPillarSlug[] = [
  'ai-productivity',
  'notion-systems',
  'freelancer-systems',
  'solopreneur-operations',
  'software-guides',
];

export const TOPIC_PILLARS: Record<TopicPillarSlug, TopicPillar> = {
  'ai-tools-launches': {
    slug: 'ai-tools-launches',
    title: 'AI Tools & Feature Updates',
    categoryName: 'AI Launches',
    badge: 'Launches & Updates',
    blueprintCount: 'New Releases',
    accentColor: '#2563EB',
    accentBg: '#EFF6FF',
    iconName: 'Sparkles',
    coverImage: '/images/guides/best-ai-writing-tools-freelancers-2026.jpg',
    description:
      'Independent breakdowns of newly launched AI tools and recently updated AI features—what actually changed, pricing limits, and whether it is worth switching.',
    longDescription:
      'Hundreds of AI products launch every week, and existing platforms quietly ship major feature updates that change workflows overnight. We cut through announcement hype with dated, clear reviews covering what is genuinely new, free-tier availability worldwide, real limitations, and practical alternatives.',
    systemSOPs: [
      'New AI Tool Launches: Launch Date, Core Capability & Free Tier Verification',
      'Feature Update Logs: What Changed, Who It Helps & Trade-Offs',
      'Side-by-Side Comparisons Against Established Tools',
      'Honest Limitations: Caps, Privacy Considerations & Lock-In Risks',
    ],
    faqs: [
      {
        question: 'How do you decide which newly launched AI tools to cover?',
        answer:
          'We prioritize tools that solve a concrete problem for builders, creators, developers, or freelancers—especially those with a usable free tier, transparent pricing, or an open-source codebase.',
      },
      {
        question: 'Do you accept paid sponsorships for launch reviews?',
        answer:
          'No. Vendors cannot pay for positive verdicts or rankings. If a tool is reviewed early before full local testing, we label it clearly as a Reviewed Docs & Demo or Early Demo Analysis post.',
      },
    ],
  },
  'free-ai-tools': {
    slug: 'free-ai-tools',
    title: 'Free & Practical AI Tools',
    categoryName: 'Free AI Tools',
    badge: 'Free & Practical',
    blueprintCount: 'Zero-Cost Picks',
    accentColor: '#059669',
    accentBg: '#ECFDF5',
    iconName: 'Gift',
    coverImage: '/images/guides/50-ai-prompt-vault-claude-chatgpt.jpg',
    description:
      'Genuinely useful free AI tools and zero-cost utilities that replace repetitive manual tasks—no hidden paywalls, no fake "free trial" bait.',
    longDescription:
      'Many lists advertise "free" AI tools that lock every real feature behind a credit card. This hub highlights tools with genuine free tiers, generous local execution options, and practical task-automation value so global readers can eliminate repetitive manual work on a $0 budget.',
    systemSOPs: [
      'Real Free-Tier Audits: Exact Daily/Monthly Limits Disclosed',
      'Replacing Repetitive Manual Tasks: Triage, Formatting, Research & Extraction',
      'Privacy & Export Checks: Knowing How Your Inputs Are Handled',
      'Zero-Subscription Alternatives to Bloated Monthly SaaS',
    ],
    faqs: [
      {
        question: 'How do you verify a tool is genuinely free?',
        answer:
          'We explicitly document what is included on the free tier, daily or monthly usage caps, watermark or export limits, and whether a credit card or region lock is required.',
      },
      {
        question: 'Are these tools available globally?',
        answer:
          'We note regional restrictions, self-hosted alternatives, and browser-based options whenever a popular tool limits access in specific countries.',
      },
    ],
  },
  'open-source-github': {
    slug: 'open-source-github',
    title: 'Open-Source AI & GitHub Repos',
    categoryName: 'Open Source',
    badge: 'GitHub & OSS',
    blueprintCount: 'Open Projects',
    accentColor: '#4F46E5',
    accentBg: '#EEF2FF',
    iconName: 'GitBranch',
    coverImage: '/images/guides/notion-vs-dedicated-crm-comparison-matrix.jpg',
    description:
      'Curated open-source AI projects and standout GitHub repositories—covering license checks, setup difficulty, self-hosting options, and practical use cases.',
    longDescription:
      'The open-source community ships some of the most capable AI models, developer utilities, local runners, and agent frameworks available. We spotlight interesting GitHub repositories and open-source AI projects with plain-English explanations, license clarity, maintenance checks, and honest setup notes.',
    systemSOPs: [
      'Repository Vetting: License Type, Maintenance Activity & Stack Overview',
      'Quickstart Walkthroughs: Local Install, Docker & Cloud Options',
      'Security & Privacy Checklists Before Running Third-Party Code',
      'Comparing Open-Source Alternatives to Closed Paid Tools',
    ],
    faqs: [
      {
        question: 'Do I need to be a senior developer to use open-source AI tools?',
        answer:
          'Not always. Many repositories offer desktop installers, web demos, or one-command setups. We label setup difficulty clearly on every guide so you know what to expect before installing.',
      },
      {
        question: 'Why do you highlight software licenses like MIT or Apache-2.0?',
        answer:
          'Checking the license tells you whether you can safely use, modify, or self-host a project for personal or commercial work without surprise restrictions.',
      },
    ],
  },
  'ai-agents': {
    slug: 'ai-agents',
    title: 'AI Agents & Task Workflows',
    categoryName: 'AI Agents',
    badge: 'Useful Agents',
    blueprintCount: 'Agent Guides',
    accentColor: '#7C3AED',
    accentBg: '#F5F3FF',
    iconName: 'Bot',
    coverImage: '/images/guides/ai-weekly-planning-sprint-claude-chatgpt.jpg',
    description:
      'Practical AI agents that actually complete useful work—research synthesis, browser tasks, coding assistance, triage, and multi-step operational loops.',
    longDescription:
      'Not every "autonomous agent" demo holds up in real life. We focus on AI agents that perform reliable, verifiable tasks with clear human-in-the-loop checkpoints, reproducible setup instructions, and realistic discussion of edge cases and failure modes.',
    systemSOPs: [
      'Task-Scoped Agents: Scoping Inputs, Tools & Safe Guardrails',
      'Multi-Step Workflows: Research, Summarization, Triage & Extraction',
      'Cost & Rate-Limit Control: Avoiding Runaway API Bills',
      'Failure-Mode Audits: Human Review Checkpoints That Matter',
    ],
    faqs: [
      {
        question: 'Are AI agents ready to run completely unsupervised?',
        answer:
          'For low-stakes drafts or data extraction, often yes. For external emails, code deployments, payments, or file deletion, we always recommend explicit human approval gates.',
      },
      {
        question: 'Can I build useful agent workflows without expensive API bills?',
        answer:
          'Yes. We highlight free-tier models, local open-source runners, and lightweight scheduled workflows alongside paid API setups.',
      },
    ],
  },
  'ai-coding': {
    slug: 'ai-coding',
    title: 'Claude Code & AI Coding Workflows',
    categoryName: 'AI Coding',
    badge: 'Dev Workflows',
    blueprintCount: 'Coding Guides',
    accentColor: '#0F766E',
    accentBg: '#F0FDFA',
    iconName: 'Terminal',
    coverImage: '/images/guides/solopreneur-operations-system-dashboard.jpg',
    description:
      'Real-world Claude Code setups, CLI agent habits, prompt patterns, context management, and AI-assisted coding workflows that ship reliable software.',
    longDescription:
      'AI coding tools save enormous time when paired with disciplined workflows—and create messy technical debt when used blindly. This pillar documents practical Claude Code configurations, verification loops, repo conventions, debugging workflows, and tool comparisons for solo builders and developers.',
    systemSOPs: [
      'Claude Code Workflows: Context Hygiene, Rules Files & Safe Diffs',
      'AI-Assisted Debugging: Reproduce, Isolate, Patch & Verify Loops',
      'Testing & Guardrails: Catching Hallucinated APIs Before Shipping',
      'IDE & CLI Stack Comparisons: Balancing Speed, Privacy & Cost',
    ],
    faqs: [
      {
        question: 'Do these AI coding guides work for solo builders and non-traditional developers?',
        answer:
          'Yes. We explain terminal steps clearly, highlight free or low-cost options, and focus on safe verification habits so you understand every change before shipping.',
      },
      {
        question: 'Which tools are covered besides Claude Code?',
        answer:
          'Alongside Claude Code, we compare open-source CLI coding agents, IDE assistants, and local-model coding setups when they offer strong practical value.',
      },
    ],
  },
  'ai-automation-future': {
    slug: 'ai-automation-future',
    title: 'AI Automation & Future Tech Demos',
    categoryName: 'Automation & Tech',
    badge: 'Automation & Demos',
    blueprintCount: 'Workflows & Demos',
    accentColor: '#D97706',
    accentBg: '#FFFBEB',
    iconName: 'Workflow',
    coverImage: '/images/guides/notion-ai-meeting-notes-action-items-dashboard.jpg',
    description:
      'AI automation pipelines for creators and freelancers to kill repetitive tasks, plus honest breakdowns of intriguing future technology demonstrations.',
    longDescription:
      'Two lenses on what comes next: practical automation playbooks you can deploy today (repurposing content, client triage, document handling, scheduling) and grounded analyses of emerging technology demos—separating what works right now from early lab prototypes.',
    systemSOPs: [
      'Creator & Freelancer Automation: Content, Research & Admin Pipelines',
      'No-Code & Low-Code Recipes: Webhooks, Scheduled Tasks & Local Scripts',
      'Future Tech Demo Breakdowns: Source Paper, Lab Demo & Reality Check',
      'Adoption Timeline: Ready Today vs. Watchlist vs. Pure Research',
    ],
    faqs: [
      {
        question: 'How do you handle early technology demos that are not publicly released yet?',
        answer:
          'Every future-tech post carries a clear Early Demo Analysis label, links directly to the primary announcement or research source, and explains what is proven today versus still experimental.',
      },
      {
        question: 'Can creators and freelancers automate tasks without learning heavy code?',
        answer:
          'Yes. We include visual no-code workflows, copy-paste prompt templates, and beginner-friendly scripts clearly tagged by skill level.',
      },
    ],
  },
  'ai-productivity': {
    slug: 'ai-productivity',
    title: 'AI Productivity Systems',
    categoryName: 'AI Productivity',
    badge: 'AI Automation Hub',
    blueprintCount: '3 Master Systems • 50+ Prompts',
    accentColor: '#3B9EFF',
    accentBg: '#EBF5FF',
    iconName: 'Zap',
    coverImage: '/images/guides/ai-weekly-planning-sprint-claude-chatgpt.jpg',
    description:
      'Field-tested prompt chains, autonomous workflow automations, and weekly planning systems that eliminate administrative overhead.',
    longDescription:
      'Generic one-line AI prompts produce generic, robotic copy that your audience immediately tunes out. We build structured, multi-step prompt chains for Claude and ChatGPT that feed context, voice constraints, and structural rubrics into every generation. Our AI systems focus on practical leverage: drafting newsletters in minutes, outlining SEO guides, and automating client meeting recaps.',
    systemSOPs: [
      'Chain-of-Thought Prompting: Context + Constraints + Few-Shot Examples',
      'Newsletter First-Draft System: Generating Authentic Tone in 15 Minutes',
      'Meeting Prep & Synthesis Chains: Converting Raw Notes into Action Items',
      'Anti-Burnout Automation: Automated Calendar Time-Blocking Workflows',
    ],
    faqs: [
      {
        question: 'Which AI models are these workflows built for?',
        answer:
          'Our prompt chains are tested primarily on Claude and ChatGPT, and they work effectively on free tiers and Google Gemini as well.',
      },
      {
        question: 'How do you avoid robotic, generic AI phrasing?',
        answer:
          'We use negative constraint prompting (banning AI clichés like "delve into", "tapestry", "game-changer") and supply explicit stylistic voice samples in every system.',
      },
      {
        question: 'Are there paid software requirements for these AI workflows?',
        answer:
          'No. Every prompt chain in our 50+ Prompt Vault can be executed in the free web interfaces of ChatGPT or Claude.',
      },
      {
        question: 'Can I use these AI prompt chains for client deliverables?',
        answer:
          'Yes. However, we advocate using AI strictly for first-draft generation, structure outlines, and transcript synthesis. Always conduct manual editorial review and fact-checking before delivering work to clients.',
      },
    ],
  },
  'notion-systems': {
    slug: 'notion-systems',
    title: 'Notion Business Systems',
    categoryName: 'Notion Systems',
    badge: 'Second Brain Hub',
    blueprintCount: '15+ Blueprints',
    accentColor: '#6C4DFF',
    accentBg: '#F3F0FF',
    iconName: 'Brain',
    coverImage: '/images/guides/minimal-5-property-notion-freelancer-crm.jpg',
    description:
      'Turn chaotic digital notes into an interconnected Second Brain. Master relational databases, habit tracking formulas, and minimal workspace architecture.',
    longDescription:
      'Notion is the premier digital workspace for solo operators, but without proper database architecture, it quickly devolves into an unmanageable mess of nested pages. Our Notion blueprints provide battle-tested, relational templates designed to eliminate cognitive fatigue, organize daily tasks into clear Eisenhower matrices, and automate content pipelines.',
    systemSOPs: [
      'Relational Database Architecture: Connecting Tasks to High-Level Projects',
      'Daily Command Center: Dynamic "Today" Views & Quick Capture Inboxes',
      'Habit & Energy Tracking: Formula 2.0 Progress Rings and Streak Meters',
      'Minimalist Workspaces: Preventing Dashboard Clutter with Archive Filters',
    ],
    faqs: [
      {
        question: 'Do these Notion systems require a paid Notion plan?',
        answer:
          'No. All our Notion architectures and templates are specifically engineered to function 100% within Notion’s free personal tier.',
      },
      {
        question: 'What is a Notion "Second Brain"?',
        answer:
          'A Second Brain is a centralized digital repository inspired by Tiago Forte’s PARA method, allowing you to offload tasks, notes, resources, and projects from your working memory into an interconnected database.',
      },
      {
        question: 'Can I connect these templates to other apps via webhooks?',
        answer:
          'Yes. Because our databases use clean, standardized property naming conventions, you can easily connect them to Make.com, Zapier, or native AI integrations.',
      },
    ],
  },
  'freelancer-systems': {
    slug: 'freelancer-systems',
    title: 'Freelancer Business Systems',
    categoryName: 'Freelance Ops',
    badge: 'Client Ops Hub',
    blueprintCount: '9+ Kits',
    accentColor: '#4F46E5',
    accentBg: '#EEF2FF',
    iconName: 'Briefcase',
    coverImage: '/images/guides/freelance-overdue-invoice-recovery-dashboard.jpg',
    description:
      'Client onboarding portals, plain-English contract agreements, scope boundary protection, and milestone invoice ledgers. Prevent scope creep and eliminate payment delays.',
    longDescription:
      'Freelancers frequently suffer from administrative chaos: lost project agreements, scattered client emails, and delayed invoice payments. Our Freelancer CRM frameworks equip solo service providers with professional, shareable Notion client portals. Keep deliverables transparent, establish crystal-clear scope boundaries, and track payments without paying $50/month for heavy CRM software.',
    systemSOPs: [
      'Overdue Invoice Recovery: 4-Stage Email Escalation Protocol',
      '1-Page Client Portal: Shareable Notion Workspace for Deliverables',
      'Scope Creep Prevention SOP: Defining Boundaries in Plain English',
      'Milestone & Invoice Ledger: Automated Payment Reminders & Logging',
      'Client Onboarding Ritual: From Signed Agreement to Kickoff in 24 Hours',
    ],
    faqs: [
      {
        question: 'Can clients view the portal without a Notion account?',
        answer:
          'Yes. Notion pages can be shared publicly via a secure link so your clients can view project milestones, deliverables, and assets without logging in.',
      },
      {
        question: 'Does this include legal contract advice?',
        answer:
          'Our templates provide plain-English operational agreements covering scope, revisions, and payment terms, but they do not substitute for licensed legal counsel.',
      },
    ],
  },
  'solopreneur-operations': {
    slug: 'solopreneur-operations',
    title: 'Solopreneur Operations OS',
    categoryName: 'Operations OS',
    badge: 'Business OS Hub',
    blueprintCount: '9+ Dashboards',
    accentColor: '#D97706',
    accentBg: '#FEF3C7',
    iconName: 'Target',
    coverImage: '/images/guides/solopreneur-operations-system-dashboard.jpg',
    description:
      'Lean business operating systems for solo digital operators. Sunday weekly review rituals, revenue projection models, and high-impact quarterly OKRs.',
    longDescription:
      'A digital product business succeeds through compounding consistency, not frantic hustle. Our Business OS blueprints deliver the operational scaffolding required to run a high-margin, one-person business. Track monthly revenue, conduct intentional Sunday weekly reviews, and align daily tasks with quarterly financial targets using zero-overhead digital dashboards.',
    systemSOPs: [
      'Sunday Weekly Review Ritual: 15-Minute Operational Retrospective',
      'Revenue & Expense Tracker: Cash Flow Monitoring for Solo Operators',
      'Quarterly OKR Alignment: Connecting 90-Day Goals to Daily Sprints',
      'Digital Product Launch Playbook: Step-by-Step Release Checklist',
    ],
    faqs: [
      {
        question: 'Is this suitable for someone just starting an online business?',
        answer:
          'Yes. In fact, establishing lean operating habits early prevents you from acquiring expensive, redundant software subscriptions as your business grows.',
      },
      {
        question: 'How does the weekly review process work?',
        answer:
          'It is a 15-minute, 3-question audit conducted every Sunday to analyze biggest wins, resolve operational friction, and set the top 3 goals for the coming week.',
      },
    ],
  },
  'software-guides': {
    slug: 'software-guides',
    title: 'AI & Software Decision Guides',
    categoryName: 'Software Guides',
    badge: 'Decision Matrix',
    blueprintCount: '6+ In-Depth Reviews',
    accentColor: '#10B981',
    accentBg: '#EBFBEE',
    iconName: 'PenTool',
    coverImage: '/images/guides/notion-vs-dedicated-crm-comparison-matrix.jpg',
    description:
      'Unbiased, hands-on software evaluations and decision matrices for solo operators. Verified pricing timestamps, honest limitations, and zero sponsor bias.',
    longDescription:
      'Choosing the wrong software wastes hundreds of dollars and dozens of hours migrating data. Our decision guides evaluate tools purely on operational utility for one-person businesses. We test free tiers thoroughly, benchmark speed and limitations, and provide clear trade-off analysis so you can make informed decisions without vendor marketing spin.',
    systemSOPs: [
      'Software Stack Audit: Eliminating Redundant SaaS Subscriptions',
      'Decision Tree: Choosing Between Notion vs Dedicated CRM',
      'LLM Benchmark: Claude vs ChatGPT for Editorial Writing',
      'Automation Platform Matrix: Make.com vs Zapier Cost Optimization',
    ],
    faqs: [
      {
        question: 'Do software companies pay for reviews on Growth Stack Guide?',
        answer:
          'No. We strictly reject paid placements, pre-approved sponsor copy, and sponsored review scores. Every evaluation highlights genuine limitations alongside strengths.',
      },
      {
        question: 'How frequently are software pricing tiers verified?',
        answer:
          'We audit and update pricing structures, feature limits, and free-tier changes monthly, displaying explicit verification timestamps on every guide.',
      },
    ],
  },
};

export function getAllTopicPillars(): TopicPillar[] {
  return Object.values(TOPIC_PILLARS);
}

export function getCoreTopicPillars(): TopicPillar[] {
  return CORE_PILLAR_SLUGS.map((slug) => TOPIC_PILLARS[slug]);
}

export function getLegacyTopicPillars(): TopicPillar[] {
  return LEGACY_PILLAR_SLUGS.map((slug) => TOPIC_PILLARS[slug]);
}

export function getTopicPillarBySlug(slug: string): TopicPillar | null {
  return (TOPIC_PILLARS as Record<string, TopicPillar>)[slug] || null;
}
