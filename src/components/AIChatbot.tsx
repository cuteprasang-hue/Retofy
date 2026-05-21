import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Send, X, Bot, Loader2, Sparkles, AlertCircle, RefreshCw } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  source?: string;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      id: "initial", 
      role: "bot", 
      text: "Hello! I'm RetofAI, your strategic digital growth companion. I'd love to help you build an elite online presence with Retofy Media! Ask me about SEO Sprints, Headless Next.js, WordPress options, address details in Delhi, or how to claim bespoke quotes.",
      source: "Retofy Knowledge Engine" 
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(scrollToBottom, 100);
    }
  }, [isOpen, messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: inputMessage
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg.text,
          history: messages.map(m => ({
            role: m.role,
            text: m.text
          }))
        })
      });

      const data = await response.json();
      if (response.ok) {
        setMessages((prev) => [...prev, {
          id: `b-${Date.now()}`,
          role: "bot",
          text: data.response,
          source: data.source || "gemini-3.5-flash"
        }]);
      } else {
        throw new Error("Server chatbot routed error");
      }
    } catch (err) {
      console.error("Chatbot processing failed:", err);
      // Fallback
      setMessages((prev) => [...prev, {
        id: `b-${Date.now()}`,
        role: "bot",
        text: "My apologies. Our primary AI model is calibrating right now. Let's start an immediate consultation over direct [WhatsApp](https://wa.me/919153758912?text=Registering%20my%20inquiry%2520via%20Retofy%20AI%20Chatbot.) to arrange your bespoke project scoping!",
        source: "Retofy Emergency Relay"
      }]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      {/* Floating Spark Launcher Bubble Button */}
      <motion.button
        id="floating-ai-chatbot-launcher"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-tr from-brand-violet to-brand-cyan hover:from-brand-cyan hover:to-brand-fuchsia text-white rounded-full shadow-2xl hover:scale-115 transition-transform group cursor-pointer border border-white/20"
        whileHover={{ rotate: [0, -5, 5, 0] }}
        title="Launch RetofAI Assistant"
      >
        {isOpen ? <X className="w-6 h-6 text-white" /> : <MessageSquare className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-brand-fuchsia animate-ping" />
        )}
      </motion.button>

      {/* Floating Interface Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai-chatbot-panel"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
            className="fixed bottom-24 right-6 z-50 w-[92vw] sm:w-[380px] h-[500px] bg-[#07051f]/95 border border-brand-violet/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between"
          >
            {/* Context Header */}
            <div className="p-4 border-b border-white/10 bg-[#030113] flex items-center justify-between text-left">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-brand-violet/20 border border-brand-violet/40 flex items-center justify-center text-brand-cyan">
                  <Bot className="w-4 h-4 animate-pulse text-brand-cyan" />
                </div>
                <div>
                  <h4 className="text-white text-sm font-bold font-display flex items-center gap-1">
                    <span>RetofAI Copilot</span>
                    <Sparkles className="w-3 h-3 text-brand-cyan animate-pulse" />
                  </h4>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase">Interactive Agency Agent</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-zinc-500 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable messages log */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-size-[15px_15px] bg-grid-white/[0.01]">
              {messages.map((m) => (
                <div 
                  key={m.id}
                  className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"} text-left`}
                >
                  <div className={`p-3.5 rounded-2xl max-w-[85%] text-xs leading-relaxed font-sans ${
                    m.role === "user"
                      ? "bg-gradient-to-r from-brand-violet/85 to-brand-cyan/85 text-white rounded-tr-none"
                      : "bg-white/5 border border-white/5 text-zinc-300 rounded-tl-none prose prose-invert"
                  }`}>
                    {/* Render simple markdown bolding and URLs */}
                    {m.text.split("\n\n").map((para, pIdx) => (
                      <p key={pIdx} className="mb-2 last:mb-0">
                        {para.split(" ").map((word, wIdx) => {
                          // Handle markdown link pattern [Text](URL)
                          const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/;
                          const match = word.match(linkRegex);
                          if (match) {
                            return (
                              <a 
                                key={wIdx} 
                                href={match[2]} 
                                target="_blank" 
                                res-referrer="no-referrer"
                                className="text-brand-cyan underline hover:text-brand-fuchsia"
                              >
                                {match[1]}
                              </a>
                            );
                          }
                          // Handle bold bold text **text**
                          if (word.startsWith("**") && word.endsWith("**")) {
                            return <strong key={wIdx} className="text-white font-bold">{word.replace(/\*\*/g, "")} </strong>;
                          }
                          return word + " ";
                        })}
                      </p>
                    ))}
                  </div>

                  {m.source && (
                    <span className="text-[9px] font-mono text-zinc-600 mt-1 uppercase tracking-tight">
                      Source: {m.source}
                    </span>
                  )}
                </div>
              ))}

              {isSending && (
                <div className="flex flex-col items-start text-left">
                  <div className="p-3 bg-white/5 border border-white/5 rounded-2xl rounded-tl-none flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 text-brand-cyan animate-spin" />
                    <span className="text-[11px] font-mono text-zinc-500 uppercase">Calibrating co-strategy response...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input action dock */}
            <form 
              onSubmit={handleSendMessage}
              className="p-3 border-t border-white/10 bg-[#030113] flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask RetofAI regarding our agency models..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                className="bg-zinc-950 border border-white/5 px-3.5 py-3 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-brand-violet flex-1 font-sans"
              />
              <button
                type="submit"
                disabled={isSending || !inputMessage.trim()}
                className="p-3 rounded-xl bg-gradient-to-tr from-brand-violet to-brand-cyan hover:from-brand-cyan hover:to-brand-fuchsia text-white disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
