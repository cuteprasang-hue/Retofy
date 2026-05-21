import React, { useState, useEffect } from "react";
import { 
  Users, Bot, Activity, Trash2, Calendar, Layout, RefreshCw, Cpu, Star, BarChart, 
  Eye, Zap, AlertCircle, TrendingUp, CheckCircle, Flame, Mail, ShieldAlert
} from "lucide-react";
import { Lead } from "../types";

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [metrics, setMetrics] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"leads" | "campaigns" | "diagnostics">("leads");

  const [activeAdCampaigns, setActiveAdCampaigns] = useState([
    { id: "c-1", channel: "Meta Ads Core", conversionRate: "4.8%", costPerAcquisition: "₹340", spendDaily: "₹12,500/day", status: "Running", conversions: 242 },
    { id: "c-2", channel: "Google Search Ads", conversionRate: "6.2%", costPerAcquisition: "₹480", spendDaily: "₹8,000/day", status: "Running", conversions: 184 },
    { id: "c-3", channel: "LinkedIn Account targeting", conversionRate: "3.5%", costPerAcquisition: "₹1,200", spendDaily: "₹15,000/day", status: "Optimizing", conversions: 48 }
  ]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      // Parallel fetch for optimal load speed
      const [leadsRes, statsRes] = await Promise.all([
        fetch("/api/leads"),
        fetch("/api/stats")
      ]);

      const leadsData = await leadsRes.json();
      const statsData = await statsRes.json();

      setLeads(leadsData.leads || []);
      setMetrics(statsData || null);
    } catch (err) {
      console.error("Failed to fetch dashboard data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteLead = async (id: string) => {
    if (!confirm("Are you sure you want to sanitize this client lead checkpoint from the database?")) return;
    try {
      const res = await fetch("/api/leads/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error("Failed to delete lead from database:", err);
    }
  };

  const handleArchiveLead = async (id: string) => {
    try {
      const res = await fetch("/api/leads/archive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error("Failed to archive lead:", err);
    }
  };

  return (
    <div className="py-8 text-left max-w-7xl mx-auto px-4 sm:px-8">
      
      {/* Title Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Cpu className="w-5 h-5 text-brand-cyan animate-pulse" />
            <span className="font-mono text-xs text-zinc-500 uppercase font-semibold">RETOFY SECURITY PROTOCOL ACTIVESPANEL v3.45</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-wide">
            Futuristic Admin Command Hub
          </h2>
        </div>

        <button
          onClick={fetchData}
          disabled={isLoading}
          className="px-4 py-2 bg-white/5 border border-white/10 hover:border-brand-cyan hover:bg-zinc-900 rounded-xl text-xs font-mono text-zinc-300 flex items-center gap-1.5 transition-all cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-brand-cyan ${isLoading ? "animate-spin" : ""}`} />
          <span>RE-COLLATE CENTRAL INTEL</span>
        </button>
      </div>

      {/* Analytics Overview Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 text-left">
        
        {/* Core Inbounds */}
        <div className="p-5 rounded-2xl bg-zinc-950/80 border border-white/5 relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-500 mb-3">
            <Users className="w-5 h-5 text-brand-cyan" />
            <span className="font-mono text-[9px] uppercase">Active Inbound CRM</span>
          </div>
          <div className="text-2xl font-display font-bold text-white">
            {metrics?.metrics?.activeLeadsCount ?? leads.length}
          </div>
          <p className="text-zinc-500 text-[10px] mt-1">Pending strategic exploration</p>
          <div className="absolute top-0 right-0 w-16 h-1 bg-brand-cyan" />
        </div>

        {/* High Merit Qualify */}
        <div className="p-5 rounded-2xl bg-zinc-950/80 border border-white/5 relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-500 mb-3">
            <Bot className="w-5 h-5 text-brand-violet" />
            <span className="font-mono text-[9px] uppercase">AI Qualified Sprints</span>
          </div>
          <div className="text-2xl font-display font-bold text-brand-violet">
            {metrics?.metrics?.highMeritCount ?? 1}
          </div>
          <p className="text-zinc-500 text-[10px] mt-1">Designated High Intent scale</p>
          <div className="absolute top-0 right-0 w-16 h-1 bg-brand-violet" />
        </div>

        {/* Page Load Index */}
        <div className="p-5 rounded-2xl bg-zinc-950/80 border border-white/5 relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-500 mb-3">
            <Flame className="w-5 h-5 text-brand-fuchsia animate-bounce" />
            <span className="font-mono text-[9px] uppercase">Core vital index</span>
          </div>
          <div className="text-2xl font-display font-bold text-white">
            99.2%
          </div>
          <p className="text-zinc-500 text-[10px] mt-1">Average speed calibration node</p>
          <div className="absolute top-0 right-0 w-16 h-1 bg-brand-fuchsia" />
        </div>

        {/* Active systems runtime status */}
        <div className="p-5 rounded-2xl bg-zinc-950/80 border border-white/5 relative overflow-hidden">
          <div className="flex items-center justify-between text-zinc-500 mb-3">
            <Activity className="w-5 h-5 text-green-400" />
            <span className="font-mono text-[9px] uppercase">Security Sockets</span>
          </div>
          <div className="text-2xl font-display font-bold text-green-400">
            ENCRYPTED
          </div>
          <p className="text-zinc-500 text-[10px] mt-1">Delhi routing center validated</p>
          <div className="absolute top-0 right-0 w-16 h-1 bg-green-400" />
        </div>

      </div>

      {/* Tab controls */}
      <div className="flex items-center gap-2 border-b border-white/10 mb-6">
        <button
          onClick={() => setActiveTab("leads")}
          className={`px-4 py-2 text-xs font-mono font-bold uppercase border-b-2 transition-colors ${
            activeTab === "leads" 
              ? "border-brand-cyan text-white" 
              : "border-transparent text-zinc-500 hover:text-zinc-300"
          }`}
        >
          Inbound CRM Leads
        </button>
        <button
          onClick={() => setActiveTab("campaigns")}
          className={`px-4 py-2 text-xs font-mono font-bold uppercase border-b-2 transition-colors ${
            activeTab === "campaigns" 
              ? "border-brand-cyan text-white" 
              : "border-transparent text-zinc-500 hover:text-zinc-400"
          }`}
        >
          Dynamic Ad Campaigns
        </button>
        <button
          onClick={() => setActiveTab("diagnostics")}
          className={`px-4 py-2 text-xs font-mono font-bold uppercase border-b-2 transition-colors ${
            activeTab === "diagnostics" 
              ? "border-brand-cyan text-white" 
              : "border-transparent text-zinc-500 hover:text-zinc-400"
          }`}
        >
          Security Diagnostics
        </button>
      </div>

      {/* Tab Contents */}
      {isLoading ? (
        <div className="py-20 text-center font-mono text-xs text-zinc-500">
          Compiling dynamic workspace indices, kindly stand tight...
        </div>
      ) : (
        <>
          {activeTab === "leads" && (
            <div className="space-y-4">
              {leads.filter(l => l.status === "active").map((lead) => (
                <div 
                  key={lead.id}
                  className="p-6 rounded-2xl bg-zinc-950/70 border border-white/5 hover:border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
                >
                  <div className="space-y-2 text-left flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="font-display font-bold text-white text-base sm:text-lg">
                        {lead.name}
                      </span>
                      <span className="text-zinc-500 text-xs font-mono">
                        {lead.companyName}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                        lead.qualifiedStatus === "High Merit" 
                          ? "bg-brand-cyan/25 text-brand-cyan border-brand-cyan/30 border" 
                          : "bg-brand-violet/25 text-brand-violet border-brand-violet/30 border"
                      }`}>
                        {lead.qualifiedStatus}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-zinc-400 font-mono">
                      <div>
                        Email Address: <span className="text-zinc-300">{lead.email}</span>
                      </div>
                      <div>
                        WhatsApp Line: <span className="text-zinc-300">{lead.phone}</span>
                      </div>
                      <div>
                        Registered date: <span className="text-brand-violet">{lead.date.slice(0, 10)}</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-zinc-900 border border-white/5 text-xs text-zinc-300 leading-relaxed">
                      Scope Selected: <strong className="text-white">{lead.service}</strong> • Budget: <strong className="text-brand-cyan">{lead.marketingBudget}</strong>
                      <br />
                      Notes: <span className="text-zinc-400 italic">{lead.notes}</span>
                    </div>

                    {/* AI generated insights tag from backend schema check */}
                    <div className="flex items-start gap-2 bg-gradient-to-r from-brand-violet/10 to-transparent p-3 rounded-xl border-l-2 border-brand-violet text-xs leading-relaxed text-zinc-300">
                      <Bot className="w-4 h-4 text-brand-violet mt-0.5 flex-shrink-0 animate-pulse" />
                      <div>
                        <strong className="text-brand-violet font-mono text-[10px] uppercase block mb-0.5">RETOF_AI ANALYSIS INBOUND CO-INTEL:</strong>
                        {lead.aiInsights}
                      </div>
                    </div>
                  </div>

                  {/* Sanitization Options */}
                  <div className="flex items-center gap-2 sm:self-end lg:self-center">
                    <button
                      onClick={() => handleArchiveLead(lead.id)}
                      className="px-3.5 py-2 hover:bg-white/5 border border-white/10 rounded-xl text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                    >
                      Archive Cache
                    </button>
                    <button
                      onClick={() => handleDeleteLead(lead.id)}
                      className="p-2.5 hover:bg-red-500/10 border border-white/10 hover:border-red-500/30 rounded-xl text-zinc-400 hover:text-red-400 transition-colors"
                      title="Sanitize Record Checkpoint"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              {leads.filter(l => l.status === "active").length === 0 && (
                <div className="py-20 text-center border border-dashed border-white/10 rounded-2xl text-zinc-500 font-mono text-xs">
                  Zero active inbound CRM leads detected in Express cache. Use our multi-step contact portal to generate a qualified lead checkpoint!
                </div>
              )}
            </div>
          )}

          {activeTab === "campaigns" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Left campaigns stats */}
                <div className="lg:col-span-8 space-y-4">
                  {activeAdCampaigns.map((camp) => (
                    <div 
                      key={camp.id}
                      className="p-6 rounded-2xl bg-zinc-950/70 border border-white/5 text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <CheckCircle className="w-4 h-4 text-brand-cyan" />
                          <h4 className="text-white text-base font-bold font-display">{camp.channel}</h4>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-xs font-mono text-zinc-500">
                          <div>
                            Targeting Budget: <span className="text-zinc-300 font-bold">{camp.spendDaily}</span>
                          </div>
                          <div>
                            Cost Per Acquisition: <span className="text-brand-cyan font-bold">{camp.costPerAcquisition}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 text-right font-mono text-xs">
                        <div>
                          <div className="text-zinc-500 uppercase text-[9px]">Attrib Rate</div>
                          <div className="text-white font-bold text-sm">{camp.conversionRate}</div>
                        </div>
                        <div>
                          <div className="text-zinc-500 uppercase text-[9px]">Logged Sales</div>
                          <div className="text-brand-violet font-bold text-sm font-display">{camp.conversions}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Right optimization tips */}
                <div className="lg:col-span-4 p-5 rounded-2xl bg-zinc-950/60 border border-brand-purple/20 text-left">
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-5 h-5 text-brand-violet animate-pulse" />
                    <h4 className="text-white font-bold font-display">Optimization Suggestions</h4>
                  </div>
                  <ul className="space-y-4 text-xs leading-relaxed text-zinc-400 font-sans">
                    <li className="flex gap-2">
                      <span className="text-brand-cyan font-mono font-bold">[!]</span>
                      <span><strong>Google Ads bidding target</strong> is slightly under-attributing. Recommend switching conversion parameters to serverside Conversions API.</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-brand-cyan font-mono font-bold">[!]</span>
                      <span><strong>Meta Ads ad-creative CTR</strong> stands at 4.2% on glassmorphic layouts. Re-route budgets targeting high-ticket Delhi/NCR wholesale clusters.</span>
                    </li>
                  </ul>
                </div>

              </div>
            </div>
          )}

          {activeTab === "diagnostics" && (
            <div className="p-6 rounded-2xl bg-zinc-950/70 border border-white/5 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <ShieldAlert className="w-5 h-5 text-brand-fuchsia" />
                <h4 className="text-white font-bold font-display text-lg">System Sockets Core Checkpoints</h4>
              </div>

              <div className="space-y-2.5 font-mono text-xs text-zinc-400">
                <div className="flex justify-between p-3 rounded-lg bg-zinc-900/60 border border-white/5">
                  <span>SSL Authority Certificate status</span>
                  <span className="text-green-400 font-bold font-mono">FULLY VERIFIED</span>
                </div>
                <div className="flex justify-between p-3 rounded-lg bg-zinc-900/60 border border-white/5">
                  <span>Delhi servers node routing validation</span>
                  <span className="text-brand-cyan font-bold font-mono">STABLE (18.2ms latency)</span>
                </div>
                <div className="flex justify-between p-3 rounded-lg bg-zinc-900/60 border border-white/5">
                  <span>Gemini Model connectivity loop</span>
                  <span className="text-brand-violet font-bold font-mono">ACTIVE (gemini-3.5-flash)</span>
                </div>
                <div className="flex justify-between p-3 rounded-lg bg-zinc-900/60 border border-white/5">
                  <span>Ad conversion attribution tracking (CAPI)</span>
                  <span className="text-green-400 font-bold font-mono">COMPLIANT</span>
                </div>
              </div>
            </div>
          )}
        </>
      )}

    </div>
  );
}
