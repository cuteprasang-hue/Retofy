import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, Sparkles, TrendingUp, Cpu, Globe, Search, ArrowUpRight, CheckCircle2, Terminal, Code
} from "lucide-react";

interface HeroProps {
  onNavigate: (target: string) => void;
  onOpenProposal: () => void;
}

export default function Hero({ onNavigate, onOpenProposal }: HeroProps) {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const headlines = [
    "Building Digital Empires with AI",
    "Where Creativity Meets Intelligent Automation",
    "Future-Ready Marketing & Web Experiences",
    "AI-Powered Marketing. Elite Web Development.",
    "Transforming Brands Into Digital Powerhouses"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % headlines.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 25; // mild displacement factor
    const y = (e.clientY - top - height / 2) / 25;
    setMousePosition({ x, y });
  };

  const WHATSAPP_QUOTE_URL = "https://wa.me/919153758912?text=Hi%20Retofy%20Media,%20I%20want%20to%20request%20a%20strategic%20project%20quote.";
  const WHATSAPP_CONSULT_URL = "https://wa.me/919153758912?text=Hi%20Retofy%20Media,%20I%20want%20to%2520book%20a%20free%20AI%20growth%20consultation.";

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-28 overflow-hidden bg-brand-matte cyber-grid flex items-center justify-center"
    >
      {/* Dynamic Background Glowing Fields */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-bg-glow-purple rounded-full filter blur-3xl opacity-40 animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-bg-glow-cyan rounded-full filter blur-3xl opacity-45 pointer-events-none"></div>

      {/* Floating Network Star Dust Nodes */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [1, 2, 1],
              opacity: [0.2, 0.8, 0.2],
              y: [0, -30, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-12">
        
        {/* Left Headline Copy Context */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          
          {/* Elite Micro Tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-brand-violet/10 to-brand-cyan/10 border border-brand-violet/30"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-cyan animate-spin" style={{ animationDuration: '3s' }} />
            <span className="text-xs font-mono tracking-wider text-brand-cyan uppercase font-semibold">
              NEXT-GEN AGENCY MATRIX
            </span>
          </motion.div>

          {/* Rotating Breathtaking Header */}
          <div className="h-40 sm:h-32 md:h-36 lg:h-44 xl:h-40 flex items-center">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-none">
              <AnimatePresence mode="wait">
                <motion.span
                  key={headlineIndex}
                  initial={{ opacity: 0, y: 25, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -25, filter: "blur(6px)" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="inline-block bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent"
                >
                  {headlines[headlineIndex]}
                </motion.span>
              </AnimatePresence>
            </h1>
          </div>

          <p className="text-zinc-400 text-base md:text-lg max-w-xl font-sans tracking-wide leading-relaxed">
            Retofy Media orchestrates immersive web architectures paired with high-growth AI digital marketing. We craft digital empires that scale conversions, qualify leads autonomously, and automate operations with elite craftsmanship.
          </p>

          {/* Luxury High-Stakes CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
            
            <a
              id="hero-quote-trigger"
              href={WHATSAPP_QUOTE_URL}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-brand-violet to-brand-cyan hover:from-brand-cyan hover:to-brand-fuchsia text-white rounded-xl shadow-xl shadow-brand-violet/30 font-semibold tracking-wide transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.02]"
            >
              <Cpu className="w-4 h-4" />
              <span>Request Custom Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <button
              id="hero-proposal-model-trigger"
              onClick={onOpenProposal}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-zinc-950/80 border border-brand-violet/40 hover:border-brand-cyan text-zinc-100 hover:text-white rounded-xl hover:shadow-lg hover:shadow-brand-cyan/15 font-semibold tracking-wide backdrop-blur-md transition-all duration-300 transform hover:-translate-y-1"
            >
              <Sparkles className="w-4 h-4 text-brand-cyan" />
              <span>Get Free AI Strategy Strategy</span>
            </button>

          </div>

          {/* Quick authority claims */}
          <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 border-t border-white/5 pt-6 w-full text-zinc-500 font-mono text-xs">
            <div className="flex items-center gap-1.5 hover:text-zinc-300 transition-colors">
              <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
              <span>Zero Maintenance Bottlenecks</span>
            </div>
            <div className="flex items-center gap-1.5 hover:text-zinc-300 transition-colors">
              <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
              <span>Integrated AI Optimization</span>
            </div>
            <div className="flex items-center gap-1.5 hover:text-zinc-300 transition-colors">
              <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
              <span>Preformatted Leads Funneling</span>
            </div>
          </div>

        </div>

        {/* Right 3D Dashboard Command Center Model Simulation */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0">
          
          {/* Parallax Container */}
          <motion.div
            style={{
              x: mousePosition.x * 0.7,
              y: mousePosition.y * 0.7,
              rotateX: -mousePosition.y * 0.5,
              rotateY: mousePosition.x * 0.5,
            }}
            transition={{ type: "spring", stiffness: 75, damping: 20 }}
            className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square max-w-lg mx-auto"
          >
            
            {/* Base Card Layer: Holographic Operational Framework */}
            <div className="absolute inset-0 rounded-2xl glass-card neon-border-purple p-6 flex flex-col justify-between overflow-hidden shadow-2xl">
              
              {/* Star Tech lines */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-radial-gradient(ellipse, #8b5cf6 0%, transparent 100%) opacity-30"></div>
              
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="text-[10px] font-mono text-zinc-500 tracking-wider">
                  RETOFY_OPS_CORE.EXE
                </div>
                <div className="flex items-center gap-1.5 bg-brand-cyan/15 text-brand-cyan px-2.5 py-0.5 rounded text-[9px] font-mono border border-brand-cyan/30">
                  <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-ping"></span>
                  LIVE TELEMETRY
                </div>
              </div>

              {/* Dynamic Interactive Analytics Mockup Graphic */}
              <div className="my-auto flex flex-col gap-4">
                
                {/* Simulated Campaign optimization chart */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-end text-[10px] font-mono text-zinc-400">
                    <span>Inbound Lead Generation Sprint</span>
                    <span className="text-brand-cyan font-bold">+342% ROI Growth</span>
                  </div>
                  <div className="h-16 relative bg-white/5 rounded-lg border border-white/5 flex items-end overflow-hidden p-1">
                    {/* SVG Neon Grid Chart */}
                    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M 0 80 Q 20 40 40 60 T 80 20 L 100 0 L 100 100 L 0 100 Z" fill="url(#chartGlow)" />
                      <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(255,255,255,0.05)" strokeDasharray="5,5" />
                    </svg>

                    {/* Bar details */}
                    {[50, 65, 45, 80, 55, 90, 85, 95, 110, 140, 150].map((val, idx) => (
                      <motion.div
                        key={idx}
                        className="flex-1 bg-gradient-to-t from-brand-violet to-brand-cyan m-0.5 rounded-sm"
                        style={{ height: `${(val / 160) * 100}%` }}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: idx * 0.05, duration: 0.5 }}
                      />
                    ))}
                  </div>
                </div>

                {/* Simulated keywords target lists */}
                <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                  <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-white/5 flex items-center justify-between">
                    <span className="text-zinc-500">Avg Page Index</span>
                    <span className="text-zinc-100 font-bold">0.18s</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-zinc-950/80 border border-white/5 flex items-center justify-between">
                    <span className="text-zinc-500">GEO Authority</span>
                    <span className="text-brand-fuchsia font-bold">96%</span>
                  </div>
                </div>

              </div>

              {/* Status metrics footer */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4 text-[10px] font-mono text-zinc-400">
                <div className="flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Delhi HQ Node Active</span>
                </div>
                <span>Server uptime: 99.98%</span>
              </div>
            </div>

            {/* Float Element #2 (Parallax Secondary Layer): Floating Glass SEO widget */}
            <motion.div
              style={{
                x: -mousePosition.x * 0.7,
                y: -mousePosition.y * 1.2,
                rotateZ: -5,
              }}
              className="absolute -top-6 -right-6 w-44 p-3 rounded-lg glass-card neon-border-cyan shadow-xl pointer-events-none"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1 rounded bg-brand-cyan/20">
                  <TrendingUp className="w-3.5 h-3.5 text-brand-cyan" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-brand-cyan font-bold">AI Google Ads</span>
              </div>
              <div className="text-lg font-display text-white font-bold leading-none">
                +420% Sprints
              </div>
              <div className="text-[9px] font-mono text-zinc-500 mt-1">
                Clickthrough Accelerated
              </div>
            </motion.div>

            {/* Float Element #3: Custom Interactive Code Snip floating layer */}
            <motion.div
              style={{
                x: mousePosition.x * 0.9,
                y: -mousePosition.y * 0.9,
                rotateZ: 4,
              }}
              className="absolute -bottom-8 -left-6 w-48 p-3 rounded-lg bg-zinc-950/90 border border-white/10 shadow-xl font-mono text-[9px] text-[#f43f5e] pointer-events-none"
            >
              <div className="flex items-center gap-1.5 text-zinc-500 border-b border-white/5 pb-1.5 mb-1.5">
                <Terminal className="w-3 h-3" />
                <span>retofy-seo-engine.ts</span>
              </div>
              <div className="text-zinc-400">
                <span className="text-brand-cyan">const</span> generateGEO = () =&gt; &#123;
              </div>
              <div className="text-zinc-300 pl-3">
                optimizeCoreHeader();
              </div>
              <div className="text-zinc-300 pl-3">
                pushToGoogleSearch();
              </div>
              <div className="text-zinc-400">&#125;;</div>
              <div className="text-brand-fuchsia text-right mt-1.5 text-[8px] animate-pulse">
                // SPREADING CORE VITALITY...
              </div>
            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}
