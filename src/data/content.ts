// Single source of truth for the portfolio.
// Facts come from the verified "Story Bank" in Notion and the LinkedIn profile (Oct 2026).
// Keep claims honest: if something is simulated, projected, a prototype, or team work, say so.

export const profile = {
  name: "Bekbolsun Samaganov",
  short: "Bek",
  role: "Software Engineer",
  focus: "AI agents · full-stack · systems",
  location: "Houston, TX",
  email: "bekbol.samaganov@gmail.com",
  github: "https://github.com/bek-sam",
  linkedin: "https://www.linkedin.com/in/bek-sam",
  linkedinPosts: "https://www.linkedin.com/in/bek-sam/recent-activity/all/",
  resume: "/Bekbolsun_Samaganov_Resume.pdf",
  status: "Incoming: Entegris · Microsoft · 2027",
  graduation: "M.S. May 2028",
  tagline:
    "I build software that people can trust, including the guardrails around AI agents. I've shipped native apps, multi-tenant SaaS, and an agent authorization gateway, and my work is tested and documented.",
  about: [
    "I finished my B.S. in Computer Science (Software Engineering) at North American University in Houston in Dec 2026 (GPA 3.55, major GPA 3.70), and I start an M.S. in Artificial Intelligence (Data Analytics) at Indiana Wesleyan University in Jan 2027. In Spring 2027 I join Entegris as an AI Continuous Improvement Co-Op, and in Summer 2027 I join Microsoft as a Software Engineer Intern on the Security & Identity team. I started my career in Bishkek, Kyrgyzstan in 2022, building travel-booking interfaces and teaching React at a coding school, then moved into backend, data and AI systems.",
    "Right now I'm the only software engineer at Keystone Tile, a stone and tile distributor with five locations. I sit with the people who use my tools, learn how they work, and build what they need. So far that's a native iOS/macOS app, a website rebuild, label and data-sheet tools, and a field-sales platform that replaced a paid SaaS.",
    "Outside work I build with AI agents in two ways. I engineer guardrails for them: policy engines, passkey approvals, and audit trails. I also use them as a team: I designed a 20-role Claude Code agent team with its own operating system of ownership rules, review gates, and evals. I write about it on LinkedIn, and I'm careful to say exactly what's real, what's simulated and what's projected.",
  ],
};

export type Stat = { value: string; label: string };

export const heroStats: Stat[] = [
  { value: "8", label: "engineering & leadership roles (2 incoming)" },
  { value: "24", label: "projects shipped or prototyped" },
  { value: "3,000+", label: "automated tests across projects" },
  { value: "10+", label: "certifications" },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  stack: string[];
  current?: boolean;
  incoming?: boolean;
  kind?: "work" | "leadership";
};

export const experience: Experience[] = [
  {
    company: "Microsoft",
    role: "Software Engineer Intern, Security & Identity",
    period: "May 2027 — Aug 2027",
    location: "Redmond, WA",
    incoming: true,
    kind: "work",
    summary: "Incoming Summer 2027 internship on the Security & Identity team.",
    bullets: [],
    stack: [],
  },
  {
    company: "Entegris",
    role: "AI Continuous Improvement Co-Op",
    period: "Feb 2027 — May 2027",
    location: "Decatur, TX",
    incoming: true,
    kind: "work",
    summary:
      "Incoming Spring 2027 co-op with the Continuous Improvement team, bringing practical AI and automation (Microsoft Copilot, Power Automate, Power BI) to manufacturing, quality and supply-chain work.",
    bullets: [],
    stack: [],
  },
  {
    company: "Keystone Tile",
    role: "Software Engineer Intern",
    period: "Jun 2026 — Present",
    location: "Houston, TX",
    current: true,
    kind: "work",
    summary:
      "Sole engineer for a natural stone & tile distributor (5 locations, founded 1995). Product owner and engineer across 7 internal tools.",
    bullets: [
      "Built Keystone Hub, a native SwiftUI app for iPhone, iPad and Mac (~34K lines of Swift, zero third-party packages). Used weekly by 30+ showroom and warehouse staff, it replaced Excel lookups with offline search over a 4,362-product catalog by SKU, color, size, aisle or barcode.",
      "Engineered offline-first sync with atomic, SHA-256-verified SQLite generations and one-click rollback, plus FTS5 search using weighted BM25 ranking and exact-SKU-first ordering.",
      "Shipped on-device barcode, OCR and stone photo matching with Apple Vision under a strict confidence policy, covered by 105 XCTests and 62 in-app self-tests in GitHub Actions CI.",
      "Architected the field-sales platform that replaced Repsly, a paid SaaS: a Django REST API (350+ OpenAPI operations, PostgreSQL row-level security), a Next.js web app, a SwiftUI iOS app and Terraform on AWS.",
      "Replaced paid label, data-sheet and SKU-scanning tools with one internal app, saving the company over $13K a year.",
      "Rebuilt the Next.js 16 website covering 1,764 products, 40 pages and 11 APIs, hardened with Zod, CSP and rate limits.",
      "Built hybrid product search over 4,703 SKUs (BM25 + embeddings with reciprocal rank fusion in pgvector), raising precision@10 from 0.737 to 0.868 on 500 real customer questions.",
      "Other tools I built for the team: Print Studio (Zebra QR and suitability labels, A4 technical sheets), Keystone Forecast (fills the branch forecast workbook from Stone Profits for 5 locations), a Facebook Marketplace listing workspace, and code-drawn product reels.",
      "Automated product data sheets for 1,583 SKUs at 99.975% visual match (SSIM 0.9995), and label generators producing 826 QR cards with 0 scan failures.",
    ],
    stack: ["Swift", "SwiftUI", "SQLite FTS5", "Vision", "Next.js", "Django", "PostgreSQL", "Python", "Terraform", "AWS"],
  },
  {
    company: "KurultAi R&D Club",
    role: "Co-founder & President",
    period: "Aug 2024 — Present",
    location: "Seattle, WA · Hybrid",
    current: true,
    kind: "leadership",
    summary: "A student R&D club I co-founded to help students build real software and land engineering roles.",
    bullets: [
      "Grew the club to 30+ members through workshops, hackathons and mentorship in coding, problem solving and software development.",
      "Secured partnerships with local tech companies and host career sessions with students who landed internships at companies like Visa, Shopify and Capital One.",
      "The club also produced Hukm AI, a legal chatbot.",
    ],
    stack: ["Leadership", "Mentorship", "Hackathons", "Partnerships"],
  },
  {
    company: "ACM @ North American University",
    role: "Treasurer & Mentor",
    period: "Jan 2025 — May 2026",
    location: "Stafford, TX",
    kind: "leadership",
    summary: "Student chapter of the Association for Computing Machinery.",
    bullets: [
      "Built and deployed chapter website features with HTML5, APIs and automation.",
      "Mentored 10+ students and led learning sessions for project-based learning. I founded and captained NAU's ICPC team, the NAU Stallions.",
    ],
    stack: ["HTML5", "APIs", "Mentorship"],
  },
  {
    company: "Voyager Group",
    role: "Front-End Developer Intern",
    period: "Mar 2022 — Jan 2023",
    location: "Bishkek, KG",
    kind: "work",
    summary: "Tour-booking platform serving destinations like the UAE, the Maldives and Thailand.",
    bullets: [
      "Built responsive booking interfaces with React and Bootstrap, and integrated REST APIs across search and reservation flows.",
      "Built reusable UI components for mobile and desktop, and shipped in two-week Agile sprints with Git-based code review.",
    ],
    stack: ["React", "JavaScript", "REST", "Bootstrap"],
  },
  {
    company: "MitApp",
    role: "Software Developer Intern",
    period: "Aug 2022 — Nov 2022",
    location: "Bishkek, KG",
    kind: "work",
    summary: "Mobile & web product studio.",
    bullets: [
      "Delivered React/Redux interfaces from Figma designs and integrated REST APIs.",
      "Built Redux state management and a reusable component library, with unit tests and code reviews.",
    ],
    stack: ["React", "Redux", "Next.js", "Figma"],
  },
  {
    company: "ZERO ONE",
    role: "Teaching Assistant",
    period: "Mar 2022 — Nov 2022",
    location: "Bishkek, KG",
    kind: "leadership",
    summary: "Coding school. I was first a student in its front-end course (Feb–Aug 2022), then joined as a TA.",
    bullets: [
      "Guided aspiring developers through HTML, CSS, JavaScript and React with hands-on, real-world projects.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "React", "Teaching"],
  },
];

export type Project = {
  slug: string;
  name: string;
  kicker: string;
  period: string;
  role: string;
  oneLiner: string;
  problem?: string;
  built?: string[];
  metrics?: Stat[];
  stack: string[];
  honesty?: string;
  links: { label: string; href: string }[];
  accent: "lime" | "violet" | "amber" | "sky";
  featured?: boolean;
  earlier?: boolean;
  category?: "AI / ML" | "Full-stack" | "Web" | "Learning";
};

export const projects: Project[] = [
  {
    slug: "invai",
    name: "InvAI",
    kicker: "Founder project · built with a 20-agent team",
    period: "Sep 2026 — Present",
    role: "Founder & lead engineer",
    oneLiner: "An AI operations platform for DTF t-shirt print shops, built by an AI agent team I designed.",
    problem:
      "Multi-marketplace print shops juggle orders from Etsy, Amazon, Shopify and TikTok Shop, plus gang sheets, labels and margins, across a dozen tools. I wanted to find out how far one engineer can go by directing a disciplined team of AI agents.",
    built: [
      "Designed the agent operating system: 20 roles, 72 playbooks, path-ownership enforced by hooks, independent review, and an integration gate before every push",
      "Contract-first architecture: one typed oRPC/Zod package shared by the API, the dashboard and an offline-first tablet app across 8 repos",
      "Postgres row-level-security multi-tenancy (88 policies), a transactional outbox, and crash-safe exactly-once side effects for labels and purchase orders",
      "A Claude business-analyst agent with read-only tools, a 10-round loop cap, spend checks, a tool-output-is-data boundary, and an eval harness",
    ],
    metrics: [
      { value: "8", label: "repos" },
      { value: "258", label: "typed API procedures" },
      { value: "~1.8k", label: "tests" },
      { value: "133", label: "eval cases" },
    ],
    stack: ["TypeScript", "Node 24", "Hono", "oRPC", "PostgreSQL 17", "BullMQ", "React 19", "Python", "libvips", "Claude API", "AWS (SST)"],
    honesty: "Agents wrote most of the code under my architecture, gates and review. It isn't deployed yet and has no pilot customers yet.",
    links: [
      { label: "Docs", href: "https://github.com/bek-sam/invai-docs" },
      { label: "Backend", href: "https://github.com/bek-sam/invai-backend" },
      { label: "Web", href: "https://github.com/bek-sam/invai-web" },
      { label: "Tablet app", href: "https://github.com/bek-sam/invai-floor" },
      { label: "Imaging", href: "https://github.com/bek-sam/invai-imaging" },
    ],
    accent: "violet",
    featured: true,
    category: "AI / ML",
  },
  {
    slug: "intentlock",
    name: "IntentLock",
    kicker: "Rice Hackathon 2026 · solo · 2 days",
    period: "Sep 2026",
    role: "Solo developer",
    oneLiner: "A verified-human authorization gateway for AI agents, built for Persona's \"Prove you're human\" challenge.",
    problem:
      "Agents can be prompt-injected, replayed or quietly escalated. Before an agent does anything irreversible, like buying a $180 ticket, a real, verified human should approve that exact action, and the approval should never be reusable.",
    built: [
      "A default-deny policy engine with 11 checks, kept outside the model, so a prompt-injected `purchase_gift_card` fails deterministically",
      "WebAuthn passkey approvals bound to a canonical SHA-256 digest of the exact action. Changing $180 to $1,800 breaks the signature",
      "Exactly-once execution backed by 3 database uniqueness constraints, and a kill switch that bumps a security epoch to revoke all authority at once",
      "A hash-chained, P-256-signed audit log, and a security lab that runs 10 attacks against the live enforcement code",
    ],
    metrics: [
      { value: "11", label: "policy checks" },
      { value: "10", label: "attack simulations" },
      { value: "T0–T5", label: "risk tiers" },
      { value: "48h", label: "build time" },
    ],
    stack: ["TypeScript", "React 19", "Cloudflare Workers", "D1", "Drizzle", "WebAuthn", "Web Crypto", "Persona"],
    honesty: "Hackathon prototype: Persona checks run in a labeled simulation mode without sandbox keys, and the merchant call is simulated.",
    links: [{ label: "GitHub", href: "https://github.com/bek-sam/intentlock" }],
    accent: "lime",
    featured: true,
    category: "AI / ML",
  },
  {
    slug: "floodready-houston",
    name: "FloodReady Houston",
    kicker: "CodeRED Orion 2026 (UH) · solo",
    period: "Oct 2026",
    role: "Solo developer",
    oneLiner: "An address-first flood-safety app for Houston: flood risk, live alerts, safe-route checks and recovery steps in 5 languages.",
    problem:
      "In a flood, people need one clear answer for their own address, not twelve agency websites. I wanted one app that combines the public data and still works when the network or the AI quota fails.",
    built: [
      "Combined 12 public data sources (USGS, NOAA, NWS, FEMA) and indexed 357,241 Hurricane Harvey flood polygons in a SQLite R*Tree for 11–21 ms address lookups",
      "A cited LangGraph + RAG assistant that passed 38/40 evals and 15/15 citation checks; deterministic routing and an answer cache cut median latency from 811 to 228 ms and tokens by 71%",
      "A full-duplex Gemini Live voice mode with barge-in and captions, at a 1.4 s median from end of speech to first audio",
      "A FastAPI backend with 240 tests and fallbacks (model rotation, BM25-only search, template answers), plus an offline-first PWA with 0 axe-core violations",
    ],
    metrics: [
      { value: "12", label: "public data sources" },
      { value: "240", label: "backend tests" },
      { value: "228 ms", label: "median AI answer" },
      { value: "5", label: "languages" },
    ],
    stack: ["Python", "FastAPI", "LangGraph", "RAG", "Gemini Live", "SQLite R*Tree", "React", "PWA"],
    honesty: "Hackathon build. Every feature also runs without API keys through the fallbacks.",
    links: [
      { label: "GitHub", href: "https://github.com/bek-sam/floodready-houston" },
      { label: "Demo video", href: "https://youtu.be/FJ9Uc15GI_A" },
    ],
    accent: "sky",
    featured: true,
    category: "AI / ML",
  },
  {
    slug: "wardrobe-ai",
    name: "Wardrobe AI",
    kicker: "Personal project · solo",
    period: "Jul 2026",
    role: "Full-stack / AI engineer",
    oneLiner: "Photograph your clothes and get weather-aware outfits, week plans and AI try-on.",
    problem:
      "LLM stylists invent clothes you don't own. I wanted an assistant whose AI output is always checked against what you actually own and can wear right now.",
    built: [
      "15 OpenAI workflows (vision cataloging, garment extraction, web research, try-on with a QA gate), all using Zod structured outputs",
      "Deterministic validation: every AI outfit must use owned, available, role-correct items, otherwise it's rejected",
      "A 5-intent chat router where only 3 intents call a model, so lookup questions cost zero tokens",
      "Postgres job queue (`SKIP LOCKED`), RLS on every table (37 policies), and TOTP MFA enforced at the database layer",
    ],
    metrics: [
      { value: "787", label: "automated tests" },
      { value: "15", label: "GenAI workflows" },
      { value: "41", label: "Postgres tables" },
      { value: "81", label: "API routes" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "OpenAI", "Playwright", "GitHub Actions"],
    honesty: "Built with Claude Code as a pair: I directed the work and reviewed every change.",
    links: [{ label: "GitHub", href: "https://github.com/bek-sam/wardrobe_ai" }],
    accent: "amber",
    featured: true,
    category: "AI / ML",
  },
  {
    slug: "gaia-agent",
    name: "GAIA Agent",
    kicker: "Hugging Face Agents Course · solo",
    period: "Oct 2026",
    role: "Solo developer",
    oneLiner:
      "A tool-calling research agent with 9 tools (web search, page fetch, Wikipedia, sandboxed Python, media analysis) that scored 100% (20/20) on the course's GAIA benchmark for about $0.78 in API cost. Model-written code runs in a sandbox with no network or keys, and web content is treated as untrusted.",
    stack: ["Python", "OpenAI Responses API", "Gemini", "Tool calling", "Sandboxing"],
    links: [{ label: "GitHub", href: "https://github.com/bek-sam/gaia-final" }],
    accent: "lime",
    category: "AI / ML",
  },
  {
    slug: "research-digest",
    earlier: true,
    name: "research-digest",
    kicker: "Personal tool · solo",
    period: "Nov 2026",
    role: "Solo developer",
    oneLiner:
      "A daily digest that collects arXiv, Hugging Face papers and GitHub repos, triages them with Claude Haiku, scores the best with Claude Opus against a claim-versus-evidence rubric, and sends results to a Telegram bot. 114 unit tests and 8 live eval scripts.",
    stack: ["Python", "Claude API", "Telegram", "systemd", "Oracle Cloud"],
    links: [{ label: "GitHub", href: "https://github.com/bek-sam/research-digest" }],
    accent: "violet",
    category: "AI / ML",
  },
  {
    slug: "zerde",
    name: "Zerde",
    kicker: "Personal project · solo",
    period: "Nov 2026",
    role: "Full-stack developer",
    oneLiner:
      "A bilingual Kyrgyz/Russian entrance-exam prep platform (web + mobile): a Fastify + Prisma API with 107 routes over 36 models, an idempotent offline progress outbox, Redis-cached leaderboards (12,800+ req/s at 12 ms p99 in load tests) and a streaming Claude tutor grounded in lesson content.",
    stack: ["React 19", "Fastify", "Prisma", "PostgreSQL", "Redis", "Expo", "Claude API"],
    honesty: "Not launched yet. The successor of Study Path.",
    links: [],
    accent: "amber",
    category: "Full-stack",
  },
  {
    slug: "nt",
    name: "nt: AI explainer-video studio",
    kicker: "Personal project · solo",
    period: "Oct — Nov 2026",
    role: "Solo developer",
    oneLiner:
      "An MCP server with 23 tools that lets Claude script, render and assemble narrated Manim explainer videos on any topic, with ElevenLabs narration timed per word, a voice check against the script, language profiles (English, Spanish, Kyrgyz, Russian) and a 6-video quality benchmark run before every scene-kit change.",
    stack: ["Python", "MCP", "Manim", "ElevenLabs", "ffmpeg", "Claude"],
    honesty: "Private repo.",
    links: [],
    accent: "violet",
    category: "AI / ML",
  },
  {
    slug: "market-desk",
    name: "Market Desk",
    kicker: "Personal research · solo",
    period: "Nov 2026",
    role: "Solo developer",
    oneLiner:
      "A stock research system on SEC EDGAR, FRED and FINRA data that tests trading signals the strict way: walk-forward validation, deflated Sharpe, block bootstrap and a Benjamini-Hochberg promotion gate. It tested 128 signal settings and scanned 418,423 SEC filings, and honestly promoted none.",
    stack: ["Python", "pandas", "Statistics", "SEC EDGAR", "Claude"],
    honesty: "Research and simulated trading only. No signal passed all checks, and that is the result.",
    links: [],
    accent: "amber",
    category: "AI / ML",
  },
  {
    slug: "code-drawn-reels",
    name: "code-drawn-reels",
    kicker: "Personal project · solo",
    period: "Nov 2026",
    role: "Solo developer",
    oneLiner:
      "A video engine where Claude Code writes, directs and draws vertical explainer videos in TypeScript canvas code, rendered with headless Chrome and ffmpeg. Separate critic and look-checker subagents reject weak pitches and judge rendered stills before anything is published. It runs a Kyrgyz science-explainer channel with local TTS, captions and QA checks for hook timing, pacing and sync.",
    stack: ["TypeScript", "Canvas", "Claude Code", "Subagents", "ffmpeg", "TTS"],
    honesty: "Private repo.",
    links: [],
    accent: "sky",
    category: "AI / ML",
  },
  {
    slug: "claude-reviewers",
    name: "claude-reviewers",
    kicker: "Personal tool · solo",
    period: "Dec 2026",
    role: "Solo developer",
    oneLiner:
      "A multi-agent code-review plugin for Claude Code: one orchestrating skill runs 46 specialized reviewer agents over a change, and a GitHub Actions workflow runs the same review on pull requests in any of my repos.",
    stack: ["Claude Code", "Agents", "Python", "GitHub Actions"],
    honesty: "Private repo.",
    links: [],
    accent: "lime",
    category: "AI / ML",
  },
  {
    slug: "mcp-hub",
    name: "MCP servers & hub",
    kicker: "Personal tools · solo",
    period: "Oct — Nov 2026",
    role: "Solo developer",
    oneLiner:
      "Python Model Context Protocol servers that let Claude run a YouTube channel (15 FastMCP tools) and Instagram accounts through their official APIs, plus a hub that serves them behind one HTTPS endpoint with 8 cross-platform tools, OAuth refresh and multi-account routing.",
    stack: ["Python", "FastMCP", "OAuth", "Docker", "Cloudflare Tunnel", "Oracle Cloud"],
    honesty: "Private repos.",
    links: [],
    accent: "lime",
    category: "AI / ML",
  },
  {
    slug: "neurotech",
    name: "NeuroTech: Mind Over Matter",
    kicker: "Rice Datathon 2026 · team of 4",
    period: "Jan 2026",
    role: "ML engineer",
    oneLiner:
      "An EEGNet-style CNN in PyTorch that decodes 4-class motor EEG, reaching ~51.5% validation accuracy on 17 unseen subjects (chance is 25%). Built with 8–30 Hz band-pass filtering and 22-channel motor-strip isolation.",
    stack: ["Python", "PyTorch", "MNE", "EEGNet"],
    honesty: "The team's final submission used an ensemble; the EEGNet model was my part.",
    links: [
      { label: "Live demo", href: "https://mind-over-matter-bci-eeg-explorer-912984452807.us-west1.run.app/" },
      { label: "GitHub", href: "https://github.com/napoliion/datathon-eeg-classifier" },
      { label: "Devpost", href: "https://devpost.com/software/mind-over-matter-4suywj" },
    ],
    accent: "sky",
    category: "AI / ML",
  },
  {
    slug: "neuroshorts",
    earlier: true,
    name: "NeuroShorts",
    kicker: "Senior project · solo",
    period: "Spring 2026",
    role: "Solo developer",
    oneLiner:
      "AI micro-learning shorts: Gemini plans a curriculum, then generates images and Veo video clips with a quiz after each lesson.",
    stack: ["React 19", "TypeScript", "Gemini", "Veo", "Firebase"],
    honesty: "Prototyped largely in Google AI Studio.",
    links: [{ label: "GitHub", href: "https://github.com/bek-sam/neuroshorts" }],
    accent: "violet",
    category: "AI / ML",
  },
  {
    slug: "akira",
    earlier: true,
    name: "Akira AI",
    kicker: "NAU · team of 2",
    period: "Oct — Dec 2025",
    role: "Co-developer",
    oneLiner:
      "Generates complete, responsive websites from a natural-language prompt, with live preview. I built the first generation backend on OpenAI (GPT-4o-mini with strict JSON output, gpt-image-1) and the chat and preview components.",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind", "OpenAI", "Vercel"],
    honesty: "The team later moved generation to Gemini; that switch was my teammate's work.",
    links: [
      { label: "Live", href: "https://makeakira.vercel.app" },
      { label: "GitHub", href: "https://github.com/zkalykov/akira" },
    ],
    accent: "amber",
    category: "AI / ML",
  },
  {
    slug: "hukm-ai",
    earlier: true,
    name: "Hukm AI",
    kicker: "KurultAi R&D Club",
    period: "Sep 2024 — Present",
    role: "Club project",
    oneLiner: "A legal AI chatbot built with TensorFlow and NLP that answers users' legal questions, with continuous-learning improvements to context handling.",
    stack: ["Python", "TensorFlow", "NLP"],
    links: [],
    accent: "lime",
    category: "AI / ML",
  },
  {
    slug: "study-path",
    earlier: true,
    name: "Study Path",
    kicker: "Personal · solo",
    period: "Oct — Nov 2025",
    role: "Backend developer",
    oneLiner:
      "The REST backend for a learning & practice platform: 6 Prisma models, 5 endpoints, NextAuth sessions and zod validation. A topic counts as mastered after 3 correct answers in a row.",
    stack: ["Next.js 16", "Prisma", "SQLite", "NextAuth", "Zod"],
    honesty: "Backend-only prototype; no UI yet.",
    links: [],
    accent: "sky",
    category: "Full-stack",
  },
  {
    slug: "ctl",
    earlier: true,
    name: "CTL",
    kicker: "Personal · solo",
    period: "Dec 2025",
    role: "Full-stack developer",
    oneLiner: "A community and habit-tracking prototype with a landing page, navigation and a Supabase-backed data layer.",
    stack: ["Next.js 16", "Supabase", "shadcn/ui", "Tailwind"],
    honesty: "Early prototype: auth is UI-only and the tables use sample data.",
    links: [{ label: "GitHub", href: "https://github.com/bek-sam/ctl" }],
    accent: "lime",
    category: "Full-stack",
  },
  {
    slug: "facility-reservation",
    earlier: true,
    name: "University Facility Reservation",
    kicker: "Ala-Too International University",
    period: "Feb — Jul 2023",
    role: "Full-stack developer",
    oneLiner: "A real-time booking system for university facilities, with WebSocket-based live availability and email notifications.",
    stack: ["React", "Django", "Python", "WebSockets"],
    links: [],
    accent: "violet",
    category: "Full-stack",
  },
  {
    slug: "intersport",
    earlier: true,
    name: "Inter-Sport",
    kicker: "E-commerce",
    period: "Sep 2023 — Jun 2024",
    role: "Front-end developer",
    oneLiner: "A sportswear e-commerce storefront with product catalog, cart and responsive layouts.",
    stack: ["React", "JavaScript", "CSS"],
    links: [{ label: "Live", href: "https://inter-sport.vercel.app/" }],
    accent: "amber",
    category: "Web",
  },
  {
    slug: "cure-tb",
    earlier: true,
    name: "USAID Cure TB",
    kicker: "Freelance · Voyager era",
    period: "2022",
    role: "Front-end developer",
    oneLiner: "Front-end work on a public-health information site for a USAID-funded tuberculosis program in Kyrgyzstan.",
    stack: ["HTML", "CSS", "JavaScript"],
    links: [],
    accent: "sky",
    category: "Web",
  },
  {
    slug: "child-protection",
    earlier: true,
    name: "Child Protection Center",
    kicker: "NGO website",
    period: "2022",
    role: "Front-end developer",
    oneLiner: "A 12+ page website for a children's NGO in three languages (Russian, English and Kyrgyz).",
    stack: ["HTML", "CSS", "JavaScript", "i18n"],
    links: [{ label: "Demo", href: "https://childrenn.vercel.app/" }],
    accent: "lime",
    category: "Web",
  },
  {
    slug: "cp-roadmap",
    earlier: true,
    name: "Competitive Programming Roadmap",
    kicker: "Open study guide",
    period: "2025 — 2026",
    role: "Author",
    oneLiner: "A 26-topic ICPC preparation roadmap I put together while captaining NAU's team, from basics to graphs and DP.",
    stack: ["Algorithms", "Data structures", "C++"],
    links: [{ label: "GitHub", href: "https://github.com/bek-sam/competitive_programming_recourses" }],
    accent: "violet",
    category: "Learning",
  },
  {
    slug: "interactive-learning-tools",
    earlier: true,
    name: "Hands-on Learning Library",
    kicker: "Open resource · solo",
    period: "Dec 2026",
    role: "Author",
    oneLiner:
      "A one-file web page that lists 514 interactive learning tools (simulators, 3D models, explorable explanations) by school subject and university major, with search, level/price/device filters, a printable 'My list' and share links. Every link was checked.",
    stack: ["HTML", "JavaScript", "Python"],
    links: [{ label: "GitHub", href: "https://github.com/bek-sam/interactive-learning-tools" }],
    accent: "sky",
    category: "Learning",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "Python", "Swift", "Java", "C++", "SQL"] },
  { group: "AI / Agents", items: ["Claude API", "OpenAI", "Gemini", "Structured outputs", "Evals", "Agent guardrails", "PyTorch", "TensorFlow"] },
  { group: "Backend", items: ["Node.js", "Hono", "Django", "PostgreSQL", "Prisma", "Redis / BullMQ", "Supabase"] },
  { group: "Frontend & mobile", items: ["React 19", "Next.js", "Redux", "Tailwind", "SwiftUI", "PWA / offline"] },
  { group: "Cloud & infra", items: ["AWS", "Cloudflare Workers", "Vercel", "Docker", "Terraform / SST", "GitHub Actions"] },
  { group: "Security", items: ["WebAuthn", "Row-level security", "OAuth / MFA", "CSP", "Signed audit logs"] },
];

export type Credential = { title: string; issuer: string; year: string; href?: string };

export const certifications: Credential[] = [
  { title: "AI Agents Fundamentals", issuer: "Hugging Face", year: "2026" },
  { title: "Claude Code 101 (Claude Academy)", issuer: "Anthropic", year: "2026" },
  { title: "Certificate of Appreciation", issuer: "North American University", year: "2025" },
  { title: "ICPC Certificate of Achievement", issuer: "ICPC", year: "2025" },
  { title: "Front End Developer (React)", issuer: "HackerRank", year: "2025" },
  { title: "Programming in Python", issuer: "Coursera", year: "2025" },
  { title: "Version Control", issuer: "Meta · Coursera", year: "2025" },
  { title: "Amazon Bedrock: Getting Started with Generative AI", issuer: "AWS · Coursera", year: "2024" },
  { title: "Introduction to Front-End Development", issuer: "Meta · Coursera", year: "2024" },
  { title: "Introduction to Back-End Development", issuer: "Meta · Coursera", year: "2024" },
  { title: "AWS Certified Developer – Associate", issuer: "Amazon Web Services", year: "2024" },
];

export const honors: { title: string; detail: string; year: string }[] = [
  { title: "ICPC South Central Regional", detail: "2nd place at the University of Houston site, Honorable Mention overall (team captain)", year: "2025" },
  { title: "National Math Olympiad", detail: "Gold medal, twice", year: "2020–21" },
  { title: "Rice Hackathon", detail: "IntentLock, Persona challenge (solo)", year: "2026" },
  { title: "Rice Datathon", detail: "NeuroTech: Mind Over Matter (team of 4)", year: "2026" },
  { title: "CodeRED Orion (UH)", detail: "FloodReady Houston (solo)", year: "2026" },
  { title: "Hugging Face Agents Course", detail: "GAIA benchmark: 100% (20/20)", year: "2026" },
];

export const education = [
  {
    school: "Indiana Wesleyan University",
    degree: "M.S. Artificial Intelligence, Data Analytics",
    period: "Jan 2027 — May 2028",
    detail: "Hybrid program",
  },
  {
    school: "North American University",
    degree: "B.S. Computer Science, Software Engineering",
    period: "Sep 2023 — Dec 2026",
    detail: "GPA 3.55 · Major GPA 3.70",
  },
  {
    school: "ZERO ONE Coding School",
    degree: "Front-End Development program",
    period: "Feb — Aug 2022",
    detail: "HTML, CSS, JavaScript, React",
  },
];
