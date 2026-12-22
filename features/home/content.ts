/**
 * Owner-supplied AI-agency homepage copy (approved as written, 2026-12-21).
 * Source: "TaskWavePH AI-powered website - Homepage.html". Keep wording verbatim;
 * do not add claims. See docs/superpowers/specs/2026-12-21-ai-agency-homepage-design.md.
 */

export type Agent = {
  id: string;
  name: string;
  role: string;
  ini: string;
  color: string;
  about: string;
  now: string;
  done: string[];
  needs: string;
  human: boolean;
};

export type Room = { name: string; tag: string; agents: Agent[] };

export const hero = {
  eyebrow: "HUMAN-LED · AI-POWERED · OUTCOME-FOCUSED",
  titleLines: ["Pay for progress.", "Not repetitive work."] as const,
  body: "Get the output your business needs, without building a bigger team for every new task. We combine Filipino talent, coordinated AI agents and automation to deliver more meaningful work.",
  primaryCta: "Step inside our AI office",
  secondaryCta: "Define your outcome",
  note: "Human judgment where it matters. Automation where it makes sense.",
  liveTitle: "Live from the AI Office",
  liveStatus: "Agents working",
  decisionLabel: "Needs your decision:",
  decision: "approve next week's content plan",
  chips: ["Inbox sorted", "Leads qualified", "Weekly report sent"],
};

export const heroFeed = [
  {
    name: "Franzh",
    ini: "FR",
    color: "#0D6EFD",
    task: "Sorted the inbox and sent the daily summary",
  },
  {
    name: "Cassy",
    ini: "CA",
    color: "#0891B2",
    task: "Answered the morning support queue",
  },
  {
    name: "Mabel",
    ini: "MA",
    color: "#FFB23E",
    task: "Approved the reports before they reached the client",
  },
  {
    name: "Mikkie",
    ini: "MI",
    color: "#F97316",
    task: "Article Writer · wrote and fact-checked a new draft",
  },
  {
    name: "Community Growth",
    ini: "CG",
    color: "#0D9488",
    task: "Scheduled this week’s community posts",
  },
];

export const pillars = [
  "Agreed deliverables",
  "AI-assisted execution",
  "Human accountability",
  "Measurable progress",
];

export const waveEffect = {
  eyebrow: "THE WAVE EFFECT",
  title: "One client. Three wins. Everyone rides the wave.",
  wins: [
    {
      label: "YOUR BUSINESS",
      title: "You spend less",
      text: "AI agents take over the repetitive hours you're paying for today. No overtime, no weeks of training, no starting over when someone leaves.",
    },
    {
      label: "YOUR OUTPUT",
      title: "You get more done",
      text: "Agents work around the clock and hand over results the moment they're finished. Your week holds more delivered work than ever.",
    },
    {
      label: "OUR PEOPLE",
      title: "Your growth becomes their mission",
      text: "Every AI team is run by Wavemakers, people we hire for their strong will to help businesses grow. They treat your targets like their own.",
    },
  ],
  oldWayTitle: "The old way",
  oldWay: [
    "Hire, train for weeks, hope they stay",
    "Work stops when the shift ends",
    "You pay for hours, not results",
    "You check everything yourself",
  ],
  waveWayTitle: "The Wave way",
  waveWay: [
    "Skilled AI agents ready from day one",
    "Work keeps moving 24/7",
    "You pay for output that gets delivered",
    "Wavemakers check the work before you see it",
  ],
  quote:
    "I built AI agents for my own team first. They saved us so much time that I knew I had to offer them to other businesses.",
  quoteBy: "Rubelyn Aquino, Founder and CEO",
};

export const benefits = {
  title: "Stop paying people to copy, paste and chase. Let AI carry that load.",
  items: [
    {
      icon: "money",
      title: "Save real money",
      text: "Pay for results, not for hours spent on repetitive tasks.",
    },
    {
      icon: "training",
      title: "Skip the training",
      text: "Our agents show up already skilled. No onboarding weeks, no ramp-up.",
    },
    {
      icon: "speed",
      title: "Results right away",
      text: "Agents work on their own and deliver the moment a task is done.",
    },
    {
      icon: "person",
      title: "You stay in charge",
      text: "Anything that needs a human decision comes to you. The rest is handled.",
    },
  ] as const,
};

export const aiServicesIntro = {
  eyebrow: "AI-POWERED SERVICES",
  title: "Same services you trust. Now run by AI agents, checked by people.",
};

export const aiServices = [
  {
    icon: "support",
    title: "AI Customer Support",
    text: "Agents answer FAQs, sort tickets and pass the tricky ones to your team. Day and night.",
  },
  {
    icon: "marketing",
    title: "AI Marketing and Content",
    text: "Posts, articles and video scripts drafted, scheduled and checked before they go live.",
  },
  {
    icon: "code",
    title: "AI Web Development",
    text: "Sites and landing pages built faster with AI, then reviewed by people who know the code.",
  },
  {
    icon: "assistant",
    title: "AI Virtual Assistants",
    text: "Inbox, calendar, research and data entry handled by agents that never need a reminder.",
  },
  {
    icon: "admin",
    title: "AI Admin and Business Support",
    text: "Reports, trackers, invoices and SOPs kept up to date without anyone chasing them.",
  },
  {
    icon: "leads",
    title: "AI Lead Generation and Sales",
    text: "Prospect lists built, leads qualified and follow-ups sent, so your closers only talk to warm buyers.",
  },
] as const;

export const aiServiceTitles = [
  "AI Customer Support",
  "AI Marketing and Content",
  "AI Web Development",
  "AI Virtual Assistants",
  "AI Admin and Business Support",
  "AI Lead Generation and Sales",
] as const;

export type RowTone = "good" | "hot" | "mid" | "low";
export type VideoStep = {
  title: string;
  tool: string;
  text: string;
  rows: { label: string; tag: string; tone: RowTone }[];
  /** Shows the grid of rendered versions under the rows. */
  showsVersions?: boolean;
};

export const videoEngine = {
  eyebrow: "AI VIDEO ENGINE",
  title: "One brief in. Hundreds of ready-to-post videos out.",
  body: "Our AI Video Editor runs the whole content line on its own: finds what's trending, writes the hook, voices it, edits it, checks it and schedules it. You only pick the winners.",
  chips: ["1 brief in", "100+ video versions out", "You approve in minutes"],
  agentLabel: "Video Editor agent",
  pause: "Pause the demo",
  play: "Play the full pipeline",
  phoneLabel: "Demo: a 16-second OneMiners short made by the AI Video Editor",
  demoBadge: "DEMO · MADE BY AI AGENTS",
  caption: [
    "Sample short for our client OneMiners.",
    "Voice, edit and captions made by the agent.",
  ],
  phone: {
    hookWords: ["Your", "miner", "is", "LOUD."],
    hookSub: "Here's where the pros keep theirs.",
    hostedWords: ["Hosted", "in", "a", "pro facility"],
    benefits: ["Cooler", "Quieter home", "Monitored 24/7"],
    brandMark: "O",
    brandTop: "ONE",
    brandBottom: "MINERS",
    site: "oneminers.com",
    disclosure: "#ad · Sponsored content for OneMiners",
  },
};

const row = (label: string, tag: string, tone: RowTone) => ({
  label,
  tag,
  tone,
});

export const videoSteps: VideoStep[] = [
  {
    title: "Research trending topics",
    tool: "Trend agent · TikTok, YouTube, X, Google Trends",
    text: "Scans what your audience is watching and searching this week, then ranks the topics worth turning into videos.",
    rows: [
      row("Home mining noise and heat", "Hot", "hot"),
      row("Hosting your miner vs mining at home", "Rising", "mid"),
      row("New-gen miner efficiency explained", "Rising", "mid"),
      row("This week in Bitcoin network news", "Steady", "low"),
    ],
  },
  {
    title: "Write viral hooks",
    tool: "Hook agent · tested hook patterns",
    text: "Writes 20 opening lines per topic, scores them for curiosity and clarity, and keeps the strongest.",
    rows: [
      row(
        "“Your miner is LOUD. Here’s where the pros keep theirs.”",
        "Top pick",
        "hot",
      ),
      row("“Stop cooking your living room for Bitcoin.”", "Strong", "mid"),
      row("“What a real mining farm looks like inside.”", "Strong", "mid"),
      row("“3 signs your miner needs a new home.”", "Backup", "low"),
    ],
  },
  {
    title: "Voice, visuals and edit",
    tool: "ElevenLabs · Higgsfield · auto-editor",
    text: "Turns every hook into a finished short: AI voiceover, AI-generated shots, captions, music and your brand kit, cut for every format.",
    rows: [
      row("Voiceover generated with ElevenLabs", "Done", "good"),
      row("B-roll generated with Higgsfield", "Done", "good"),
      row("Captions, music and brand colors applied", "Done", "good"),
      row("Cut to 9:16, 1:1 and 16:9", "Done", "good"),
    ],
  },
  {
    title: "Render hundreds of versions",
    tool: "Batch renderer",
    text: "Mixes hooks, voices, lengths and thumbnails into 100+ versions, so you test what lands instead of guessing.",
    rows: [row("128 versions rendered and ready to review", "Ready", "good")],
    showsVersions: true,
  },
  {
    title: "Brand and compliance check",
    tool: "QA agent",
    text: "Every video is checked against your brand rules and claims policy before a person ever sees it.",
    rows: [
      row("Brand colors and logo placement", "Pass", "good"),
      row("No earnings or ROI claims", "Pass", "good"),
      row("#ad disclosure added", "Pass", "good"),
      row("3 versions sent back and fixed", "Fixed", "hot"),
    ],
  },
  {
    title: "You pick the winners",
    tool: "Wavemaker + you",
    text: "A Wavemaker shortlists the best ten. You tap approve on the ones you love. That is your only job.",
    rows: [
      row("Hook A · 22s · orange captions", "Approved", "good"),
      row("Hook B · 15s · voice and music", "Approved", "good"),
      row("Hook C · 30s · explainer cut", "Approved", "good"),
      row("Hook D · 18s", "Skipped", "low"),
    ],
  },
  {
    title: "Schedule and post",
    tool: "Scheduler agent · Shorts, TikTok, Reels, X",
    text: "Posts at the best time for each platform, then feeds what performed back into next week’s research. The loop gets sharper every round.",
    rows: [
      row("YouTube Shorts · Mon 7:00 PM", "Scheduled", "good"),
      row("TikTok · Tue 12:30 PM", "Scheduled", "good"),
      row("Instagram Reels · Wed 6:00 PM", "Scheduled", "good"),
      row("Top performers feed next week’s topics", "Learning", "hot"),
    ],
  },
];

export const waveOffice = {
  eyebrow: "THE WAVEOFFICE · LIVE IN 3D",
  title: "Walk into our office. Watch the work happen.",
  body: "This is a live look at how we run. AI agents move between desks, pass work to each other and only call a Wavemaker when a human decision is needed. Drag to turn the office, zoom in, and tap anyone to see what they're doing right now.",
  live: "Live · 10 on the floor",
  hint: "Drag to turn · Pinch or Ctrl + scroll to zoom · Tap anyone",
  legendAgent: "AI agent (glowing antenna)",
  legendHuman: "Wavemaker (human)",
  canvasLabel:
    "3D view of the TaskWavePH WaveOffice with AI agents and Wavemakers walking between rooms",
};

export const team = {
  eyebrow: "MEET THE TEAM",
  title: "AI agents we built ourselves, with humans in the loop.",
  body: "Each agent has a role, works on its own, checks its own work and only pings a human when a decision is needed. Yours can look just like this.",
  extrasLabel: "Also in the office:",
  extras: ["Pantry", "Lounge", "Gym", "Space-themed nap room"],
  extrasNote: "Even AI agents deserve a break room.",
  nowLabel: "Working on now",
  doneLabel: "DONE TODAY",
  needsLabel: "Waiting on a human:",
};

export const rooms: Room[] = [
  {
    name: "Operations Desk",
    tag: "HQ",
    agents: [
      {
        id: "franzh",
        name: "Franzh",
        role: "Operations Agent",
        ini: "FR",
        color: "#0D6EFD",
        human: false,
        about:
          "Keeps the day running. Sorts inboxes, updates trackers and preps reports before anyone asks.",
        now: "Drafting tomorrow’s schedule",
        done: [
          "Sorted the inbox and flagged what needs a reply",
          "Updated the client tracker",
          "Sent the daily summary",
        ],
        needs: "Confirm a meeting time with a new client.",
      },
      {
        id: "cassy",
        name: "Cassy",
        role: "Client Support Agent",
        ini: "CA",
        color: "#0891B2",
        human: false,
        about:
          "Answers customer questions day and night and passes the tricky ones to a person.",
        now: "Replying to new support tickets",
        done: [
          "Answered the morning support queue",
          "Updated the FAQ with a new answer",
          "Tagged tickets by topic",
        ],
        needs: "Approve a refund request.",
      },
      {
        id: "mikkie",
        name: "Mikkie",
        role: "Support Representative (Human)",
        ini: "MI",
        color: "#F97316",
        human: true,
        about:
          "A Wavemaker who treats every customer like her own. Mikkie works side by side with Cassy, handles the conversations that need a real person and makes the final call on escalations.",
        now: "Reviewing tickets Cassy escalated",
        done: [
          "Called a client about a billing question",
          "Approved Cassy’s replies for the day",
          "Taught Cassy a better way to answer setup questions",
        ],
        needs: "Nothing. Mikkie is the human here.",
      },
      {
        id: "mabel",
        name: "Mabel",
        role: "Quality Lead (Human)",
        ini: "MA",
        color: "#FFB23E",
        human: true,
        about:
          "A Wavemaker who checks what the agents make before any client sees it. Mabel sets the standard, fixes what is off and teaches the agents to do better next time.",
        now: "Reviewing agent work before it goes to the client",
        done: [
          "Approved this morning’s reports",
          "Sent a draft back to Article Writer with notes",
          "Updated the quality checklist for the team",
        ],
        needs: "Nothing. Mabel is the human here.",
      },
    ],
  },
  {
    name: "Content Studio",
    tag: "Creative",
    agents: [
      {
        id: "video",
        name: "Video Director",
        role: "Video Agent",
        ini: "VD",
        color: "#7C3AED",
        human: false,
        about:
          "Plans videos from idea to script to shot list, then checks the final cut against the brief.",
        now: "Writing a script for next week’s video",
        done: [
          "Turned a blog post into a video outline",
          "Wrote captions and a thumbnail brief",
          "Checked last edit against the brief",
        ],
        needs: "Pick between two video hooks.",
      },
      {
        id: "writer",
        name: "Article Writer",
        role: "Writing Agent",
        ini: "AW",
        color: "#DB2777",
        human: false,
        about:
          "Researches, writes and fact-checks articles in your brand voice.",
        now: "Fact-checking a new article draft",
        done: [
          "Researched three topic ideas",
          "Wrote a first draft",
          "Added sources and an SEO title",
        ],
        needs: "Sign off on the final draft.",
      },
      {
        id: "veditor",
        name: "Video Editor",
        role: "AI Video Agent",
        ini: "VE",
        color: "#F7941D",
        human: false,
        about:
          "Runs the whole short-video line: trends, hooks, voice, edit, checks and scheduling. Turns one brief into hundreds of ready-to-post versions.",
        now: "Rendering a new batch of short videos",
        done: [
          "Found this week’s trending topics",
          "Wrote and scored 20 hooks",
          "Scheduled approved videos for the week",
        ],
        needs: "Pick your favorite videos from the shortlist.",
      },
      {
        id: "brand",
        name: "Brand Strategist",
        role: "Strategy Agent",
        ini: "BS",
        color: "#EA580C",
        human: false,
        about:
          "Keeps every post and page on-brand and suggests what to try next.",
        now: "Reviewing this month’s content plan",
        done: [
          "Audited last week’s posts for tone",
          "Suggested two new content angles",
          "Updated the brand checklist",
        ],
        needs: "Choose next month’s campaign theme.",
      },
    ],
  },
  {
    name: "Growth Room",
    tag: "Community",
    agents: [
      {
        id: "engager",
        name: "Community Engager",
        role: "Engagement Agent",
        ini: "CE",
        color: "#16A34A",
        human: false,
        about:
          "Joins the conversation where your customers hang out and replies like a real person.",
        now: "Replying to comments on today’s post",
        done: [
          "Answered new comments",
          "Welcomed new community members",
          "Flagged a hot discussion thread",
        ],
        needs: "Decide how to answer a sensitive question.",
      },
      {
        id: "growth",
        name: "Community Growth",
        role: "Growth Agent",
        ini: "CG",
        color: "#0D9488",
        human: false,
        about:
          "Finds new places to grow your audience and tracks what is working.",
        now: "Researching new communities to join",
        done: [
          "Built a list of new groups to join",
          "Scheduled community posts",
          "Logged this week’s growth notes",
        ],
        needs: "Approve a partnership with another page.",
      },
    ],
  },
];

export const DEFAULT_AGENT_ID = "franzh";

export const wavemakers = {
  eyebrow: "THE PEOPLE BEHIND THE AGENTS",
  title: "Meet the AI Wavemakers.",
  body: "Our team doesn't just use AI. They love it. But what we hire for first is will: people who genuinely want to see your business grow. They build your agents, teach them how you work, check every output and keep making them better. Bring the will, we'll build the skill. That's how every Wavemaker starts.",
  cards: [
    {
      title: "They build",
      text: "Custom agents set up around your tools, files and daily routines.",
    },
    {
      title: "They train",
      text: "Your voice, your rules, your standards. Taught once, followed every time.",
    },
    {
      title: "They watch over",
      text: "Quality checks, fixes and upgrades, so nothing goes out wrong.",
    },
  ],
  splitTitle: "A clear line between what AI does and what you do.",
  aiTitle: "Your AI agents handle",
  aiHandles: [
    "Inbox, support replies and follow-ups",
    "Data entry, reports and trackers",
    "Content drafts, posting and scheduling",
    "Lead research and first outreach",
  ],
  youTitle: "You and your team handle",
  youHandle: [
    "Strategy and the big decisions",
    "Client relationships",
    "Approvals and final calls",
    "The ideas only a human can have",
  ],
};

export const howItWorks = {
  eyebrow: "HOW IT WORKS",
  title: "Three steps to your own AI team.",
  steps: [
    {
      title: "Show us the busywork",
      text: "Tell us the tasks that eat up your week. We map out what AI can take over.",
    },
    {
      title: "We build your AI team",
      text: "Our Wavemakers set up agents trained on your tools and the way you work.",
    },
    {
      title: "Agents deliver, you decide",
      text: "Work gets done right away. Only the important calls land on your desk.",
    },
  ],
};

export const AGENT_PRICE_USD = 400;

export const CALCULATOR_DEFAULTS = {
  staff: 5,
  cost: 1500,
  auto: 60,
  leave: 2,
  train: 2000,
};

/** Slider ranges copied from the owner's proposal markup. */
export const CALCULATOR_RANGES = {
  staff: { min: 1, max: 50, step: 1 },
  cost: { min: 400, max: 8000, step: 100 },
  auto: { min: 10, max: 90, step: 5 },
  leave: { min: 0, max: 20, step: 1 },
  train: { min: 0, max: 10000, step: 250 },
} as const;

export const calculatorCopy = {
  eyebrow: "SAVINGS CALCULATOR",
  title: "What are you paying for work an AI agent could do?",
  body: "Move the sliders to match your team. See what you spend now, what it looks like with TaskWavePH, and how many hours you get back.",
  staff: "People doing repetitive work",
  cost: "Monthly cost per person (USD)",
  costHint: "Salary plus benefits, tools and overhead.",
  auto: "How much of their work is repetitive?",
  autoHint: "Inbox, data entry, reports, follow-ups, posting, ticket replies.",
  leave: "People who leave each year",
  leaveHint: "Each one means hiring and training all over again.",
  train: "Cost to hire and train one person (USD)",
  nowLabel: "YOU PAY NOW",
  nowSub: "per month for this work",
  newLabel: "WITH TASKWAVEPH",
  newSub: "per month, AI agents + people",
  barNow: "Manpower only",
  barNew: "AI agents + Wavemakers",
  saveLabel: "YOU COULD SAVE EACH YEAR",
  noSave:
    "At this size, AI agents may not cut your costs yet. Your team might still win on speed and output, so let's look at it together.",
  hoursSub: "handed back to your team every month",
  allDay: "24/7",
  allDaySub: "agents keep delivering after your team logs off",
  cta: "Send me my AI team plan",
};

export const footerTagline =
  "An AI-powered outsourcing agency. AI agents do the work, people make the calls.";
