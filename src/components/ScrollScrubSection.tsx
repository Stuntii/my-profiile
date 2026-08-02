import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Terminal, Palette, Sparkles, Cpu } from 'lucide-react';

export const ScrollScrubSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll scrub tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Transform stages scrubbed by scroll progress
  const opacityStage1 = useTransform(scrollYProgress, [0.1, 0.3, 0.45], [0, 1, 0]);
  const opacityStage2 = useTransform(scrollYProgress, [0.4, 0.55, 0.7], [0, 1, 0]);
  const opacityStage3 = useTransform(scrollYProgress, [0.65, 0.8, 0.95], [0, 1, 1]);

  const scaleStage = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.96, 1.01, 0.98]);

  return (
    <section id="scroll-scrub" ref={containerRef} className="relative h-[220vh] bg-[#09090b] text-zinc-100 overflow-hidden py-20 border-b border-zinc-800">
      
      {/* Pinned Scrub Stage */}
      <div className="sticky top-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-zinc-900 text-zinc-400 border border-zinc-800 text-[10px] font-mono font-bold uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-zinc-300" />
            MULTI-LAYER DEVELOPMENT &amp; DESIGN ENGINE
          </div>
          <h2 className="text-2xl sm:text-4xl font-light tracking-tight text-white font-heading">
            Code Logic &amp; <span className="text-zinc-500 italic font-serif">Visual System</span> scrub
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans">
            Scroll down to scrub smoothly through the engineering &amp; design transformation pipeline.
          </p>
        </div>

        {/* Dynamic Scrub Stage Container */}
        <motion.div
          style={{ scale: scaleStage }}
          className="relative w-full max-w-4xl h-[400px] rounded-sm bg-zinc-900 border border-zinc-800 p-6 sm:p-8 shadow-2xl overflow-hidden"
        >
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 bg-grid-pattern opacity-30" />

          {/* STAGE 1: C# ASP.NET Core & Database Architecture */}
          <motion.div
            style={{ opacity: opacityStage1 }}
            className="absolute inset-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4 font-mono">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-zinc-300" />
                <span className="text-xs font-bold uppercase tracking-wider text-white">Stage 01 — C# ASP.NET Core &amp; Relational SQL Engine</span>
              </div>
              <span className="px-2 py-0.5 rounded-sm text-[9px] font-mono bg-white text-black font-bold uppercase tracking-widest">
                Backend Architecture
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-auto font-mono text-xs">
              <div className="p-4 rounded-sm bg-black border border-zinc-800 text-zinc-300">
                <div className="text-zinc-500 mb-2">// C# ASP.NET Core API Controller</div>
                <div>[ApiController]</div>
                <div>public class SystemEngineController : ControllerBase &#123;</div>
                <div className="pl-4 text-emerald-400">  public async Task&lt;IActionResult&gt; Query() =&gt; Ok();</div>
                <div>&#125;</div>
              </div>

              <div className="p-4 rounded-sm bg-black border border-zinc-800 text-zinc-300">
                <div className="text-zinc-500 mb-2">// SQL Relational Database Schema</div>
                <div>CREATE TABLE dbo.Analytics (</div>
                <div className="pl-4 text-zinc-100">  LogId INT PRIMARY KEY,</div>
                <div className="pl-4 text-zinc-100">  Latency MS DECIMAL(18,2)</div>
                <div>);</div>
              </div>
            </div>

            <div className="text-[10px] text-zinc-500 font-mono text-right uppercase tracking-widest">
              Scrub status: 1/3 — C# &amp; Database Layer
            </div>
          </motion.div>

          {/* STAGE 2: Cisco Infrastructure & Network Topology */}
          <motion.div
            style={{ opacity: opacityStage2 }}
            className="absolute inset-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4 font-mono">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-zinc-300" />
                <span className="text-xs font-bold uppercase tracking-wider text-white">Stage 02 — Cisco Certified Network &amp; Security Topology</span>
              </div>
              <span className="px-2 py-0.5 rounded-sm text-[9px] font-mono bg-white text-black font-bold uppercase tracking-widest">
                Cisco Certified
              </span>
            </div>

            <div className="flex items-center justify-around my-auto font-mono">
              <div className="p-4 rounded-sm bg-black border border-zinc-800 text-center space-y-1">
                <div className="font-bold text-white text-xs">Core Router</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest">OSPF Routing</div>
              </div>

              <div className="h-0.5 w-16 bg-zinc-700" />

              <div className="p-4 rounded-sm bg-black border border-zinc-800 text-center space-y-1">
                <div className="font-bold text-white text-xs">Distribution Switch Stack</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest">VLAN Isolation</div>
              </div>

              <div className="h-0.5 w-16 bg-zinc-700" />

              <div className="p-4 rounded-sm bg-black border border-zinc-800 text-center space-y-1">
                <div className="font-bold text-white text-xs">SQL Microservice Node</div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-widest">Secure ACLs</div>
              </div>
            </div>

            <div className="text-[10px] text-zinc-500 font-mono text-right uppercase tracking-widest">
              Scrub status: 2/3 — Infrastructure Layer
            </div>
          </motion.div>

          {/* STAGE 3: Brand Design & Digital Art System */}
          <motion.div
            style={{ opacity: opacityStage3 }}
            className="absolute inset-6 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4 font-mono">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-zinc-300" />
                <span className="text-xs font-bold uppercase tracking-wider text-white">Stage 03 — Corporate Brand Identity &amp; Digital Art Systems</span>
              </div>
              <span className="px-2 py-0.5 rounded-sm text-[9px] font-mono bg-white text-black font-bold uppercase tracking-widest">
                Visual Identity
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-auto text-center font-mono">
              <div className="p-4 rounded-sm bg-zinc-950 border border-zinc-800 text-white font-bold text-xs">
                #09090B <br /><span className="text-[9px] font-normal text-zinc-500 uppercase tracking-widest">Obsidian Canvas</span>
              </div>
              <div className="p-4 rounded-sm bg-zinc-800 border border-zinc-700 text-white font-bold text-xs">
                #27272A <br /><span className="text-[9px] font-normal text-zinc-400 uppercase tracking-widest">Border Neutral</span>
              </div>
              <div className="p-4 rounded-sm bg-white border border-zinc-200 text-black font-bold text-xs">
                #FFFFFF <br /><span className="text-[9px] font-normal text-zinc-600 uppercase tracking-widest">High Contrast</span>
              </div>
              <div className="p-4 rounded-sm bg-amber-400 text-black font-bold text-xs">
                #FACC15 <br /><span className="text-[9px] font-normal text-black/70 uppercase tracking-widest">Award Gold</span>
              </div>
            </div>

            <div className="text-[10px] text-zinc-500 font-mono text-right uppercase tracking-widest">
              Scrub status: 3/3 — Seamless Engineering + Brand Synthesis
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
};

