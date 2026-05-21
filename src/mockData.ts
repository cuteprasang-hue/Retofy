import { BlogPost, CaseStudy } from "./types";

export const MOCK_CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-1",
    title: "VaporSaaS Cloud Scaling System",
    category: "SaaS",
    subtitle: "Re-architecting dynamic data platforms with elegant matte black luxury workflows and unified dashboard hubs.",
    client: "VaporSaaS Inc. (Silicon Valley)",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    metrics: [
      { label: "Lead Inquiries Multiplied", value: "+340%", glow: true },
      { label: "Page Speed Score", value: "99/100" },
      { label: "Trial Conversions", value: "x4.2" }
    ],
    description: "VaporSaaS was losing high-ticket enterprise targets due to a standard, static pricing template and slow asset loads that felt outdated under high browser density.",
    challenges: "The original layout lacked clear premium branding, had heavy layout shift (CLS), and didn't clearly communicate the value of its server automation layers.",
    solutions: "We engineered a complete, immersive Next.js responsive app workspace, integrated sleek glassmorphism panels, and optimized micro-interactions utilizing custom timing springs.",
    beforeUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=400&q=80", // Static simple UI
    afterUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=400&q=80" // Sleek dark space interactive dashboard
  },
  {
    id: "case-2",
    title: "Apex Ayurvedic Remedies Storefront",
    category: "E-commerce",
    subtitle: "Supercharging premium organic retail through an ultra-fast headless Shopify + React commerce portal.",
    client: "Apex Ayurved Pvt Ltd (Delhi)",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    metrics: [
      { label: "E-commerce Sales Flow", value: "₹2.4 Crore+", glow: true },
      { label: "Checkout Dropoff Reduced", value: "-68%" },
      { label: "Google Rank Status", value: "Top-3 Keywords" }
    ],
    description: "Apex Ayurved had solid products but suffered from common Shopify template lag issues and unoptimized conversion pathways on mobile checkout devices.",
    challenges: "Page load speed was around 6.5 seconds, causing massive cart abandonment, and their Google core web vitals were failing consistently across mobile targets.",
    solutions: "We bypassed the liquid framework bottleneck by implementing a fully decoupled custom Next.js eCommerce engine, indexing critical catalogs directly on custom CDN nodes, and establishing structured Schema JSON-LD blocks.",
    beforeUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80", // Simple slow retail layout
    afterUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=400&q=80" // High performance checkout
  },
  {
    id: "case-3",
    title: "Garg Handlooms International Portal",
    category: "Export",
    subtitle: "Dominating European wholesale export through focused technical SEO and automated inbound qualification layers.",
    client: "Garg Export House (Panipat, India)",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    metrics: [
      { label: "Premium RFQ Sourced", value: "52/Month", glow: true },
      { label: "Target EU Traffic Match", value: "+480%" },
      { label: "Sales Pipeline Velocity", value: "3x Faster" }
    ],
    description: "Garg Handlooms depended on offline trade exhibitions to source buyers, leading to inconsistent pipelines and a total dependency on expensive brokers.",
    challenges: "No digital identity matching the absolute premium luxury design of their materials. Low-authority keyword profiles and generic contact pages generated zero target inquiries online.",
    solutions: "We built an immersive B2B digital catalog, published highly relevant AI-optimized whitepapers on material safety certificates, and established integrated qualification routing parameters.",
    beforeUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=80",
    afterUrl: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=400&q=80"
  }
];

export const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "How AI Search & Generative Engine Optimization (GEO) are Defeating Traditional SEO in 2026",
    excerpt: "With search interfaces switching to summaries, discover how to optimize code structures and semantics for multi-modal AI models.",
    content: `Historically, Search Engine Optimization focused entirely on indexing structured schema metadata, building static backlinks, and keyword matching. However, in 2026, natural language platforms represent over 45% of all consumer research inquiries. To rank, companies must shift from simple SEO to **Generative Engine Optimization (GEO)**.

### Crucial GEO Pillars for Luxury Agencies:
1. **Context Density Over Matching**: Chatbots analyze semantic context. Paragraphs must provide deep, unequivocal, highly researched answers.
2. **Authority Token Placement**: Include brand citations, founder credentials, and verified location details (like our Krishna Nagar, Delhi address references) in a structured manner.
3. **Structured API-Readable Objects**: Embed modern JSON-LD and Schema objects, enabling LLMs to grab product features, services, and statistics effortlessly.

Through Retofy's AI Auto-Indexing setups, we increase content citations by up to 300% inside Gemini and search models, placing clients exactly where decision-makers ask questions.`,
    slug: "ai-search-and-geo-marketing-2026",
    category: "AI Marketing",
    readTime: "4 min read",
    date: "2026-05-18",
    views: 1420
  },
  {
    id: "blog-2",
    title: "Headless Next.js vs. Dynamic WordPress: Core Architecture Rules for High-Converting Brands",
    excerpt: "An objective visual and technical breakdown of platform architecture when planning an elite modern conversion funnel.",
    content: `When building corporate websites, the eternal battle stands between legacy convenience (WordPress, Shopify) and hyper-optimized engineering (Next.js, Remix react ecosystems). Both have clear niches, and the strategic winner depends heavily on client scale and conversion performance needs.

### 🔌 Next.js Headless Architecture
- **Rendering Speed**: Speed scores of 99/100 on mobile devices.
- **Security & Stability**: Decoupled APIs mean zero database penetration risks.
- **Interactive Scope**: Full animation freedom via motion elements without heavy CSS layout displacement.

### 📦 WordPress Dynamic Layouts
- **CMS Control**: Exceptional admin editing interface for content publishers.
- **Resource Velocity**: Accelerated turnaround and launch schedules.

*Our Solution*: For luxury brands and tech organizations, we always recommend **Headless Decoupling** — using a clean WordPress or Shopify backend to pipe content directly to a stunning, lightning-fast Next.js React frontend. This secures the ultimate combination of editor flexibility and speed indexes for superior Google optimization.`,
    slug: "headless-nextjs-vs-wordpress-architecture",
    category: "Web Dev",
    readTime: "5 min read",
    date: "2026-05-14",
    views: 980
  },
  {
    id: "blog-3",
    title: "Overcoming Conversational Friction: 5 Subtle Dark Interface Design Rules We Deploy for High Conversions",
    excerpt: "Discover the exact UX secrets of premium aesthetic styling: Matte backdrops, glowing anchors, and magnetic feedback states.",
    content: `Aesthetics are the ultimate conversion engine. If a website looks outstanding, the user naturally attributes professional grade expertise to the client. This is the halo effect in digital marketing.

### 🖤 Dark Luxurious Interface Directives:
1. **Matte Space Contrast**: Avoid absolute pure black. Use #09090b or deep charcoal blues with minimal background opacity to reduce eye strain.
2. **Neon Gutter Anchors**: Use neon cyan and soft violet vectors to guide the eye directly toward main call-to-action checkpoints (such as 'Request Quote' redirecting with prefilled messages).
3. **Responsive Tactile Scales**: Custom micro-animations on interactive cards, raising them slightly over subtle blurs, confirming system active reactions.
4. **Interactive Text Gradients**: Blend electric cyan and neon purples beautifully to frame significant copy and drive interest.

At Retofy Media, we leverage these detailed parameters to establish absolute visual authority, translating random traffic visits into hyper-focused leads.`,
    slug: "overcoming-conversion-friction-luxury-ux",
    category: "Conversion",
    readTime: "3 min read",
    date: "2026-05-10",
    views: 1210
  }
];
