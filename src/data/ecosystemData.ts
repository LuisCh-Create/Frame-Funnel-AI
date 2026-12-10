export type PhaseId = 'phase-1' | 'phase-2' | 'phase-3' | 'phase-4';
export type PathwayId = 'full' | 'audit-funnel' | 'creative-loop' | 'ai-points';

export interface EcosystemNode {
  id: string;
  phaseId: PhaseId;
  kicker: string;
  title: string;
  subtitle?: string;
  summary: string;
  flowLabel: string;
  flowValue: string;
  isAiPoint?: boolean;
  aiTag?: string;
  pathways: PathwayId[];
  detail: {
    inputsLabel: string;
    inputs: string[];
    toolsLabel: string;
    tools: string[];
    outputsLabel: string;
    outputs: string[];
    strategicRoleLabel: string;
    strategicRole: string;
    extraSection?: {
      label: string;
      items: string[];
    };
    workflowSteps?: string[];
  };
}

export interface EcosystemPhase {
  id: PhaseId;
  stepNumber: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  accentHex: string;
  headerBgClass: string;
  borderAccentClass: string;
}

export interface EcosystemConnection {
  id: string;
  from: string;
  to: string;
  type: 'data' | 'ai' | 'feedback';
  pathways: PathwayId[];
}

export const ECOSYSTEM_PHASES: EcosystemPhase[] = [
  {
    id: 'phase-1',
    stepNumber: 'PHASE 1',
    shortLabel: 'DATA COLLECTION & SOURCES',
    title: 'Data Collection & Sources',
    subtitle: 'Where prospects and performance data enter the ecosystem',
    accentHex: '#3b82f6',
    headerBgClass: 'bg-[#162742] border-[#264370]',
    borderAccentClass: 'border-[#3b82f6]/50',
  },
  {
    id: 'phase-2',
    stepNumber: 'PHASE 2',
    shortLabel: 'UNIFY & GENERATE INSIGHTS',
    title: 'Unify & Generate Insights',
    subtitle: 'Turn fragmented marketing data into business intelligence',
    accentHex: '#d97706',
    headerBgClass: 'bg-[#45310f] border-[#785419]',
    borderAccentClass: 'border-[#d97706]/50',
  },
  {
    id: 'phase-3',
    stepNumber: 'PHASE 3',
    shortLabel: 'AUTOMATION & AI ACTIVATION',
    title: 'Automation & AI Activation',
    subtitle: 'Convert insight into action automatically',
    accentHex: '#ea580c',
    headerBgClass: 'bg-[#4a1d0b] border-[#853212]',
    borderAccentClass: 'border-[#ea580c]/50',
  },
  {
    id: 'phase-4',
    stepNumber: 'PHASE 4',
    shortLabel: 'CUSTOMER INTERACTION',
    title: 'Customer Interaction',
    subtitle: 'Where revenue is created',
    accentHex: '#10b981',
    headerBgClass: 'bg-[#123624] border-[#1f5c3d]',
    borderAccentClass: 'border-[#10b981]/50',
  },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  // ================= PHASE 1 =================
  {
    id: 'website-landing',
    phaseId: 'phase-1',
    kicker: 'Website & Landing Pages',
    title: 'Wix & Conversion Pages',
    subtitle: 'Platform: Wix',
    summary:
      'Captures Discovery Call bookings, Audit requests, lead forms, and resource downloads with full behavioral session tracking.',
    flowLabel: 'Captured',
    flowValue: 'Calls, Audits, Leads & Downloads via GA4 + Clarity',
    pathways: ['full', 'audit-funnel', 'creative-loop'],
    detail: {
      inputsLabel: 'Data Captured',
      inputs: [
        'Discovery Call bookings',
        'Audit requests',
        'Lead form submissions',
        'Resource downloads',
      ],
      toolsLabel: 'Platform & Tools',
      tools: ['Wix', 'Google Tag Manager', 'GA4', 'Microsoft Clarity'],
      outputsLabel: 'Downstream Payload',
      outputs: [
        'Event-tagged conversion triggers to Google Ads & Meta Ads',
        'Heatmap & scroll-depth diagnostics via Microsoft Clarity',
        'Qualified form payloads routed to CRM & Audit workflow',
      ],
      strategicRoleLabel: 'Role in Operating System',
      strategicRole:
        'Acts as the primary first-party conversion surface, pairing Wix landing speed with GTM, GA4, and Clarity to verify what drives booked calls.',
    },
  },
  {
    id: 'paid-media',
    phaseId: 'phase-1',
    kicker: 'Paid Media Platforms',
    title: 'Google Ads & Meta Ads',
    subtitle: 'Search, PMax, YouTube, FB & IG',
    summary:
      'Captures top-of-funnel attention and high-intent demand across Google Search, Performance Max, YouTube, Facebook, and Instagram.',
    flowLabel: 'Captured',
    flowValue: 'Impressions, CTR, CPC, Conversions & Revenue',
    pathways: ['full', 'creative-loop'],
    detail: {
      inputsLabel: 'Channels Active',
      inputs: [
        'Google Ads: Search, Performance Max & YouTube',
        'Meta Ads: Facebook & Instagram',
      ],
      toolsLabel: 'Metrics & Revenue Captured',
      tools: ['Impressions', 'CTR', 'CPC', 'Conversions', 'Revenue'],
      outputsLabel: 'Data Fed to Intelligence Layer',
      outputs: [
        'Daily ad-level spend and ROAS efficiency telemetry',
        '3-second hook and hold-rate benchmarks per creative cut',
        'Channel attribution signals into Looker Studio & Power BI',
      ],
      strategicRoleLabel: 'Role in Operating System',
      strategicRole:
        'Supplies the paid acquisition signal stream—measuring every dollar spent against real downstream conversions and revenue.',
    },
  },
  {
    id: 'crm-leads',
    phaseId: 'phase-1',
    kicker: 'CRM & Lead Sources',
    title: 'CRM Pipeline & Attribution',
    subtitle: 'HubSpot, GoHighLevel, Monday.com',
    summary:
      'Tracks every prospect from initial touchpoint through lead scoring, pipeline progression, and closed revenue.',
    flowLabel: 'Captured',
    flowValue: 'Lead Source, Quality, Pipeline Stage & Revenue',
    pathways: ['full', 'audit-funnel'],
    detail: {
      inputsLabel: 'Data Captured',
      inputs: ['Lead source', 'Lead quality', 'Pipeline stage', 'Revenue'],
      toolsLabel: 'CRM Stack',
      tools: ['HubSpot CRM', 'GoHighLevel', 'Monday.com CRM'],
      outputsLabel: 'Pipeline Intelligence',
      outputs: [
        'Closed-won deal revenue matched back to original ad creative',
        'Lead-to-discovery-call qualification ratios',
        'Automated trigger events for audit fulfilment & follow-ups',
      ],
      strategicRoleLabel: 'Role in Operating System',
      strategicRole:
        'Connects marketing clicks to real commercial cashflow, ensuring optimization targets qualified pipeline value rather than cheap vanity leads.',
    },
  },
  {
    id: 'content-assets',
    phaseId: 'phase-1',
    kicker: 'Content & Video Assets',
    title: 'Storytelling & Proof Library',
    subtitle: 'Case Studies, Audits, Founder Films',
    summary:
      'Captures engagement and conversion influence across case studies, audit walkthroughs, founder films, and client testimonials.',
    flowLabel: 'Captured',
    flowValue: 'Engagement, Watch Time, Clicks & Conversion Influence',
    pathways: ['full', 'creative-loop'],
    detail: {
      inputsLabel: 'Content Sources',
      inputs: [
        'Case studies',
        'Audit videos',
        'Founder content',
        'Client testimonials',
      ],
      toolsLabel: 'Data Captured',
      tools: ['Engagement', 'Watch time', 'Clicks', 'Conversion influence'],
      outputsLabel: 'Creative & Authority Signals',
      outputs: [
        'Top-performing narrative beats fed to the AI Content Engine',
        'High-retention founder clips promoted into paid retargeting',
        'Proof assets embedded directly into Discovery Call sequences',
      ],
      strategicRoleLabel: 'Role in Operating System',
      strategicRole:
        'Measures how cinema-grade storytelling and authority proof warm prospects before they ever step onto a sales call.',
    },
  },

  // ================= PHASE 2 =================
  {
    id: 'unified-dashboard',
    phaseId: 'phase-2',
    kicker: 'Intelligence Layer',
    title: 'Unified Marketing Dashboard',
    subtitle: 'Looker Studio, Power BI, AgencyAnalytics',
    summary:
      'Combines Google Ads, Meta Ads, CRM, Website Analytics, and Call Bookings into a single source of commercial truth.',
    flowLabel: 'Outputs',
    flowValue: 'ROAS, CPA, CAC, Pipeline Value & Channel Attribution',
    pathways: ['full', 'audit-funnel', 'creative-loop'],
    detail: {
      inputsLabel: 'Data Sources Combined',
      inputs: [
        'Google Ads',
        'Meta Ads',
        'CRM',
        'Website Analytics',
        'Call Bookings',
      ],
      toolsLabel: 'BI & Reporting Tools',
      tools: ['Looker Studio', 'Power BI', 'AgencyAnalytics'],
      outputsLabel: 'Core Financial Outputs',
      outputs: [
        'ROAS (Return on Ad Spend)',
        'CPA (Cost Per Acquisition)',
        'CAC (Customer Acquisition Cost)',
        'Pipeline Value',
        'Attribution by Channel',
      ],
      strategicRoleLabel: 'Role in Operating System',
      strategicRole:
        'Eliminates fragmented platform spreadsheets by unifying ad spend, website behavior, call bookings, and closed CRM revenue in one dashboard.',
    },
  },
  {
    id: 'ai-opportunity-engine',
    phaseId: 'phase-2',
    kicker: 'Intelligence Layer',
    title: 'AI Opportunity Engine',
    subtitle: 'GPT Analysis, Power BI & MS Copilot',
    summary:
      'Continuously audits ad trends, funnel drop-offs, creative fatigue, landing pages, and audience quality to surface profitable moves.',
    flowLabel: 'Outputs',
    flowValue: 'Budget Shifts, Creative Recs, Scaling & Alerts',
    isAiPoint: true,
    aiTag: 'AI Engine 01',
    pathways: ['full', 'creative-loop', 'ai-points'],
    detail: {
      inputsLabel: 'What It Analyzes',
      inputs: [
        'Ad performance trends',
        'Funnel drop-offs',
        'Creative fatigue',
        'Landing page performance',
        'Audience quality',
      ],
      toolsLabel: 'AI Intelligence Stack',
      tools: ['GPT-powered analysis', 'Power BI Copilot', 'Microsoft Copilot'],
      outputsLabel: 'Actionable Recommendations',
      outputs: [
        'Budget shift recommendations',
        'Creative recommendations',
        'Scaling opportunities',
        'Optimization alerts',
      ],
      strategicRoleLabel: 'Role of AI at This Node',
      strategicRole:
        'Detects fatigue and funnel leaks days before human media buyers spot them, issuing concrete budget reallocation and creative iteration triggers.',
    },
  },

  // ================= PHASE 3 =================
  {
    id: 'lead-nurture',
    phaseId: 'phase-3',
    kicker: 'Workflow Automation',
    title: 'Lead Nurture Automation',
    subtitle: 'Trigger: New Audit Request',
    summary:
      'Turns every new audit request into an automated confirmation, audit delivery, discovery invite, and proposal sequence.',
    flowLabel: 'Workflow',
    flowValue: 'Audit → Email → Fulfilment → Call Invite → Follow-up → Proposal',
    pathways: ['full', 'audit-funnel'],
    detail: {
      inputsLabel: 'Trigger & Automation Stack',
      inputs: ['Trigger: New Audit Request from Wix or Meta/Google Lead Form'],
      toolsLabel: 'Automation Tools',
      tools: ['HubSpot', 'Mailchimp', 'GoHighLevel'],
      outputsLabel: 'Automated Outcomes',
      outputs: [
        'Zero-latency confirmation and expectation setting',
        'Structured audit video delivery & calendar booking prompts',
        'Consistent multi-touch follow-up until proposal stage',
      ],
      workflowSteps: [
        'Audit Request',
        'Confirmation Email',
        'Audit Fulfilment',
        'Discovery Call Invite',
        'Follow-up Sequence',
        'Proposal Opportunity',
      ],
      strategicRoleLabel: 'Role in Operating System',
      strategicRole:
        'Guarantees zero lead leakage between initial interest and booked strategy call through deterministic CRM and email sequences.',
    },
  },
  {
    id: 'ai-content-engine',
    phaseId: 'phase-3',
    kicker: 'Generative Activation',
    title: 'AI-Powered Content Engine',
    subtitle: 'Copilot, ChatGPT & Canva',
    summary:
      'Transforms raw case studies, client wins, and ad insights into multi-channel authority assets and fresh creative concepts.',
    flowLabel: 'Outputs',
    flowValue: 'LinkedIn, Blogs, Newsletters & Ad Creatives',
    isAiPoint: true,
    aiTag: 'AI Engine 02',
    pathways: ['full', 'creative-loop', 'ai-points'],
    detail: {
      inputsLabel: 'Source Inputs',
      inputs: ['Case studies', 'Client wins', 'Ad insights'],
      toolsLabel: 'AI Production Stack',
      tools: ['Copilot', 'ChatGPT', 'Canva'],
      outputsLabel: 'Published Content Outputs',
      outputs: [
        'LinkedIn posts',
        'Blog articles',
        'Email newsletters',
        'Ad creatives',
      ],
      strategicRoleLabel: 'Role of AI at This Node',
      strategicRole:
        'Multiplies every verified client win into high-conviction thought leadership and commercial messaging variants without agency bottlenecks.',
    },
  },
  {
    id: 'creative-performance-system',
    phaseId: 'phase-3',
    kicker: 'Creative Loop',
    title: 'Creative Performance System',
    subtitle: 'Motion, Triple Whale & GA4',
    summary:
      'Monitors live Meta, Google, and landing page signals to isolate winning hooks, flag fatigue early, and generate new creative briefs.',
    flowLabel: 'Outputs',
    flowValue: 'Winning Hooks, Top Creatives, Fatigue Alerts & Briefs',
    isAiPoint: true,
    aiTag: 'AI Engine 03',
    pathways: ['full', 'creative-loop', 'ai-points'],
    detail: {
      inputsLabel: 'Performance Inputs',
      inputs: ['Meta Ads', 'Google Ads', 'Landing Pages'],
      toolsLabel: 'Creative Analytics Tools',
      tools: ['Motion', 'Triple Whale', 'GA4'],
      outputsLabel: 'Creative Loop Outputs',
      outputs: [
        'Winning hooks',
        'Best-performing creatives',
        'Creative fatigue alerts',
        'New creative briefs',
      ],
      strategicRoleLabel: 'Role of AI & Analytics at This Node',
      strategicRole:
        'Closes the gap between filmmaking and media buying by turning frame-by-frame watch data into structured next-sprint commercial briefs.',
    },
  },

  // ================= PHASE 4 =================
  {
    id: 'discovery-call-funnel',
    phaseId: 'phase-4',
    kicker: 'Documented Customer Journey',
    title: 'Discovery Call Funnel',
    subtitle: 'Revenue Conversion Pathway',
    summary:
      'Guides qualified prospects smoothly from initial lead and audit review through strategy call, proposal, client onboarding, and case study.',
    flowLabel: 'Journey',
    flowValue: 'Lead → Audit → Discovery Call → Proposal → Client → Case Study',
    pathways: ['full', 'audit-funnel'],
    detail: {
      inputsLabel: 'Journey Entry',
      inputs: [
        'Warm prospects pre-framed by Audit walkthrough & Founder Film',
        'Pre-qualified spend & bottleneck data from intake forms',
      ],
      toolsLabel: 'Journey Milestones',
      tools: [
        'Lead',
        'Audit',
        'Discovery Call',
        'Proposal',
        'Client',
        'Case Study',
      ],
      outputsLabel: 'Commercial Outcomes',
      outputs: [
        'High show-up rates driven by tailored pre-call audits',
        'Signed retainers for FRAME™, FUNNEL™, or FRAME + FUNNEL™',
        'New documented Case Study feeding back into Phase 1 & 3',
      ],
      workflowSteps: [
        'Lead',
        'Audit',
        'Discovery Call',
        'Proposal',
        'Client',
        'Case Study',
      ],
      strategicRoleLabel: 'Source & Alignment',
      strategicRole:
        'Directly mirrors Frame & Funnel’s documented customer journey, converting attention and intelligence into predictable client revenue.',
    },
  },
  {
    id: 'client-reporting',
    phaseId: 'phase-4',
    kicker: 'Transparency Positioning',
    title: 'Client Reporting Experience',
    subtitle: 'Executive Dashboards & Attribution',
    summary:
      'Delivers crystal-clear monthly reports, live executive dashboards, attribution summaries, and direct revenue tracking.',
    flowLabel: 'Delivered',
    flowValue: 'Monthly Reports, Dashboards, Attribution & Revenue Tracking',
    pathways: ['full', 'creative-loop'],
    detail: {
      inputsLabel: 'Clients Receive',
      inputs: [
        'Monthly performance reports',
        'Executive dashboards',
        'Attribution summaries',
        'Revenue tracking',
      ],
      toolsLabel: 'Powered By',
      tools: ['Looker Studio', 'Power BI', 'AgencyAnalytics', 'Triple Whale'],
      outputsLabel: 'Retention & Trust Impact',
      outputs: [
        'Zero ambiguity on blended ROAS, CAC, and net pipeline impact',
        'Clear creative winner vs. loser breakdowns every sprint',
        'Long-term client retention backed by radical transparency',
      ],
      strategicRoleLabel: 'Brand Positioning Alignment',
      strategicRole:
        'Directly reinforces Frame & Funnel’s transparency-based positioning—clients always know where every ad dollar went and what it returned.',
    },
  },
  {
    id: 'community-thought-leadership',
    phaseId: 'phase-4',
    kicker: 'Authority & Distribution',
    title: 'Community & Thought Leadership',
    subtitle: 'LinkedIn, YouTube, Newsletter & Blog',
    summary:
      'Distributes category-defining founder perspectives across four core channels to build demand before prospects ever search for an agency.',
    flowLabel: 'Channels',
    flowValue: 'LinkedIn · YouTube · Newsletter · Blog',
    pathways: ['full', 'creative-loop'],
    detail: {
      inputsLabel: 'Distribution Channels',
      inputs: ['LinkedIn', 'YouTube', 'Newsletter', 'Blog'],
      toolsLabel: 'Core Content Themes',
      tools: [
        "What your agency isn't telling you",
        'Creative that converts',
        'The numbers behind the pretty',
        'The Adelaide advantage',
      ],
      outputsLabel: 'Strategic Alignment',
      outputs: [
        'Attracts E-Commerce founders, coaches, and Adelaide SMEs organically',
        'Demonstrates "Hollywood storytelling, Adelaide pricing" in public',
        'Feeds organic visitors and high-intent leads back into Phase 1',
      ],
      strategicRoleLabel: 'Content Strategy Alignment',
      strategicRole:
        'These four themes align directly with Frame & Funnel’s recommended content strategy, compounding inbound trust and lowering paid CAC.',
    },
  },
];

export const ECOSYSTEM_CONNECTIONS: EcosystemConnection[] = [
  // Phase 1 -> Phase 2
  { id: 'c1', from: 'website-landing', to: 'unified-dashboard', type: 'data', pathways: ['full', 'audit-funnel', 'creative-loop'] },
  { id: 'c2', from: 'paid-media', to: 'unified-dashboard', type: 'data', pathways: ['full', 'creative-loop'] },
  { id: 'c3', from: 'crm-leads', to: 'unified-dashboard', type: 'data', pathways: ['full', 'audit-funnel'] },
  { id: 'c4', from: 'paid-media', to: 'ai-opportunity-engine', type: 'ai', pathways: ['full', 'creative-loop', 'ai-points'] },
  { id: 'c5', from: 'content-assets', to: 'ai-opportunity-engine', type: 'ai', pathways: ['full', 'creative-loop', 'ai-points'] },

  // Phase 2 internal
  { id: 'c6', from: 'unified-dashboard', to: 'ai-opportunity-engine', type: 'ai', pathways: ['full', 'creative-loop', 'ai-points'] },

  // Phase 2 -> Phase 3
  { id: 'c7', from: 'unified-dashboard', to: 'lead-nurture', type: 'data', pathways: ['full', 'audit-funnel'] },
  { id: 'c8', from: 'ai-opportunity-engine', to: 'ai-content-engine', type: 'ai', pathways: ['full', 'creative-loop', 'ai-points'] },
  { id: 'c9', from: 'ai-opportunity-engine', to: 'creative-performance-system', type: 'ai', pathways: ['full', 'creative-loop', 'ai-points'] },

  // Phase 3 -> Phase 4
  { id: 'c10', from: 'lead-nurture', to: 'discovery-call-funnel', type: 'data', pathways: ['full', 'audit-funnel'] },
  { id: 'c11', from: 'creative-performance-system', to: 'client-reporting', type: 'ai', pathways: ['full', 'creative-loop', 'ai-points'] },
  { id: 'c12', from: 'ai-content-engine', to: 'community-thought-leadership', type: 'ai', pathways: ['full', 'creative-loop', 'ai-points'] },
];

export const ECOSYSTEM_PATHWAYS: {
  id: PathwayId;
  label: string;
  description: string;
}[] = [
  {
    id: 'full',
    label: 'Full Operating System',
    description:
      'Viewing all 12 interconnected nodes across Data Collection, Unification & AI Insights, Automation, and Customer Interaction. Click any card below to inspect its data flow.',
  },
  {
    id: 'audit-funnel',
    label: 'Pathway A: Audit-to-Client Revenue Loop',
    description:
      'Traces how a Wix Audit Request flows through GA4 & CRM into the Unified Dashboard, triggers automated HubSpot/GoHighLevel follow-ups, and closes inside the Discovery Call Funnel.',
  },
  {
    id: 'creative-loop',
    label: 'Pathway B: Creative Fatigue to AI Scale',
    description:
      'Traces how Meta & Google Ads telemetry and Video Assets feed the AI Opportunity Engine, triggering Motion/Triple Whale creative briefs, new AI content, and transparent Client Reporting.',
  },
  {
    id: 'ai-points',
    label: 'Highlight AI Activation Engines',
    description:
      'Isolates the three AI engines turning raw marketing data into budget recommendations, multi-channel content, and winning creative briefs.',
  },
];

export const ARCHITECTURE_STEPS = [
  {
    step: 1,
    title: 'Collect: Capture First-Party, Paid & Content Signals',
    desc: 'Wix conversion pages (GA4, GTM, Clarity), Meta & Google Ads, CRM pipelines (HubSpot, GoHighLevel, Monday.com), and video assets stream clean telemetry.',
  },
  {
    step: 2,
    title: 'Unify & Analyze: Build the Intelligence Layer',
    desc: 'Looker Studio, Power BI, and AgencyAnalytics unify ROAS, CAC, and Pipeline Value while the AI Opportunity Engine spots fatigue, funnel leaks, and budget shifts.',
  },
  {
    step: 3,
    title: 'Automate & Activate: Deploy Workflows & AI Content',
    desc: 'Audit requests trigger automated CRM follow-ups while the AI Content Engine and Creative Performance System (Motion, Triple Whale) generate fresh hooks and briefs.',
  },
  {
    step: 4,
    title: 'Convert & Compound: Drive Revenue & Close the Loop',
    desc: 'Prospects convert via the Discovery Call Funnel, clients experience transparent executive reporting, and new case studies plus thought leadership feed back into Phase 1.',
  },
];
