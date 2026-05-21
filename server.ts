import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Initialize environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Set up server-side Gemini Client with modern @google/genai SDK
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: any = null;

if (apiKey) {
  try {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Server-side Gemini Client successfully initialized with User-Agent.");
  } catch (err) {
    console.error("Error initializing Gemini client:", err);
  }
} else {
  console.warn("GEMINI_API_KEY env variable is not found. AI features will fallback to high-fidelity local templates.");
}

// Middleware to parse json
app.use(express.json());

// In-Memory Database for Leads CRM
interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  companyName: string;
  service: string;
  marketingBudget?: string;
  notes?: string;
  date: string;
  qualifiedStatus: "New" | "Qualified" | "High Merit" | "Nurturing";
  aiInsights: string;
  status: "active" | "archived";
}

let leadsDatabase: Lead[] = [
  {
    id: "lead-1",
    name: "Aarav Mehta",
    email: "aarav@mehtacosmetics.in",
    phone: "+91 9876543210",
    companyName: "Mehta Cosmetics",
    service: "E-commerce Website & SEO",
    marketingBudget: "₹1,50,000/mo",
    notes: "Wants a highly optimized Shopify store and local SEO support in Delhi.",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
    qualifiedStatus: "High Merit",
    aiInsights: "High intent retail brand. Recommending Headless Next.js + SEO Automation to outpace competitors.",
    status: "active"
  },
  {
    id: "lead-2",
    name: "Sarah Jenkins",
    email: "sjenkins@apextech.co",
    phone: "+1 415 889 0012",
    companyName: "Apex Software Solutions",
    service: "AI Automation & CRM Integration",
    marketingBudget: "$3,000/mo",
    notes: "Trying to automate customer support routing and synchronize customer data to active web portals.",
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    qualifiedStatus: "Qualified",
    aiInsights: "SaaS technical scope. Propose a custom custom Zapier/Make flow tied to an automated OpenAI/Gemini support broker.",
    status: "active"
  },
  {
    id: "lead-3",
    name: "Rohan Jaiswal",
    email: "rohan@jaiswalexporters.com",
    phone: "+91 9900881122",
    companyName: "Jaiswal Global Traders",
    service: "Lead Generation & Meta Ads",
    marketingBudget: "₹75,000/mo",
    notes: "Export business looking to target European buyers for organic handicraft materials.",
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    qualifiedStatus: "Qualified",
    aiInsights: "International focus. High potential for automated multi-lingual content campaigns in targeted EU regions.",
    status: "active"
  }
];

// Helper to qualify inbound leads using server-side Gemini
async function qualifyLeadWithAI(leadData: Partial<Lead>): Promise<{ qualifiedStatus: "New" | "Qualified" | "High Merit" | "Nurturing"; aiInsights: string }> {
  if (!aiClient) {
    return {
      qualifiedStatus: "Qualified",
      aiInsights: "Inbound lead qualified automatically. (Local Engine Fallback)"
    };
  }

  try {
    const prompt = `You are the lead strategist and AI qualification agent at Retofy Media Pvt Ltd (an elite tech-focused digital agency).
Analyze this inbound client lead:
- Contact Name: ${leadData.name}
- Email: ${leadData.email}
- Phone: ${leadData.phone}
- Company: ${leadData.companyName}
- Service Required: ${leadData.service}
- Budget Indicator: ${leadData.marketingBudget}
- Additional Notes: ${leadData.notes}

Please provide:
1. One candidate qualification status strictly selected from: ["Qualified", "High Merit", "Nurturing"]. If they have a company name and budget, select 'High Merit' or 'Qualified'.
2. A single concise sentence (max 20 words) detailing a custom high-value digital marketing or technology suggestion our agency should offer.

Return your response strictly in the following JSON format:
{
  "qualifiedStatus": "Qualified | High Merit | Nurturing",
  "aiInsights": "Your strategic recommendation sentence here."
}`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const resultText = response.text || "{}";
    const parsed = JSON.parse(resultText.trim());
    
    return {
      qualifiedStatus: parsed.qualifiedStatus || "Qualified",
      aiInsights: parsed.aiInsights || "Inbound lead processed. Suggesting standard customized marketing sprint and SEO roadmap."
    };
  } catch (error) {
    console.error("Failed to run AI Lead Qualification:", error);
    return {
      qualifiedStatus: "Qualified",
      aiInsights: "Inbound lead qualified. Setup an exploratory consultation call regarding customized solutions."
    };
  }
}

// 1. CRM Leads API Endpoints
app.get("/api/leads", (req, res) => {
  res.json({ leads: leadsDatabase });
});

app.post("/api/leads", async (req, res) => {
  const { name, email, phone, companyName, service, marketingBudget, notes } = req.body;
  if (!name || !email || !phone) {
    return res.status(400).json({ error: "Name, email, and phone are required parameters" });
  }

  // Trigger AI qualification analysis (Lazy/Parallel runtime or direct)
  const aiEvaluation = await qualifyLeadWithAI({ name, email, phone, companyName, service, marketingBudget, notes });

  const newLead: Lead = {
    id: `lead-${Date.now()}`,
    name,
    email,
    phone,
    companyName: companyName || "Independent Elite Professional",
    service: service || "General Exploration Strategy",
    marketingBudget: marketingBudget || "Not explicitly specified",
    notes: notes || "No additional comments.",
    date: new Date().toISOString(),
    qualifiedStatus: aiEvaluation.qualifiedStatus,
    aiInsights: aiEvaluation.aiInsights,
    status: "active"
  };

  leadsDatabase.unshift(newLead);
  res.status(201).json({ success: true, lead: newLead });
});

app.post("/api/leads/archive", (req, res) => {
  const { id } = req.body;
  const leadIndex = leadsDatabase.findIndex(l => l.id === id);
  if (leadIndex !== -1) {
    leadsDatabase[leadIndex].status = "archived";
    return res.json({ success: true, leads: leadsDatabase });
  }
  res.status(404).json({ error: "Lead not found" });
});

app.post("/api/leads/delete", (req, res) => {
  const { id } = req.body;
  leadsDatabase = leadsDatabase.filter(l => l.id !== id);
  res.json({ success: true, leads: leadsDatabase });
});

// 2. Dashboard Strategic Statistics Endpoint
app.get("/api/stats", (req, res) => {
  const activeLeads = leadsDatabase.filter(l => l.status === "active");
  const totalInboundCount = leadsDatabase.length;
  const highMeritCount = leadsDatabase.filter(l => l.qualifiedStatus === "High Merit").length;
  const webProjectsCount = leadsDatabase.filter(l => l.service.toLowerCase().includes("web") || l.service.toLowerCase().includes("landing")).length;
  const marketingProjectsCount = totalInboundCount - webProjectsCount;

  res.json({
    metrics: {
      totalCampaignsCount: 524,
      websitesDeliveredCount: 128,
      satisfactionRatePct: 98.4,
      roiGrowthPct: 320,
      activeLeadsCount: activeLeads.length,
      highMeritCount,
      webProjectsCount,
      marketingProjectsCount
    },
    serviceDistribution: {
      seo: 34,
      googleAds: 22,
      metaAds: 18,
      webApps: 15,
      automation: 11
    }
  });
});

// 3. AI Proposal Generator Endpoint
app.post("/api/proposal/generate", async (req, res) => {
  const { companyName, industry, currentWebsite, challenges, desiredFuture, selectedServices } = req.body;
  
  if (!companyName || !industry) {
    return res.status(400).json({ error: "Company name and industry are essential for creating an automated proposal" });
  }

  const serviceList = Array.isArray(selectedServices) ? selectedServices.join(", ") : "AI SEO Optimization, Web Design, Conversion funnels";

  if (!aiClient) {
    // Elegant high-fidelity fallback markdown proposal if API key is not active yet
    const fallbackTemplate = `
# EXPEDITION REPORT: DIGITAL EMPIRE ROADMAP
## Prepared exclusively for **${companyName}** (${industry})
### Driven by AI Operations at **Retofy Media**

---

### Executive Vision
${companyName} stands in a powerful position within the ${industry} domain. By introducing our signature hyper-accelerated AI strategy, we intend to completely bypass standard organic SEO bottlenecks, automate buyer capture, and deliver an immersive, premium web portal.

### 🗺️ Custom Strategic Phases

#### Phase 1: High-Conversion Structural Blueprint
- **Immersive Technical Design**: Complete overhaul with Next.js architecture, matte black luxury glass aesthetics, and responsive micro-interactions (Awwwards design caliber).
- **Interactive Friction Elimination**: Fast page load speeds (Lighthouse 95+) optimized specifically for elite mobile conversion metrics.

#### Phase 2: Autonomous Traffic Engine (AI SEO & Elite Search Ads)
- **Holographic Core Keyword Authority**: Focus on high-intent customer search clusters, bypassing typical competition with AI-driven content clusters.
- **Micro-Targeted Acquisition Framework**: Deploy low-cost PPC campaigns paired with dynamic landing page routing to maximize high-quality leads.

#### Phase 3: Connected CRM Automation
- **Unified Leads Processing Pipeline**: Routing web inquiries directly into interactive qualification layers, triggering real-time WhatsApp alert hooks.
- **Client Conversion Optimization**: Embed smart booking channels and persistent touchpoints for seamless conversion workflows.

---

### 💼 Integrated Action Deliverables
1. **Premium Modern Website Portal**: 1x Customized Next.js/React layout.
2. **AI Lead Qualifier & Live Chat Bot**: Instant qualification of inbound opportunities.
3. **Comprehensive Monthly Campaigns**: Unified SEO sprints, Meta ads, Google Ads, and Performance Marketing dashboard.

> **Next Step Forward**: Launch custom exploration immediately on WhatsApp: [Click here to book your priority kick-off session](https://wa.me/919153758912?text=Hi%20Retofy%20Media,%20I'm%20ready%20to%20review%20co-strategy%20deliverables%20for%20${encodeURIComponent(companyName)}.)
    `;
    return res.json({ proposal: fallbackTemplate.trim(), modelUsed: "Local Strategic Template (Offline Mode)" });
  }

  try {
    const prompt = `You are the lead AI branding strategist and Creative Director at Retofy Media Pvt Ltd.
Your job is to generate a comprehensive, visually stunning, conversion-focused executive proposal for a high-potential prospect client.

Prospective Client Information:
- Company Name: ${companyName}
- Industry: ${industry}
- Current Website: ${currentWebsite || "None (New Empire Building)"}
- Major Bottlenecks & Challenges: ${challenges || "Inadequate organic inquiries, slow development sprints, outdated web styling."}
- Intended Business Goal: ${desiredFuture || "Acquire scalable automated client flow, hyper-premium visual styling, 300% ROI scale."}
- Requested Services: ${serviceList}

Structure the proposal meticulously in elegant Markdown format using these precise corporate headings:
1. **EXECUTIVE CO-STRATEGY VISION** (Analyze their specific industry and outline our customized AI-infused blueprint to outpace competitors)
2. **THE THREE-STAGE TRANSFORMATION SHIFT** (Detail three solid, highly operational tactical phases tailored to their requested operations)
3. **IMPACT DELIVERABLES GRID** (Detail the tangible results we will implement e.g., Next.js web ecosystem, custom campaign optimization, lead tracking portal)
4. **TECHNOLOGY ACCELERATION BLUEPRINT** (Highlight tools like Next.js, OpenAI, Claude AI, and modern web platforms used)
5. **ELITE BRANDING & ROI CONVERSION PATHWAY** (Analyze how we establish visual authority style and direct high-value traffic directly to conversion triggers without revealing standard pricing metrics)

Keep the language professional, exceptionally inspiring, luxury corporate, and cinematic. Do not include any standard pricing tables or numeric quotes, strictly emphasize custom bespoke pricing on exploration. End with an invitation to finalize details over an expert WhatsApp consultation.`;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt
    });

    return res.json({ 
      proposal: response.text || "Failed to output structured proposal. Please run request explore call.",
      modelUsed: "gemini-3.5-flash"
    });
  } catch (error: any) {
    console.error("Failed to generate AI proposal:", error);
    res.status(500).json({ error: "AI Engine experience timed out, running locally", fallback: true });
  }
});

// 4. Server-Side AI Chatbot routing
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message content cannot be empty" });
  }

  const systemPrompt = `You are \"RetofAI\", the intelligent agent and representative representing Retofy Media Pvt Ltd.
Retofy Media details:
- Business: Leading AI-Powered Digital Marketing & Website Development Agency.
- Focus: Elite brand building, high-converting websites (WordPress, Shopify, Next.js Custom development), AI Automation Pipelines, Conversion rate optimization, SEO (Technical, local, AI search ready), Performance marketing (Google/Meta Ads), and CRM integrations.
- Contact Details: Email is info@retofyglobal.cloud, WhatsApp Number: +91 9153758912.
- Interactive Location: 83 Radhey Shyam Park Extension, Krishna Nagar, Delhi - 110051, India.
- Domain: https://retofymedia.cloud.
- CTA Guideline: Retofy Media NEVER displays rigid pricing online. We provide optimized bespoke quotes based on active exploration. Gently nudge the user to schedule a discovery call or message on WhatsApp.
- Base WhatsApp prefilled links:
  - Technical inquiry: https://wa.me/919153758912?text=Hi%20Retofy%20Media,%20I%20want%20to%20discuss%20my%20website%20development%20project.
  - Marketing query: https://wa.me/919153758912?text=Hi%20Retofy%20Media,%20I'm%20exploring%20active%20SEO%20and%20ads%20strategy.
  - Free Strategy: https://wa.me/919153758912?text=Hi%20Retofy%20Media,%20I'm%20booking%20my%20exclusive%20AI%20consultation%20sprint.

Formatting Rule:
Ensure responses are beautifully structured in clear paragraphs, with custom list items where helpful. Keep tone inspiring, high-tech, welcoming, and direct.`;

  if (!aiClient) {
    // Elegant local bot responses if key is not active yet
    const query = message.toLowerCase();
    let responseText = "Hello! I'm RetofAI, your strategic digital growth companion. I'd love to help you build an elite online presence with Retofy Media!";
    
    if (query.includes("price") || query.includes("cost") || query.includes("how much")) {
      responseText = "At Retofy Media, we design custom systems crafted uniquely for your digital empire. Therefore, we do not show generic pricing plans online. We'd love to analyze your business scope and structure a highly customized ROI blueprint! Why not book a 1-on-1 strategy call with our experts? Let's talk over [WhatsApp](https://wa.me/919153758912?text=Hi%20Retofy%20Media,%20I%20would%20like%20to%20get%20a%20bespoke%20scope%20and%20pricing%20quote).";
    } else if (query.includes("seo") || query.includes("marketing") || query.includes("google") || query.includes("ads")) {
      responseText = "We manage performance-driven SEO and Ad campaigns that scale conversion targets up to 300%. Our AI SEO processes accelerate typical search indexing times. Let our lead growth strategist coordinate your traffic blueprint via [WhatsApp Growth Strategy Inquiry](https://wa.me/919153758912?text=Hi%20Retofy%20Media,%20I%20want%20to%20boost%20our%20Meta%2FGoogle%20ads%20conversions).";
    } else if (query.includes("web") || query.includes("wordpress") || query.includes("next") || query.includes("develop")) {
      responseText = "Our team specializes in creating high-speed, immersive Next.js reactive portals, custom WordPress authority suites, and advanced high-fidelity Shopify stores. Our design and development sprints prioritize beautiful glassmorphism gradients and speed standards (Lighthouse 95+ score). Let's lay out your digital product on a free blueprint design session. [Message our Development Team directly](https://wa.me/919153758912?text=Hi%20Retofy%20Media,%20I'm%20interested%20in%20creating%20a%20high-performance%20web%20app).";
    } else if (query.includes("address") || query.includes("location") || query.includes("where")) {
      responseText = "Our official agency address is: **Retofy Media Pvt Ltd, 83 Radhey Shyam Park Extension, Krishna Nagar, Delhi – 110051, India**. We serve an elite international roster of clients globally! Feel free to mail us at info@retofyglobal.cloud or contact us over [WhatsApp](https://wa.me/919153758912).";
    } else if (query.includes("whatsapp") || query.includes("contact") || query.includes("phone")) {
      responseText = "You can connect with us directly over WhatsApp at **+91 9153758912** or [Click here to launch instant WhatsApp Chat](https://wa.me/919153758912). Alternatively, drop us an email at info@retofyglobal.cloud, or drop your contact digits in our interactive multi-step CRM form inside the portal!";
    }

    return res.json({ response: responseText, source: "Retofy Local Knowledge Agent" });
  }

  try {
    // Build context-rich payload
    const formattedHistory = Array.isArray(history) 
      ? history.slice(-6).map((msg: any) => ({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        }))
      : [];

    const chatInstance = aiClient.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.75
      },
      history: formattedHistory
    });

    const response = await chatInstance.sendMessage({ message: message });
    return res.json({ response: response.text, source: "RetofAI Intelligence Spark" });
  } catch (error: any) {
    console.error("AI Chatbot routing failed:", error);
    res.status(500).json({ error: "AI Chatbot assistant is calibrating, please try again." });
  }
});

// Configure Vite middleware or static serving
async function configureAppServer() {
  if (process.env.NODE_ENV !== "production") {
    // Create Vite server in middleware mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    // Use vite's connect instance as middleware
    app.use(vite.middlewares);
    console.log("Middlewares loaded: Active Vite pipeline running on port", PORT);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Middlewares loaded: Production Static Distribution deployed targeting dist.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[FULLSTACK CONTAINER] Retofy Media digital engine listening at http://0.0.0.0:${PORT}`);
  });
}

configureAppServer().catch(err => {
  console.error("Server bootstrapping crashed:", err);
});
