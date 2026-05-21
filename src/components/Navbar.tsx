import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquareCode, PhoneCall, Menu, X, ArrowUpRight, Cpu } from "lucide-react";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  onToggleChat: () => void;
  onToggleDashboard: () => void;
  showDashboard: boolean;
}

export default function Navbar({ onNavigate, activeSection, onToggleChat, onToggleDashboard, showDashboard }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", target: "home" },
    { label: "Services", target: "services" },
    { label: "AI Solutions", target: "solutions" },
    { label: "Case Studies", target: "portfolio" },
    { label: "Our Flow", target: "process" },
    { label: "SEO Intelligence", target: "blog" },
    { label: "About", target: "about" },
    { label: "Contact", target: "contact" }
  ];

  const handleItemClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  const WHATSAPP_BASE_URL = "https://wa.me/919153758912?text=Hi%20Retofy%20Media,%20I%20want%20to%20schedule%20a%20free%20strategic%20consultation.";

  return (
    <>
      <motion.nav
        id="retofy-navbar"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? "bg-brand-matte/80 backdrop-blur-md border-b border-white/10 py-3 shadow-lg shadow-black/30" 
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Official Agency Logo */}
          <div 
            onClick={() => handleItemClick("home")}
            className="flex items-center gap-2 cursor-pointer group select-none"
          >
            <div className="relative w-11 h-11 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-10 h-10 drop-shadow-[0_0_8px_rgba(6,182,212,0.45)] select-none">
                {/* Outer spin rings on hover */}
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "center center" }}
                >
                  <polygon points="50,14 81,32 81,68 50,86 19,68 19,32" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-zinc-500/30 group-hover:text-brand-violet/60 transition-colors duration-300" strokeDasharray="6 4" />
                  <polygon points="50,8 86,29 86,71 50,92 14,71 14,29" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-zinc-700/20 group-hover:text-brand-cyan/40 transition-colors duration-300" />
                </motion.g>

                {/* Constant counter-rotation dots */}
                <motion.circle 
                  cx="50" 
                  cy="50" 
                  r="28" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  className="text-brand-cyan/20 group-hover:text-brand-cyan/40" 
                  strokeDasharray="25 15" 
                  animate={{ rotate: -360 }} 
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: "center center" }}
                />

                {/* Core Modern Futuristic dimensional R */}
                <path
                  d="M38 31 C38 31 63 31 63 43.5 C63 54 47 53 47 53 L47 69 M47 48 L65 69"
                  fill="none"
                  stroke="url(#nav-logo-grad)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="drop-shadow-[0_0_6px_#06b6d4]"
                />
                <path
                  d="M38 69 L38 31"
                  fill="none"
                  stroke="url(#nav-logo-vertical)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                <defs>
                  <linearGradient id="nav-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="60%" stopColor="#06b6d4" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                  <linearGradient id="nav-logo-vertical" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Glowing backdrop shadow portal */}
              <div className="absolute inset-1.5 rounded-full bg-gradient-to-tr from-brand-violet to-brand-cyan opacity-20 blur-md group-hover:opacity-60 transition-all duration-300 -z-10"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-tight tracking-wider bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent group-hover:text-glow-cyan transition-all duration-200">
                RETOFY
              </span>
              <span className="text-[10px] font-mono tracking-widest text-brand-cyan uppercase leading-none font-medium">
                MEDIA
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-1.5 bg-white/5 border border-white/5 p-1 rounded-full px-2">
            {navItems.map((item) => (
              <button
                key={item.target}
                id={`nav-${item.target}`}
                onClick={() => handleItemClick(item.target)}
                className={`text-sm px-4 py-1.5 rounded-full font-medium transition-all duration-300 ${
                  activeSection === item.target && !showDashboard
                    ? "bg-gradient-to-r from-brand-violet/25 to-brand-cyan/25 text-brand-cyan border border-brand-cyan/30 shadow-sm"
                    : "text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action Call Controls & Toggle */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Admin Command Toggle */}
            <button
              id="admin-dashboard-toggle"
              onClick={onToggleDashboard}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all duration-300 ${
                showDashboard 
                  ? "bg-brand-cyan/20 text-brand-cyan border-brand-cyan/40" 
                  : "bg-white/5 text-zinc-400 hover:text-white border-white/10 hover:border-white/20"
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              {showDashboard ? "CLIENT HUB" : "ADMIN DASHPANEL"}
            </button>

            {/* AI Assistant Quick Trigger */}
            <button
              id="ai-bot-quick-trigger"
              onClick={onToggleChat}
              className="p-2 rounded-xl bg-gradient-to-tr from-brand-violet/20 to-zinc-900 border border-brand-violet/40 hover:border-brand-violet text-brand-violet hover:text-glow-purple transition-all duration-300 group"
              title="Activate RetofAI Agent"
            >
              <MessageSquareCode className="w-5 h-5 text-zinc-200 group-hover:text-brand-violet transition-colors" />
            </button>

            {/* Primary Strategic WA CTA */}
            <a
              id="header-cta-whatsapp"
              href={WHATSAPP_BASE_URL}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center gap-2 bg-gradient-to-r from-brand-violet to-brand-cyan hover:from-brand-violet hover:to-brand-fuchsia text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-brand-violet/25 hover:shadow-brand-fuchsia/20 group hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-white animate-bounce" />
              <span>Launch Empire</span>
              <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          {/* Mobile Hamburguer Action toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              id="mobile-ai-trigger"
              onClick={onToggleChat}
              className="p-1.5 rounded-lg bg-zinc-900 border border-white/10 text-brand-cyan"
            >
              <MessageSquareCode className="w-5 h-5" />
            </button>
            <button
              id="mobile-menu-hamburger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </motion.nav>

      {/* Mobile Drawer menu overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[64px] left-0 w-full bg-brand-matte border-b border-white/10 z-40 block lg:hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4 bg-[#05031b]">
              <div className="grid grid-cols-2 gap-2">
                {navItems.map((item) => (
                  <button
                    key={item.target}
                    onClick={() => handleItemClick(item.target)}
                    className={`text-left text-sm p-3 rounded-xl border transition-all ${
                      activeSection === item.target && !showDashboard
                        ? "bg-brand-cyan/10 text-brand-cyan border-brand-cyan/30 font-semibold"
                        : "bg-white/5 text-zinc-400 border-transparent hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="h-px bg-white/10 my-1"></div>

              <div className="flex flex-col gap-2.5">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onToggleDashboard();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-zinc-900 border border-white/15 rounded-xl text-xs font-mono text-zinc-300"
                >
                  <Cpu className="w-4 h-4 text-brand-cyan" />
                  {showDashboard ? "DASHBOARD ACTIVESTATED" : "LAUNCH ADMINISTRATIVE PANEL"}
                </button>

                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-sm font-semibold rounded-xl"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Start WhatsApp Consultation</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
