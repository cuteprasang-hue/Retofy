import React from "react";
import { motion } from "motion/react";
import { Users2, Award, Zap, HeartHandshake } from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

export default function Stats() {
  const statMetrics = [
    {
      id: "stat-1",
      icon: <Users2 className="w-5 h-5 text-brand-cyan" />,
      numericValue: 500,
      suffix: "+",
      label: "Campaigns Managed",
      description: "Scale-optimized promotional structures across Europe, Americas, and India.",
      glowColor: "cyan"
    },
    {
      id: "stat-2",
      icon: <Award className="w-5 h-5 text-brand-violet" />,
      numericValue: 120,
      suffix: "+",
      label: "Websites Delivered",
      description: "Custom high-converting Next.js systems and WordPress authority portfolios.",
      glowColor: "purple"
    },
    {
      id: "stat-3",
      icon: <Zap className="w-5 h-5 text-brand-fuchsia" />,
      numericValue: 300,
      suffix: "%",
      label: "Average ROI Growth",
      description: "Multiplying buyer inquiries using modern high-intent Generative Engine SEO.",
      glowColor: "fuchsia"
    },
    {
      id: "stat-4",
      icon: <HeartHandshake className="w-5 h-5 text-green-400" />,
      numericValue: 98,
      suffix: "%",
      label: "Satisfaction Rate",
      description: "Client retention built strictly on absolute transparency and conversion performance.",
      glowColor: "zinc"
    }
  ];

  return (
    <section id="stats" className="py-20 relative bg-brand-matte overflow-hidden border-t border-b border-white/5">
      <div className="absolute inset-0 bg-glow-purple opacity-20 filter blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Subtle grid of counters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statMetrics.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-6 rounded-2xl glass-card border border-white/5 hover:border-brand-cyan/20 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
            >
              {/* Radial gradient background hover highlight */}
              <div className="absolute -bottom-10 -right-10 w-28 h-28 bg-gradient-to-tr from-brand-cyan/10 to-transparent group-hover:from-brand-cyan/20 rounded-full blur-xl transition-all duration-300"></div>

              <div className="flex items-center justify-between pointer-events-none mb-6">
                <div className="p-3 rounded-lg bg-white/5 group-hover:bg-brand-cyan/10 transition-colors">
                  {stat.icon}
                </div>
                <div className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase group-hover:text-brand-cyan transition-colors">
                  METRIC_SEC_{i + 1}
                </div>
              </div>

              <div>
                <motion.div 
                  className={`text-4xl sm:text-5xl font-display font-bold text-white mb-2 tracking-tight ${
                    stat.glowColor === "cyan" ? "group-hover:text-glow-cyan" : "group-hover:text-glow-purple"
                  }`}
                >
                  <AnimatedNumber value={stat.numericValue} suffix={stat.suffix} duration={1000} />
                </motion.div>
                <h3 className="text-zinc-200 text-sm font-semibold tracking-wide font-sans mb-1.5 uppercase">
                  {stat.label}
                </h3>
                <p className="text-zinc-400 text-xs leading-relaxed font-sans">
                  {stat.description}
                </p>
              </div>

              {/* Glowing vertical lines in corners */}
              <div className="absolute bottom-0 left-0 w-8 h-1 bg-gradient-to-r from-brand-cyan to-transparent transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"></div>
            </motion.div>
          ))}
        </div>

        {/* Real-time styled system summary block */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-[#03001e]/40 to-[#12002f]/40 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left max-w-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-ping"></span>
              <span className="font-mono text-[10px] text-brand-cyan font-bold tracking-widest uppercase">RETOFY ENGINE GLOBAL TELEMETRY</span>
            </div>
            <h4 className="text-white text-lg font-display font-bold mb-1">
              Serving scale from our headquarters in Delhi, India
            </h4>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Our active node integrates real-time web optimization, localized content generation pipelines, and direct client lead capture loops.
            </p>
          </div>

          <div className="flex items-center gap-6 font-mono text-xs">
            <div className="text-right border-r border-white/10 pr-6">
              <div className="text-zinc-500">SYSTEM INDEX</div>
              <div className="text-brand-cyan font-bold text-sm">OPTIMAL</div>
            </div>
            <div className="text-right">
              <div className="text-zinc-500">ROUTED RESPONSE</div>
              <div className="text-brand-violet font-bold text-sm">18.5ms</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
