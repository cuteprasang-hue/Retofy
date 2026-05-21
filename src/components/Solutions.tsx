import React from "react";
import { motion } from "motion/react";
import { Cpu, Terminal, ArrowUpRight, Workflow, Database, Bot, BrainCircuit } from "lucide-react";

export default function Solutions() {
  const aiSolutions = [
    {
      id: "s-1",
      icon: <Bot className="w-5 h-5 text-brand-cyan" />,
      title: "Interactive AI Chatbots",
      text: "We mount contextual models directly on active server nodes, answering visitor questions 24/7 about your business and pre-filling high-value WhatsApp links.",
      glow: "cyan"
    },
    {
      id: "s-2",
      icon: <BrainCircuit className="w-5 h-5 text-brand-violet" />,
      title: "AI Lead Qualifications",
      text: "Our custom server API checks incoming data on submission, evaluating client company profiles, active budgets, and industry sectors to write a customized marketing synopsis for our admins.",
      glow: "purple"
    },
    {
      id: "s-3",
      icon: <Workflow className="w-5 h-5 text-brand-fuchsia" />,
      title: "Corporate Workflow Automation",
      text: "Synchronizing contact submissions and sales pipelines instantly across CRM databases, Google Sheets, slack chains, and automatic email routers via custom-built script managers.",
      glow: "fuchsia"
    },
    {
      id: "s-4",
      icon: <Database className="w-5 h-5 text-green-400" />,
      title: "Predictive Campaign Dashboards",
      text: "Unified analytical workspaces that display Google/Meta campaign indices, tracking key conversions and suggesting automated budget routing directly based on conversion density.",
      glow: "green"
    }
  ];

  return (
    <section id="solutions" className="py-24 relative bg-brand-matte border-b border-white/5 overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-bg-glow-purple blur-3xl opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-16">
          <div className="text-left max-w-2xl">
            <span className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase mb-3 block">INTELLIGENT INTEGRATION</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white font-bold tracking-tight">
              Enterprise AI Solutions Built on Absolute Performance
            </h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-md text-left leading-relaxed">
            We build ready-to-scale AI software bridges. Instead of simple visual prompts, we integrate advanced cognitive helpers that streamline actual physical business operations.
          </p>
        </div>

        {/* Custom Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {aiSolutions.map((sol, index) => (
            <motion.div
              key={sol.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-6 sm:p-8 rounded-3xl bg-zinc-950/60 border border-white/5 hover:border-brand-cyan/20 cursor-default group overflow-hidden text-left"
            >
              <div className="absolute inset-0 bg-[#0c0a25] opacity-0 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />

              <div className="flex items-center justify-between mb-6 relative z-10">
                <div className="p-3 bg-white/5 group-hover:bg-brand-cyan/15 rounded-2xl text-zinc-300 group-hover:text-brand-cyan transition-all duration-300">
                  {sol.icon}
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[9px] text-zinc-600 group-hover:text-brand-cyan transition-colors">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>NODE_SYS_0{index + 1}</span>
                </div>
              </div>

              <div className="relative z-10 transition-transform duration-300">
                <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2 tracking-wide group-hover:text-glow-cyan">
                  {sol.title}
                </h3>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {sol.text}
                </p>
              </div>

              {/* Glowing Corner accent */}
              <div className={`absolute top-0 right-0 w-16 h-1 bg-gradient-to-l ${
                sol.glow === "cyan" ? "from-brand-cyan" : sol.glow === "purple" ? "from-brand-violet" : sol.glow === "fuchsia" ? "from-brand-fuchsia" : "from-green-400"
              } to-transparent transform scale-x-0 group-hover:scale-x-100 origin-right transition-transform duration-300`}></div>
            </motion.div>
          ))}
        </div>

        {/* Live Simulation of an Active Neural Node */}
        <div className="mt-12 p-6 rounded-3xl glass-card neon-border-purple relative overflow-hidden text-left bg-zinc-950/75">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div className="flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-brand-cyan animate-spin" style={{ animationDuration: '4s' }} />
              <span className="font-mono text-[10px] text-zinc-400 font-bold tracking-widest uppercase">RETOFY_NEURAL_NETWORK_LINE.XML</span>
            </div>
            <div className="font-mono text-[9px] text-brand-cyan bg-brand-cyan/10 px-2.5 py-0.5 rounded border border-brand-cyan/20">
              SYNAPS_CAPACITY_ACTIVE
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-brand-cyan/25 transition-all">
              <span className="font-mono text-[9px] text-zinc-500 uppercase">SYSTEM BRIDGES</span>
              <div className="text-lg font-display text-white font-bold mt-1">4 Active Nodes</div>
              <p className="text-zinc-400 text-[10px] leading-relaxed mt-1">Seamless CRM synchronization triggers instantly.</p>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-brand-purple/25 transition-all">
              <span className="font-mono text-[9px] text-zinc-500 uppercase">INQUIRY SPECTRUM</span>
              <div className="text-lg font-display text-brand-violet font-bold mt-1">Unified</div>
              <p className="text-zinc-400 text-[10px] leading-relaxed mt-1">Piping leads to both email alert chains and dashboard caches.</p>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-brand-cyan/25 transition-all">
              <span className="font-mono text-[9px] text-zinc-500 uppercase">ROUTING ATTRIBUTION</span>
              <div className="text-lg font-display text-brand-cyan font-bold mt-1">Server-Driven</div>
              <p className="text-zinc-400 text-[10px] leading-relaxed mt-1">Guarantees precise local attribution indexes.</p>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-green-400/25 transition-all">
              <span className="font-mono text-[9px] text-zinc-500 uppercase">API SPEED DEVIATIONS</span>
              <div className="text-lg font-display text-green-400 font-bold mt-1">Ultra-Low</div>
              <p className="text-zinc-400 text-[10px] leading-relaxed mt-1">Average execution latency stands tight under 22ms.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
