import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, BarChart4, Megaphone, Globe, Layers, CheckCircle, Mail, HelpCircle, ArrowRight,
  Code2, ShoppingBag, LayoutGrid, Users, HeartPulse, RefreshCw, Cpu, Brain
} from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

interface ServiceCardProps {
  service: any;
  idx: number;
  key?: string | number;
}

function ServiceCard({ service, idx }: ServiceCardProps) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Relative position from center of card (-0.5 to 0.5)
    const x = e.clientX - rect.left - width / 2;
    const y = e.clientY - rect.top - height / 2;
    
    // Dynamic 3D tilt calculations
    const rX = -(y / (height / 2)) * 7;
    const rY = (x / (width / 2)) * 7;
    
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  const getWaHref = (text: string) => {
    return `https://wa.me/919153758912?text=${encodeURIComponent(text)}`;
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      layout
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ 
        opacity: 1, 
        scale: isHovered ? 1.025 : 1, 
        y: 0,
        rotateX,
        rotateY,
      }}
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      transition={{ 
        type: "spring",
        stiffness: 150,
        damping: 18,
        mass: 0.7
      }}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1200,
      }}
      className="relative p-[1.5px] rounded-3xl overflow-hidden group shadow-2xl flex flex-col justify-between"
    >
      {/* Dynamic Rotating Conic Glowing Border Waves (Framer Motion inside CSS grid wrapper) */}
      <motion.div
        className="absolute inset-x-0 inset-y-0 w-[200%] h-[200%] -top-[50%] -left-[50%] bg-[conic-gradient(from_0deg,#8b5cf6,#06b6d4,#ec4899,#8b5cf6)] pointer-events-none"
        animate={isHovered ? {
          rotate: [0, 360],
        } : { rotate: 0 }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          opacity: isHovered ? 1 : 0.15,
          transition: "opacity 0.4s ease",
          transformOrigin: "center center",
        }}
      />

      {/* Extreme Visual Backlight Ambient blur */}
      <div 
        className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-violet to-brand-cyan opacity-0 group-hover:opacity-25 blur-xl transition-opacity duration-500 pointer-events-none"
        style={{
          transform: "translateZ(-10px)",
        }}
      />

      {/* Internal Content Shield container */}
      <div 
        className="relative z-10 p-6 sm:p-8 rounded-[22px] bg-[#050414] w-full h-full flex flex-col justify-between flex-1 overflow-hidden"
        style={{
          transform: "translateZ(30px)",
          transformStyle: "preserve-3d"
        }}
      >
        {/* Subtle decorative visual mesh inside card */}
        <div className="absolute inset-0 bg-radial-gradient(circle at 10px, rgba(255,255,255,0.01) 1px, transparent 1px) bg-size-[15px_15px] opacity-40 mix-blend-overlay pointer-events-none" />

        <div 
          className="text-left relative z-10"
          style={{ transform: "translateZ(15px)" }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="p-3.5 rounded-2xl bg-white/5 text-zinc-100 group-hover:bg-brand-cyan/15 group-hover:text-brand-cyan transition-all duration-300 neon-border-purple group-hover:neon-border-cyan">
              {service.icon}
            </div>
            <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase font-bold flex items-center gap-1">
              CAPABILITY_N0<AnimatedNumber value={idx + 1} duration={400} />
            </span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-glow-cyan transition-all duration-300">
            {service.title}
          </h3>
          <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
            {service.desc}
          </p>

          {/* Core Dynamic KPI Counters Metric Panel */}
          <div className="grid grid-cols-2 gap-4 my-6 p-4 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-md">
            {service.metrics.map((metric: any, mIdx: number) => (
              <div key={mIdx} className="text-left">
                <div className="text-[10px] font-mono tracking-wider text-zinc-500 uppercase">
                  {metric.label}
                </div>
                <div className="text-base sm:text-lg font-display font-extrabold text-[#22d3ee] mt-0.5 group-hover:text-glow-cyan transition-all duration-300">
                  <AnimatedNumber 
                    value={metric.value} 
                    decimals={metric.decimals} 
                    prefix={metric.prefix} 
                    suffix={metric.suffix} 
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="h-px bg-white/5 my-4"></div>

          <div className="flex flex-wrap gap-2 mb-8">
            {service.features.map((feat: string, fIdx: number) => (
              <span 
                key={fIdx} 
                className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/5 rounded-full font-mono text-[10px] text-zinc-300"
              >
                <CheckCircle className="w-3 h-3 text-brand-cyan" />
                <span>{feat}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Action Button styled as high-end glass trigger */}
        <a
          href={getWaHref(service.waMessage)}
          target="_blank"
          referrerPolicy="no-referrer"
          className="relative z-10 w-full mt-auto py-3.5 rounded-xl border border-white/10 hover:border-brand-cyan/40 bg-zinc-950/40 hover:bg-gradient-to-r hover:from-brand-violet hover:to-brand-cyan text-zinc-300 hover:text-white font-mono text-xs font-semibold text-center flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
        >
          <span>REQUEST PROJECT SCOPING</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
        </a>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<"marketing" | "development">("marketing");

  const marketingServices = [
    {
      id: "m-1",
      icon: <Search className="w-5 h-5 text-brand-cyan" />,
      title: "Generative Engine SEO",
      desc: "Upgrading classic SEO patterns to match generative AI search crawlers. We optimize technical architecture and content density to rank on Search GPT, Gemini, and Google organically.",
      features: ["Technical Audit", "Generative Schema Slices", "Local Keyword Clustering"],
      metrics: [
        { label: "Indexing Speed boost", value: 1.2, decimals: 1, suffix: "s" },
        { label: "Search Visibility Increase", value: 240, decimals: 0, suffix: "%" }
      ],
      waMessage: "Hi Retofy Media, I want a quote for SEO and core Search engine growth services."
    },
    {
      id: "m-2",
      icon: <BarChart4 className="w-5 h-5 text-brand-violet" />,
      title: "Performance Ads (Google & Meta)",
      desc: "Laser-focused ads running on custom pixel systems to guarantee maximum conversions. We deploy automated lookalike cohorts, real-time bid managers, and high-CTR custom design creatives.",
      features: ["Advanced Bid Rules", "Multivariate Ad Testing", "CAPI Server Routing"],
      metrics: [
        { label: "Average CTR Boost", value: 5.6, decimals: 1, suffix: "%" },
        { label: "Target ROAS Scale multiplier", value: 4.8, decimals: 1, suffix: "x" }
      ],
      waMessage: "Hi Retofy Media, I'm exploring active campaign setups for Meta & Google Ads."
    },
    {
      id: "m-3",
      icon: <Brain className="w-5 h-5 text-brand-fuchsia" />,
      title: "AI Marketing & Funnel Automation",
      desc: "Setting up self-qualifying leads funnels, programmatic content engines, and customized cross-platform client sequences linked directly to active auto-responders.",
      features: ["Automated CRM Lead Router", "Zapier Core Integrations", "Cold Audience Nurturing"],
      metrics: [
        { label: "Lead Qualification rate", value: 92, decimals: 0, suffix: "%" },
        { label: "CRM Sync Latency", value: 14, decimals: 0, suffix: "ms" }
      ],
      waMessage: "Hi Retofy Media, I want to discuss automating our client acquisitions funnel."
    },
    {
      id: "m-4",
      icon: <Megaphone className="w-5 h-5 text-green-400" />,
      title: "Social Media & Video Marketing",
      desc: "Developing cinematic visual authority profiles and optimized YouTube SEO tactics to lock in consistent buyer attention and direct high-value traffic straight to landing targets.",
      features: ["YouTube SEO Pipelines", "Brand Authority Guidelines", "Influencer Collaboration Sprints"],
      metrics: [
        { label: "Organic Impact reach", value: 350, decimals: 0, suffix: "%" },
        { label: "Direct Engagement Ratio", value: 18.4, decimals: 1, suffix: "%" }
      ],
      waMessage: "Hi Retofy Media, I need help scaling our Social Media & Video Marketing systems."
    }
  ];

  const developmentServices = [
    {
      id: "d-1",
      icon: <Code2 className="w-5 h-5 text-brand-cyan" />,
      title: "Custom Next.js Web Empires",
      desc: "Supercharging modern portals using decoupled headless architectures. We build highly scalable responsive frameworks featuring sub-second loading indexes and extreme design luxury.",
      features: ["SPA Dynamic Loading", "Awwwards-Level Design", "Lighthouse 95+ Clean Code"],
      metrics: [
        { label: "Core Web Speed index", value: 99, decimals: 0, suffix: "/100" },
        { label: "First Content Load", value: 0.45, decimals: 2, suffix: "s" }
      ],
      waMessage: "Hi Retofy Media, I need a custom Next.js web application or corporate portal quote."
    },
    {
      id: "d-2",
      icon: <ShoppingBag className="w-5 h-5 text-brand-violet" />,
      title: "Headless Shopify & E-Commerce",
      desc: "Custom commerce architectures that reduce checkout friction down to zero. We implement direct search indexes, optimized catalog caching, and beautiful custom purchase funnels.",
      features: ["Fast Page Render Sprints", "Headless Shopify Admin Sync", "Instant Interactive Checkouts"],
      metrics: [
        { label: "Checkout speed threshold", value: 42, decimals: 0, suffix: "%" },
        { label: "Render Lag limits", value: 0.12, decimals: 2, suffix: "s" }
      ],
      waMessage: "Hi Retofy Media, I need an e-commerce website development quote."
    },
    {
      id: "d-3",
      icon: <LayoutGrid className="w-5 h-5 text-brand-fuchsia" />,
      title: "Custom WordPress Authority",
      desc: "Structured, clean and secure WordPress development tailored for brands that want easy backend administrative controls alongside world-class SEO optimization outputs.",
      features: ["Custom Theme Sprints", "Security Core Hardening", "Visual Content Editors"],
      metrics: [
        { label: "SEO Index Velocity boost", value: 180, decimals: 0, suffix: "%" },
        { label: "Security Core score", value: 100, decimals: 0, suffix: "%" }
      ],
      waMessage: "Hi Retofy Media, I need a high-end customized WordPress website quote."
    },
    {
      id: "d-4",
      icon: <Cpu className="w-5 h-5 text-green-400" />,
      title: "AI Chatbots & CRM Integrations",
      desc: "Injecting server-side AI brains and qualification dialogue sequences into physical website grids, automatically feeding warm lead contacts directly into sales databases.",
      features: ["Gemini Core API Mounting", "Custom Lead Capture Pipelines", "WhatsApp Business Hooks"],
      metrics: [
        { label: "Hot Leads Routed daily", value: 1420, decimals: 0, prefix: "+" },
        { label: "Query Resolution success", value: 89, decimals: 0, suffix: "%" }
      ],
      waMessage: "Hi Retofy Media, I want to integrate an AI Chatbot & automated Lead CRM."
    }
  ];

  const activeCollection = activeCategory === "marketing" ? marketingServices : developmentServices;

  return (
    <section id="services" className="py-24 relative bg-[#040216] cyber-grid border-b border-white/5">
      
      {/* Background neon glows */}
      <div className="absolute top-1/3 right-10 w-[500px] h-[500px] bg-bg-glow-cyan opacity-30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[500px] h-[500px] bg-bg-glow-purple opacity-25 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <span className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase mb-4">OUR SUITE OF SERVICES</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white font-bold tracking-tight mb-4 max-w-2xl">
            Bespoke Engineering & Marketing Powered by AI
          </h2>
          <p className="text-zinc-400 text-sm max-w-xl mb-10 leading-relaxed">
            We operate at the intersections of absolute pixel beauty and rigorous automation pipelines. Explore our professional capabilities designed to multiply your business growth.
          </p>

          {/* Categorized Toggle Buttons */}
          <div className="flex items-center bg-zinc-950 p-1.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setActiveCategory("marketing")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeCategory === "marketing" 
                  ? "bg-gradient-to-r from-brand-violet to-brand-cyan text-white shadow-md shadow-brand-violet/20" 
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <BarChart4 className="w-4 h-4" />
              <span>Digital Marketing Matrix</span>
            </button>
            <button
              onClick={() => setActiveCategory("development")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeCategory === "development" 
                  ? "bg-gradient-to-r from-brand-violet to-brand-cyan text-white shadow-md shadow-brand-violet/20" 
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>Website Dev & engineering</span>
            </button>
          </div>
        </div>

        {/* Services Showcase Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {activeCollection.map((service, idx) => (
              <ServiceCard 
                key={service.id} 
                service={service} 
                idx={idx} 
              />
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

