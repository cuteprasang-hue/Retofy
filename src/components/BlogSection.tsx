import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MOCK_BLOG_POSTS } from "../mockData";
import { BlogPost } from "../types";
import { Search, Eye, BookOpen, Clock, X, Mail, CheckCircle2, Share2, Sparkles, Send } from "lucide-react";

export default function BlogSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [subEmail, setSubEmail] = useState("");
  const [subSuccess, setSubSuccess] = useState(false);

  const categories = ["All", "AI Marketing", "Web Dev", "SEO", "Conversion"];

  const filteredPosts = MOCK_BLOG_POSTS.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Handle Reading Progress Calculator inside modal or viewport
  const handleScrollProgress = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const progress = (target.scrollTop / (target.scrollHeight - target.clientHeight)) * 100;
    setScrollProgress(progress);
  };

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (subEmail) {
      setSubSuccess(true);
      setTimeout(() => {
        setSubEmail("");
        setSubSuccess(false);
      }, 4000);
    }
  };

  const triggerMockShare = (post: BlogPost) => {
    const shareText = `Read "${post.title}" on Retofy Media!`;
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Post URL copied to clipboard for direct team sharing!");
    }
  };

  return (
    <section id="blog" className="py-24 relative bg-brand-matte overflow-hidden border-b border-white/5">
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-bg-glow-purple filter blur-3xl opacity-15 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 border-b border-white/5 pb-12">
          <div className="text-left max-w-xl">
            <span className="font-mono text-[10px] text-zinc-500 tracking-widest uppercase mb-3 block">RETOFY INSIGHTS HUB</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white font-bold tracking-tight">
              Generative SEO & Development Intelligence
            </h2>
          </div>

          {/* Search bar inside blogs */}
          <div className="flex items-center gap-3 w-full md:w-80 bg-zinc-950 px-4 py-3 rounded-2xl border border-white/10 focus-within:border-brand-cyan transition-colors">
            <Search className="w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search index keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none w-full font-sans"
            />
          </div>
        </div>

        {/* Category triggers horizontal deck */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-4 text-left">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 border rounded-full text-xs font-semibold tracking-wider uppercase transition-colors ${
                selectedCategory === cat
                  ? "bg-brand-cyan/20 border-brand-cyan text-brand-cyan"
                  : "bg-white/5 border-white/10 text-zinc-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog items grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article 
              key={post.id}
              onClick={() => {
                setSelectedPost(post);
                setScrollProgress(0);
              }}
              className="p-6 rounded-3xl glass-card border border-white/5 hover:border-brand-violet/35 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between text-left group cursor-pointer shadow-xl relative"
            >
              {/* Highlight Tag */}
              <div className="absolute top-6 right-6 font-mono text-[10px] bg-brand-violet/10 border border-brand-violet/20 text-brand-violet px-2 py-0.5 rounded uppercase font-medium">
                {post.category}
              </div>

              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-zinc-500 mb-4">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readTime}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-glow-purple group-hover:text-brand-violet transition-colors">
                  {post.title}
                </h3>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between mt-6 border-t border-white/5 pt-4">
                <span className="text-xs font-bold text-brand-cyan font-mono group-hover:underline flex items-center gap-1">
                  <span>READ INTEL REPORT</span>
                  <BookOpen className="w-3 h-3" />
                </span>
                <span className="font-mono text-[10px] text-zinc-600 flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  {post.views} views
                </span>
              </div>
            </article>
          ))}

          {filteredPosts.length === 0 && (
            <div className="col-span-full py-20 text-center glass-card rounded-3xl border border-dashed border-white/10">
              <span className="text-zinc-500 font-mono text-sm">No articles matched your active filter schema.</span>
            </div>
          )}
        </div>

        {/* Complete custom newsletters subscription panel */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-tr from-brand-matte to-[#110028] border border-brand-violet/20 relative overflow-hidden text-left">
          <div className="absolute top-0 right-0 w-80 h-80 bg-bg-glow-purple filter blur-3xl opacity-30 pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-brand-cyan" />
                <span className="font-mono text-[10px] text-brand-cyan font-semibold tracking-wider">SEO ACCELERATION SPRINT</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-white font-bold mb-4">
                Get Generative indexing alerts weekly
              </h3>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                Join 1,200+ elite organic brands receiving customized search schema tricks, server architecture frameworks, and Conversion Rate Optimization updates direct from our Delhi workspace.
              </p>
            </div>

            <div className="lg:col-span-6">
              <form onSubmit={handleSubscribeSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your professional email address"
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  className="px-5 py-4 bg-zinc-950 border border-white/10 focus:border-brand-cyan text-sm rounded-xl text-white focus:outline-none flex-1 font-sans"
                />
                <button
                  type="submit"
                  className="px-6 py-4 bg-gradient-to-r from-brand-violet to-brand-cyan hover:from-brand-cyan hover:to-brand-fuchsia text-white rounded-xl text-sm font-semibold tracking-wide flex items-center justify-center gap-2 shadow-lg shadow-brand-violet/20 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Subscribe to Intel</span>
                </button>
              </form>

              {subSuccess && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 flex items-center gap-2 text-xs text-brand-cyan font-mono"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-cyan animate-bounce" />
                  <span>Subscription authorized! Welcome to the Retofy technical intelligence loop.</span>
                </motion.div>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Dynamic Slide-in Deep Reading Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-matte/90 backdrop-blur-md z-50 flex items-center justify-end"
          >
            {/* Slide-out Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 120 }}
              className="w-full max-w-3xl h-full bg-[#05031b] border-l border-white/10 flex flex-col justify-between shadow-2xl relative"
            >
              {/* Reading Tracker Slider */}
              <div className="h-1 bg-zinc-900 w-full relative">
                <div 
                  className="h-full bg-gradient-to-r from-brand-violet to-brand-cyan transition-all"
                  style={{ width: `${scrollProgress}%` }}
                />
              </div>

              {/* Modal controls */}
              <div className="flex items-center justify-between p-4 border-b border-white/5">
                <span className="font-mono text-[9px] text-zinc-500">ARTICLE_DIAGNOSTIC_MODE_v2.0</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => triggerMockShare(selectedPost)}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white"
                    title="Copy Article Share Link"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-zinc-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Main Content Pane */}
              <div 
                onScroll={handleScrollProgress}
                className="flex-1 overflow-y-auto px-6 py-10 sm:px-12 text-left"
              >
                <div className="flex items-center gap-3 font-mono text-xs text-zinc-500 mb-6 uppercase">
                  <span className="text-brand-cyan">{selectedPost.category}</span>
                  <span>•</span>
                  <span>{selectedPost.readTime}</span>
                  <span>•</span>
                  <span>Published {selectedPost.date}</span>
                </div>

                <h1 className="font-display text-2xl sm:text-4xl font-bold text-white mb-6 leading-tight">
                  {selectedPost.title}
                </h1>

                <p className="text-zinc-300 text-sm sm:text-base italic bg-white/5 border-l-2 border-brand-cyan/50 p-4 rounded-r-xl mb-8 leading-relaxed">
                  {selectedPost.excerpt}
                </p>

                {/* Simulated Article Body Markdown */}
                <div className="prose prose-invert prose-zinc max-w-none text-zinc-300 text-sm sm:text-base space-y-6 leading-relaxed">
                  {selectedPost.content.split("\n\n").map((para, pIdx) => {
                    if (para.startsWith("###")) {
                      return (
                        <h3 key={pIdx} className="text-lg sm:text-xl font-display font-medium text-white pt-4">
                          {para.replace("###", "").trim()}
                        </h3>
                      );
                    }
                    if (para.startsWith("-")) {
                      return (
                        <ul key={pIdx} className="list-disc pl-5 space-y-2 text-zinc-400">
                          {para.split("\n").map((li, lIdx) => (
                            <li key={lIdx}>{li.replace("-", "").trim()}</li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={pIdx} className="text-zinc-300">
                        {para}
                      </p>
                    );
                  })}
                </div>
              </div>

              {/* Bottom footer bar */}
              <div className="p-4 border-t border-white/5 bg-[#030012] flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-500"> Delhi Index HQ Node</span>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-4 py-2 bg-gradient-to-r from-brand-violet to-brand-cyan text-white rounded-lg uppercase text-[10px] font-bold"
                >
                  Finish Article
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
