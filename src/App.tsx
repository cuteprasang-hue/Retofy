import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import Solutions from "./components/Solutions";
import Portfolio from "./components/Portfolio";
import About from "./components/About";
import BlogSection from "./components/BlogSection";
import InquiryForm from "./components/InquiryForm";
import AIProposalGenerator from "./components/AIProposalGenerator";
import AdminDashboard from "./components/AdminDashboard";
import AIChatbot from "./components/AIChatbot";
import WhatsAppWidget from "./components/WhatsAppWidget";
import { Cpu, Eye, ShieldCheck, Heart, ArrowUpRight, CheckCircle2, Star } from "lucide-react";

export default function App() {
  const [activeView, setActiveView] = useState<"agency" | "admin">("agency");
  const [leadRefreshKey, setLeadRefreshKey] = useState(0);

  const handleLeadSubmitted = () => {
    // Increment key to trigger refresh inside Admin Panel
    setLeadRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 font-sans relative overflow-hidden flex flex-col justify-between selection:bg-brand-cyan selection:text-black">
      
      {/* Frosted Glass Background Ambient Glowing Orbs */}
      <div className="absolute top-[-100px] left-[-100px] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[700px] h-[700px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[550px] h-[550px] bg-fuchsia-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Dot Grid overlay */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none" 
        style={{ 
          backgroundImage: "radial-gradient(#ffffff 0.5px, transparent 0.5px)", 
          backgroundSize: "30px 30px" 
        }}
      />

      {/* Floating Header Banner */}
      <header className="relative z-50">
        <Navbar 
          onNavigate={(sectionId) => {
            if (activeView !== "agency") {
              setActiveView("agency");
              setTimeout(() => {
                const element = document.getElementById(sectionId);
                if (element) {
                  element.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }, 250);
            } else {
              const element = document.getElementById(sectionId);
              if (element) {
                element.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }
          }}
          activeSection="home"
          onToggleChat={() => {
            const btn = document.getElementById("floating-ai-chatbot-launcher");
            if (btn) {
              (btn as HTMLButtonElement).click();
            }
          }}
          onToggleDashboard={() => {
            setActiveView(activeView === "admin" ? "agency" : "admin");
          }}
          showDashboard={activeView === "admin"}
        />
      </header>

      {/* Dynamic Main View Area / Transitions */}
      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          {activeView === "agency" ? (
            <motion.div
              key="agency-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              {/* Hero showcase */}
              <Hero 
                onNavigate={(sectionId) => {
                  const element = document.getElementById(sectionId);
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
                onOpenProposal={() => {
                  const element = document.getElementById("ai-generator");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
              />

              {/* Dynamic stats tracker */}
              <Stats />

              {/* Custom Proposals Builder */}
              <section id="ai-generator" className="py-24 relative border-b border-white/5 bg-[#050505] overflow-hidden cyber-grid">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                  <div className="text-center max-w-xl mx-auto mb-10">
                    <span className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase mb-3 block">GENERATIVE BLUEPRINTS</span>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                      Generate a Tailored Campaign Roadmap Instantly
                    </h2>
                    <p className="text-zinc-400 text-xs sm:text-sm">
                      Outline your core bottlenecks and targets. Our secure server-side model compiles a formatted digital transformation strategy right here.
                    </p>
                  </div>
                  <AIProposalGenerator />
                </div>
              </section>

              {/* Service matrix */}
              <Services />

              {/* Enterprise solutions */}
              <Solutions />

              {/* Case study comparisons */}
              <Portfolio />

              {/* About timelines */}
              <About />

              {/* Insights and blogs */}
              <BlogSection />

              {/* Qualified CRM Portal inquiries */}
              <section id="contact-panel" className="py-24 relative bg-[#050505] cyber-grid">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                  <div className="text-center max-w-xl mx-auto mb-10">
                    <span className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase mb-3 block">LET&apos;S ENGAGE</span>
                    <h2 className="font-display text-3xl sm:text-4xl text-white font-bold tracking-tight mb-2">
                      Secure Your Qualified Growth Diagnostic
                    </h2>
                    <p className="text-zinc-400 text-xs sm:text-sm">
                      Our system calibrates prospective campaigns against regional and global indexes, identifying high-intent growth parameters.
                    </p>
                  </div>
                  <InquiryForm onLeadSubmitted={handleLeadSubmitted} />
                </div>
              </section>

            </motion.div>
          ) : (
            <motion.div
              key="admin-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full py-16"
            >
              <div className="max-w-7xl mx-auto px-4 md:px-8">
                <AdminDashboard key={leadRefreshKey} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Trust Stats & Footer Bar styled with high-end glassmorphism */}
      <footer className="relative z-20 border-t border-white/10 bg-black/40 backdrop-blur-2xl py-12 px-4 md:px-12 flex flex-col justify-between items-center gap-8">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          
          <div className="flex flex-col text-left">
            <span className="text-3xl font-display font-black text-white tracking-tighter">500+</span>
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-bold mt-1">Campaigns Managed</span>
            <p className="text-[11px] text-zinc-500 mt-2 leading-relaxed">High-CTR lookalikes on Google, Meta, and Native systems.</p>
          </div>
          
          <div className="flex flex-col text-left border-t sm:border-t-0 sm:border-l border-white/10 pt-4 sm:pt-0 sm:pl-8">
            <span className="text-3xl font-display font-black text-white tracking-tighter">120+</span>
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-bold mt-1">Websites Delivered</span>
            <p className="text-[11px] text-zinc-500 mt-2 leading-relaxed">Decoupled Next.js apps, WooCommerce, and high-end portfolios.</p>
          </div>
          
          <div className="flex flex-col text-left border-t lg:border-t-0 lg:border-l border-white/10 pt-4 lg:pt-0 lg:pl-8">
            <span className="text-3xl font-display font-black text-white tracking-tighter">15+</span>
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-bold mt-1">Industries Served</span>
            <p className="text-[11px] text-zinc-500 mt-2 leading-relaxed">Scaling export houses, D2C fashion, medical systems, and SaaS.</p>
          </div>
          
          <div className="flex flex-col text-left border-t sm:border-t-0 sm:border-l border-white/10 pt-4 sm:pt-0 sm:pl-8">
            <span className="text-3xl font-display font-black text-white tracking-tighter">300%</span>
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-bold mt-1">Avg ROI Growth</span>
            <p className="text-[11px] text-zinc-500 mt-2 leading-relaxed">Guaranteed conversion increases using pixel routing mechanics.</p>
          </div>

          {/* Location & Primary Action Contact */}
          <div className="flex items-center justify-start lg:justify-end xl:col-span-1">
            <a 
              href="https://wa.me/919153758912?text=Hi%20Retofy%20Media,%20calling%20to%20claim%20my%20agency%20exploration%20blueprint." 
              className="flex items-center gap-4 group p-2 rounded-2xl hover:bg-white/5 transition-colors duration-300"
              target="_blank"
              referrerPolicy="no-referrer"
            >
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-zinc-400 group-hover:text-brand-cyan group-hover:border-brand-cyan group-hover:bg-brand-cyan/10 transition-all cursor-pointer">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider">Delhi Operations Center</div>
                <div className="text-sm font-bold text-white tracking-wide group-hover:text-brand-cyan transition-colors">+91 91537 58912</div>
              </div>
            </a>
          </div>

        </div>

        {/* Footer legalities & dynamic triggers */}
        <div className="max-w-7xl mx-auto w-full border-t border-white/10 pt-8 mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <span>© {new Date().getFullYear()} Retofy Media Pvt Ltd. All rights reserved.</span>
            <span>•</span>
            <span className="hover:text-zinc-300 cursor-pointer">Terms & Conditions</span>
            <span>•</span>
            <span className="hover:text-zinc-300 cursor-pointer">Security Protocol Privacy</span>
          </div>

          {/* Quick link to switch views */}
          <div className="flex items-center gap-2">
            <span className="text-[11px]">System Status:</span>
            <button
              onClick={() => setActiveView(activeView === "agency" ? "admin" : "agency")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] font-bold uppercase transition-all ${
                activeView === "admin"
                  ? "bg-brand-cyan/25 border-brand-cyan text-brand-cyan shadow"
                  : "bg-white/5 border-white/10 text-zinc-400 hover:text-white hover:bg-white/10"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{activeView === "admin" ? "Exit Secure Admin Console" : "Enter Secure Admin Console"}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Floating Spark AI Bot Companion */}
      <AIChatbot />

      {/* Symmetrical Floating WhatsApp Widget Direct Route */}
      <WhatsAppWidget />

    </div>
  );
}
