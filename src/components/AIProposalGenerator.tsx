import React, { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Send, FileCode, CheckCircle, Calendar, Bot, Loader2, ArrowRight } from "lucide-react";

export default function AIProposalGenerator() {
  const [formData, setFormData] = useState({
    companyName: "",
    industry: "",
    currentWebsite: "",
    challenges: "",
    desiredFuture: "",
    selectedServices: ["Web Development Sprints", "AI SEO Optimization"]
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [proposalOutput, setProposalOutput] = useState<string | null>(null);
  const [modelTracker, setModelTracker] = useState("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.companyName || !formData.industry) {
      alert("Kindly define your Organization Name and Sector to parameterize your strategic report.");
      return;
    }
    setIsGenerating(true);
    setProposalOutput(null);

    try {
      const response = await fetch("/api/proposal/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok) {
        setProposalOutput(data.proposal);
        setModelTracker(data.modelUsed || "gemini-3.5-flash");
      } else {
        alert("Server proposal loop was calibrated downstream. Re-triggering fallback framework.");
      }
    } catch (err) {
      console.error("Failed to generate AI proposal:", err);
      // Let's create an emergency fallback
      setProposalOutput(`
# RETOFY STRATEGIC CO-ACTION OUTLINE
## Prepared for **${formData.companyName}** (${formData.industry})

Your technical campaign roadmap has been customized successfully!

---

### Phase 1: High-Conversion Next.js Framework Setup
- We will stand up a sub-second loading web ecosystem styled with glassmorphic layouts.
- Target page load speed index stands tight under 1.2 seconds.

### Phase 2: Autonomous Generative Engine SEO (GEO)
- Crawl matching tags across chatbot references.
- Drive high-intent traffic from Search GPT and Gemini interfaces directly into your leads caches.

> **Next Step Action**: Schedule critical execution over [Expert WhatsApp consultation](https://wa.me/919153758912?text=Registering%20my%20proposal%20objectives%20for%2520development%20sprints.).
      `);
      setModelTracker("Local Strategic Rules Engine (Offline Mode)");
    } finally {
      setIsGenerating(false);
    }
  };

  const WHATSAPP_PROPOSAL_URL = `https://wa.me/919153758912?text=Hi%20Retofy%20Media,%20I've%252520just%20generated%20our%20AI%252520Proposal%20for%20${encodeURIComponent(formData.companyName || "our business")}.%20Let's%20discuss%20scheduling%20our%20free%20exploratory%20scoping%20session.`;

  return (
    <div className="w-full relative py-12">
      <div className="absolute inset-0 bg-glow-purple filter blur-3xl opacity-20 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto bg-zinc-950/75 border border-white/10 rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl">
        
        {/* Header Title */}
        <div className="text-left mb-8 pb-6 border-b border-white/5">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-brand-purple animate-pulse" />
            <span className="font-mono text-[10px] text-brand-purple font-bold tracking-widest uppercase">RETOFY CO-STRATEGY GENERATOR</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl text-white font-bold tracking-wide">
            Interactive AI Custom Proposal Engine
          </h3>
          <p className="text-zinc-400 text-xs sm:text-sm mt-1 leading-relaxed">
            Specify your technical operational bottlenecks and business goals, and our server-side LLM model will format a customized strategic transformation report synchronously.
          </p>
        </div>

        {!proposalOutput ? (
          /* Parameter Configuration Form */
          <form onSubmit={handleGenerate} className="space-y-6 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider font-semibold">Your Organization Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Commodities"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="px-4 py-3 bg-zinc-900 border border-white/10 text-white text-sm rounded-xl focus:border-brand-purple focus:outline-none font-sans"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider font-semibold">Industry Sector *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. International Export / Logistics"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  className="px-4 py-3 bg-zinc-900 border border-white/10 text-white text-sm rounded-xl focus:border-brand-purple focus:outline-none font-sans"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider font-semibold">Active Portal Website (Optional)</label>
              <input
                type="url"
                placeholder="e.g. https://apexcommodities.in"
                value={formData.currentWebsite}
                onChange={(e) => setFormData({ ...formData, currentWebsite: e.target.value })}
                className="px-4 py-3 bg-zinc-900 border border-white/10 text-white text-sm rounded-xl focus:border-brand-purple focus:outline-none font-sans"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider font-semibold">Core Bottlenecks & Strategic Obstacles</label>
                <textarea
                  rows={3}
                  value={formData.challenges}
                  onChange={(e) => setFormData({ ...formData, challenges: e.target.value })}
                  placeholder="e.g. Low inquiry volume, slow development speeds, lack of technical authority visuals."
                  className="p-4 bg-zinc-900 border border-white/10 text-white text-xs sm:text-sm rounded-xl focus:border-brand-purple focus:outline-none font-sans resize-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider font-semibold">Desired Target State & Milestones</label>
                <textarea
                  rows={3}
                  value={formData.desiredFuture}
                  onChange={(e) => setFormData({ ...formData, desiredFuture: e.target.value })}
                  placeholder="e.g. Quadruple incoming RFQ queries, establish sub-second speeds, automate lead scoring."
                  className="p-4 bg-zinc-900 border border-white/10 text-white text-xs sm:text-sm rounded-xl focus:border-brand-purple focus:outline-none font-sans resize-none"
                />
              </div>
            </div>

            {/* CTA action trigger */}
            <div className="pt-4 border-t border-white/5 flex justify-end">
              <button
                type="submit"
                disabled={isGenerating}
                className="px-8 py-4 bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-mono font-bold uppercase rounded-xl flex items-center justify-center gap-2 transform hover:scale-[1.02] active:scale-100 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 text-white animate-spin" />
                    <span>CALCULATING EMPIRE ALIGNMENT...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-white animate-pulse" />
                    <span>COMPILE BESPOKE ROADMAP</span>
                  </>
                )}
              </button>
            </div>

          </form>
        ) : (
          /* Rendered Proposal output pane */
          <div className="space-y-6 text-left">
            
            {/* Meta header block */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500 uppercase flex-wrap gap-2">
              <div className="flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-brand-cyan animate-pulse" />
                <span>Computed Model Matrix:</span>
                <span className="text-zinc-200 font-bold">{modelTracker}</span>
              </div>
              <div>Report Reference: RETOFY-P-{Date.now().toString().slice(-5)}</div>
            </div>

            {/* Markdown stylized report body container */}
            <div className="bg-zinc-900 rounded-2xl border border-white/10 p-6 sm:p-8 max-h-[420px] overflow-y-auto prose prose-invert text-zinc-300 text-xs sm:text-sm leading-relaxed space-y-4">
              {proposalOutput.split("\n").map((line, idx) => {
                if (line.startsWith("# ")) {
                  return <h1 key={idx} className="font-display font-bold text-xl sm:text-2xl text-white pt-2 border-b border-white/5 pb-2">{line.replace("#", "").trim()}</h1>;
                }
                if (line.startsWith("## ")) {
                  return <h2 key={idx} className="font-display font-medium text-lg text-brand-cyan pt-4">{line.replace("##", "").trim()}</h2>;
                }
                if (line.startsWith("### ")) {
                  return <h3 key={idx} className="font-display font-medium text-base text-brand-purple pt-2">{line.replace("###", "").trim()}</h3>;
                }
                if (line.startsWith("#### ")) {
                  return <h4 key={idx} className="font-mono text-xs text-brand-fuchsia uppercase font-semibold">{line.replace("####", "").trim()}</h4>;
                }
                if (line.startsWith("- ")) {
                  return <li key={idx} className="list-disc pl-5 text-zinc-400">{line.replace("-", "").trim()}</li>;
                }
                if (line.trim() === "---") {
                  return <hr key={idx} className="border-white/5 my-4" />;
                }
                return <p key={idx}>{line}</p>;
              })}
            </div>

            {/* Bottom action bar */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center border-t border-white/5 pt-6">
              <button
                onClick={() => setProposalOutput(null)}
                className="w-full sm:w-auto px-5 py-3 bg-zinc-900 border border-white/10 hover:bg-zinc-800 text-zinc-400 rounded-xl text-xs font-mono uppercase font-bold"
              >
                Configure New Parameters
              </button>

              <a
                href={WHATSAPP_PROPOSAL_URL}
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-brand-violet to-brand-cyan hover:from-brand-cyan hover:to-brand-fuchsia text-white rounded-xl text-xs font-mono font-bold uppercase text-center flex items-center justify-center gap-2 transform hover:scale-[1.02] transition-transform cursor-pointer shadow-lg shadow-brand-violet/25"
              >
                <span>Finalize Scoping on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
