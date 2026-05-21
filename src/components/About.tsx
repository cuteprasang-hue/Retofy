import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, Workflow, Lightbulb, MapPin, Sparkles, Building } from "lucide-react";

export default function About() {
  const workflowPillars = [
    {
      id: "wf-1",
      icon: <Workflow className="w-5 h-5 text-brand-cyan" />,
      title: "AI-First Operations",
      text: "We streamline traditional coding and targeting tasks down to minutes, allowing our senior creative directors to focus strictly on world-class aesthetics and conversion-centered strategy."
    },
    {
      id: "wf-2",
      icon: <Lightbulb className="w-5 h-5 text-brand-violet" />,
      title: "Synergy of Spirit & Logic",
      text: "We pair human-written luxury storytelling and beautiful bespoke UI designs with hyper-intelligent AI marketing spiders that crawl and evaluate search patterns in real-time."
    },
    {
      id: "wf-3",
      icon: <ShieldCheck className="w-5 h-5 text-green-400" />,
      title: "International Quality Standards",
      text: "Serving high-tier enterprises globally from our primary engineering facility in Krishna Nagar, Delhi, ensuring absolute regulatory compliance and optimized conversion ratios."
    }
  ];

  const timelineSteps = [
    {
      year: "Phase 1: Discovery Strategy Slices",
      title: "Diagnostic Brainstorming",
      description: "We analyze client keyword authority, crawl performance profiles, and map precise operational goals directly into a cohesive blueprint draft."
    },
    {
      year: "Phase 2: High-Luxury Aesthetic Design",
      title: "Frictionless UI Crafting",
      description: "Our design team structures high-fidelity black glass layouts, establishing typographic pairing matrices and responsive animation models."
    },
    {
      year: "Phase 3: Deep Technical Integration",
      title: "Next.js & API Architecture",
      description: "We implement super-fast React/Next.js frameworks, connect AI-qualification lead CRM lines, and mount automated WhatsApp chat webhooks."
    },
    {
      year: "Phase 4: Scaling & Campaign Dominance",
      title: "Multichannel Launch",
      description: "We deploy unified search campaigns, Meta/Google ads targeting clusters, and continuous SEO optimization loops to guarantee massive ROI."
    }
  ];

  return (
    <section id="about" className="py-24 relative bg-brand-matte overflow-hidden border-b border-white/5">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-bg-glow-purple rounded-full filter blur-3xl opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Headings */}
        <div className="flex flex-col items-start text-left mb-16 max-w-3xl">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-full border border-white/10 mb-4 font-mono text-xs text-brand-cyan font-bold tracking-widest uppercase">
            <span>ABOUT RETOFY MEDIA</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Pioneering the Future of Intelligent Digital Experiences
          </h2>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
            We are not a standard agency running cookie-cutter templates. Retofy Media is a forward-leaning technological collaborative. Founded on the principle that gorgeous human art and AI automation must fuse together, we build web structures that act as autonomous sales engines for your business.
          </p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          <div className="lg:col-span-6 space-y-6">
            {workflowPillars.map((pillar) => (
              <div 
                key={pillar.id}
                className="p-5 rounded-2xl bg-zinc-950/60 border border-white/5 hover:border-brand-cyan/20 transition-all duration-300 flex gap-4"
              >
                <div className="flex-shrink-0 p-3 rounded-xl bg-white/5 h-fit text-brand-cyan">
                  {pillar.icon}
                </div>
                <div className="text-left">
                  <h3 className="text-white text-base font-semibold mb-1 font-display tracking-wide">{pillar.title}</h3>
                  <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">{pillar.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 relative">
            {/* HQ Highlight card */}
            <div className="p-8 rounded-2xl glass-card neon-border-purple relative z-10 overflow-hidden text-left">
              <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-zinc-600">RETOFY_HQ_NODE</div>
              <div className="flex items-center gap-3 mb-6">
                <Building className="w-6 h-6 text-brand-violet" />
                <h3 className="text-white font-display font-bold text-xl tracking-wide">Delhi Command Center</h3>
              </div>
              
              <p className="text-zinc-300 text-sm leading-relaxed mb-6">
                Consolidating global performance-marketing systems, Retofy Media Pvt Ltd is structured as an authorized corporate entity. Our physical operational hub coordinates local campaigns, high-capacity backend servers, and web design workshops directly out of the heart of India.
              </p>

              <div className="flex flex-col gap-3 font-mono text-xs border-t border-white/5 pt-6">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-brand-cyan flex-shrink-0 mt-0.5" />
                  <div className="text-zinc-400">
                    <strong className="text-zinc-200">Address Address:</strong><br />
                    Retofy Media Pvt Ltd<br />
                    83 Radhey Shyam Park Extension<br />
                    Krishna Nagar, Delhi – 110051, India
                  </div>
                </div>
                <div className="flex items-center gap-2.5 mt-2">
                  <Sparkles className="w-4 h-4 text-brand-violet" />
                  <span className="text-zinc-300 font-bold">Registration Status: Active Pvt Ltd Matrix</span>
                </div>
              </div>
            </div>

            {/* Glowing ambient backing */}
            <div className="absolute inset-4 bg-brand-violet/20 blur-3xl rounded-full z-0 -rotate-12 pointer-events-none"></div>
          </div>

        </div>

        {/* Workflow Timeline Header */}
        <div className="border-t border-white/5 pt-16 flex flex-col items-center">
          <span className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase mb-2">SYSTEMATIC ACCELERATION TIMELINE</span>
          <h3 className="font-display text-2xl sm:text-3xl text-white font-bold mb-12">How We Launch Your Digital Empire</h3>

          {/* Workflow Steps Horizontal Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left w-full">
            {timelineSteps.map((step, idx) => (
              <div 
                key={idx} 
                className="p-5 rounded-2xl bg-zinc-950/40 border border-white/5 relative flex flex-col hover:border-brand-cyan/20 transition-colors group"
              >
                <div className="font-mono text-[10px] text-brand-cyan font-semibold tracking-wider uppercase mb-3">
                  {step.year}
                </div>
                <h4 className="text-white text-base font-bold mb-1.5 font-display tracking-wide">{step.title}</h4>
                <p className="text-zinc-400 text-xs leading-relaxed">{step.description}</p>
                
                {/* Horizontal flow line logic simulation */}
                <div className="absolute top-1/2 -right-3 w-6 h-px bg-brand-cyan/30 hidden lg:block group-last:hidden" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
