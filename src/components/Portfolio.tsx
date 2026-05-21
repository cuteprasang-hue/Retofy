import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MOCK_CASE_STUDIES } from "../mockData";
import { CaseStudy } from "../types";
import { ArrowRight, Eye, RefreshCw, Layout, CheckCircle, Smartphone, SlidersHorizontal } from "lucide-react";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedCase, setSelectedCase] = useState<CaseStudy>(MOCK_CASE_STUDIES[0]);
  const [sliderPosition, setSliderPosition] = useState<number>(50); // 0 to 100 percentage
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const categories = ["All", "SaaS", "E-commerce", "Export"];

  const filteredStudies = activeCategory === "All"
    ? MOCK_CASE_STUDIES
    : MOCK_CASE_STUDIES.filter(study => study.category === activeCategory);

  const handleSliderMove = (event: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const container = event.currentTarget.getBoundingClientRect();
    let clientX = 0;
    if ("touches" in event) {
      clientX = event.touches[0].clientX;
    } else {
      clientX = event.clientX;
    }
    const x = clientX - container.left;
    const percentage = Math.max(0, Math.min(100, (x / container.width) * 100));
    setSliderPosition(percentage);
  };

  const WHATSAPP_BASE_URL = "https://wa.me/919153758912?text=Hi%20Retofy%20Media,%20I'm%20exploring%20your%20case%20studies%20and%20want%2520to%20review%20some%20projects.";

  return (
    <section id="portfolio" className="py-24 relative bg-[#040216] cyber-grid border-b border-white/5">
      <div className="absolute top-1/4 left-10 w-[400px] h-[400px] bg-bg-glow-purple blur-3xl opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div className="text-left">
            <span className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase mb-3 block">SUCCESS SNAPSHOTS</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white font-bold tracking-tight">
              Cinematic Case Studies & Transformations
            </h2>
          </div>

          {/* Filtering buttons */}
          <div className="flex flex-wrap items-center bg-zinc-950 p-1 rounded-full border border-white/15">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  const firstMatch = MOCK_CASE_STUDIES.find(s => cat === "All" || s.category === cat);
                  if (firstMatch) setSelectedCase(firstMatch);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-brand-violet to-brand-cyan text-white shadow-md shadow-brand-violet/10"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Highlight Case Interactive Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-zinc-950/75 border border-white/10 rounded-3xl p-6 sm:p-10 mb-16 relative overflow-hidden shadow-2xl">
          
          {/* Subtle details */}
          <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-zinc-600">SELECTED_ACCUMULATIVE_INTELLIGENCE</div>

          {/* Left Side: Transformative before/after comparison slider */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="text-left">
              <span className="font-mono text-[10px] text-brand-cyan font-bold tracking-widest uppercase block mb-2">
                ACTIVE CASE: {selectedCase.client}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2 leading-tight">
                {selectedCase.title}
              </h3>
              <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                {selectedCase.subtitle}
              </p>

              {/* Dynamic core achievement metrics badges */}
              <div className="grid grid-cols-3 gap-3 mb-6 bg-white/5 border border-white/5 rounded-2xl p-4">
                {selectedCase.metrics.map((metric, mIdx) => (
                  <div key={mIdx} className="text-left">
                    <div className={`text-base sm:text-lg font-display font-bold leading-none ${metric.glow ? "text-brand-cyan text-glow-cyan" : "text-white"}`}>
                      {metric.value}
                    </div>
                    <div className="text-[10px] tracking-tight text-zinc-500 font-mono mt-1">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Case outline */}
              <div className="space-y-4 text-xs sm:text-sm">
                <div>
                  <h4 className="text-zinc-300 font-bold font-mono tracking-wider text-[10px] uppercase mb-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-brand-violet rounded-full"></span>
                    The Tactical Challenge:
                  </h4>
                  <p className="text-zinc-400">{selectedCase.description}</p>
                </div>
                <div>
                  <h4 className="text-zinc-300 font-bold font-mono tracking-wider text-[10px] uppercase mb-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full"></span>
                    Retofy Unified Solution:
                  </h4>
                  <p className="text-zinc-400">{selectedCase.solutions}</p>
                </div>
              </div>
            </div>

            {/* Launch consultation CTA */}
            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              referrerPolicy="no-referrer"
              className="mt-8 py-3.5 w-full bg-gradient-to-r from-brand-violet to-brand-cyan text-white text-xs font-mono font-bold uppercase rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-brand-violet/20 hover:scale-[1.02] transition-transform cursor-pointer"
            >
              <span>Explore Custom Deployment Blueprint</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right Side: Interactive Drag Comparison Image Slider */}
          <div className="lg:col-span-6 flex flex-col justify-center items-center">
            
            <div className="text-center font-mono text-[10px] text-zinc-500 uppercase flex items-center gap-1.5 mb-3.5">
              <span>Drag slider to compare UI transformations</span>
            </div>

            {/* Compare Container Frame */}
            <div 
              onMouseMove={handleSliderMove}
              onTouchMove={handleSliderMove}
              className="relative w-full aspect-video sm:aspect-[4/3] rounded-2xl overflow-hidden cursor-ew-resize border border-white/10 shadow-2xl select-none"
            >
              {/* After Layout (Modern Retofy interface) */}
              <img 
                src={selectedCase.afterUrl} 
                alt="Retofy Modern Interface"
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 bg-brand-cyan text-white font-mono text-[9px] font-bold px-2.5 py-1 rounded shadow-lg">
                NEXT.JS DARK LUXURY (AFTER)
              </div>

              {/* Before Layout (Historical sluggish interface) */}
              <div 
                className="absolute inset-0 w-full h-full overflow-hidden" 
                style={{ width: `${sliderPosition}%` }}
              >
                <img 
                  src={selectedCase.beforeUrl} 
                  alt="Traditional Outdated Layout"
                  className="absolute inset-0 max-w-none w-full h-full object-cover"
                  style={{ width: "100%" }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 bg-red-600 text-white font-mono text-[9px] font-bold px-2.5 py-1 rounded shadow-lg">
                  SLOW TRADITIONAL SCRIPT (BEFORE)
                </div>
              </div>

              {/* Separator Line */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-white z-20 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Visual Circle Toggle Handler */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-brand-cyan border-2 border-white shadow-xl flex items-center justify-center text-white text-xs font-bold">
                  ↔
                </div>
              </div>

            </div>

            {/* Quick selectors for matching studies */}
            <div className="grid grid-cols-3 gap-2 w-full mt-6">
              {filteredStudies.map((study) => (
                <button
                  key={study.id}
                  onClick={() => setSelectedCase(study)}
                  className={`p-3 rounded-xl border text-[11px] font-semibold transition-all ${
                    selectedCase.id === study.id
                      ? "bg-brand-violet/20 border-brand-violet text-white"
                      : "bg-white/5 border-transparent text-zinc-500 hover:text-zinc-300 hover:bg-white/10"
                  }`}
                >
                  {study.client.split(" ")[0]}
                </button>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
