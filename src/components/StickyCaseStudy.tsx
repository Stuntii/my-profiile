import React from 'react';
import { motion } from 'motion/react';
import { Award, Terminal, Sparkles, CheckCircle2, ArrowUpRight, Zap } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { LazyImage } from './LazyImage';
import { ProjectItem } from '../types';

interface StickyCaseStudyProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const StickyCaseStudy: React.FC<StickyCaseStudyProps> = ({ onSelectProject }) => {
  const kznProject = PROJECTS.find((p) => p.id === 'kzn-tech-horizon-2026') || PROJECTS[0];

  return (
    <section id="kzn-spotlight" className="py-24 bg-[#09090b] text-zinc-100 border-y border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-zinc-900 text-zinc-300 border border-zinc-700/80 text-[10px] font-mono font-bold uppercase tracking-[0.2em]">
            <Award className="w-3.5 h-3.5 text-zinc-100" />
            NATIONAL INNOVATION FORUM / SIGNATURE AWARD
          </div>
          <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight font-heading">
            KZN Tech Horizon 2026 <br />
            <span className="text-zinc-500 italic font-serif">2nd Place Winner Case Study</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto font-sans">
            A sticky scroll deep-dive into how backend C# microservices, database architecture, and custom visual brand design combined to win top honours.
          </p>
        </div>

        {/* Sticky Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Pinned / Sticky Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="p-8 rounded-sm bg-zinc-900 text-white border border-zinc-800 shadow-2xl relative overflow-hidden flex flex-col justify-between">
              
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-white text-black text-[10px] font-mono font-bold uppercase tracking-widest mb-4">
                  🏆 2nd Winner Award
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3 font-heading text-white">
                  {kznProject.title}
                </h3>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                  {kznProject.description}
                </p>

                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-3 p-4 rounded-sm bg-[#09090b] border border-zinc-800 mb-6 text-center font-mono">
                  {kznProject.metrics?.map((m) => (
                    <div key={m.label} className="flex flex-col">
                      <span className="text-lg font-bold text-white">{m.value}</span>
                      <span className="text-[9px] text-zinc-500 uppercase tracking-widest">{m.label}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {kznProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-sm text-[10px] font-mono bg-zinc-950 text-zinc-300 border border-zinc-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onSelectProject(kznProject)}
                className="w-full py-3.5 rounded-sm bg-white hover:bg-zinc-200 text-zinc-950 font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 group"
              >
                <span>View Full Case Study Modal</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Scrolling Content Cards */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Card 1: Project Image Artifact */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="p-6 rounded-sm bg-zinc-900 border border-zinc-800 shadow-lg"
            >
              <div className="flex items-center justify-between mb-4 font-mono">
                <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-zinc-400" /> Visual &amp; UI Architecture
                </span>
                <span className="text-[10px] text-zinc-500">[ project-kzn.jpg ]</span>
              </div>

              <div className="rounded-sm overflow-hidden shadow-md mb-4 aspect-video bg-zinc-950 border border-zinc-800">
                <LazyImage
                  src={kznProject.localImagePath}
                  fallbackSrc={kznProject.fallbackImageUrl}
                  alt="KZN Tech Horizon Winner App Screenshot"
                  aspectRatio="aspect-video"
                  className="hover:scale-105 transition-transform duration-500 grayscale hover:grayscale-0"
                />
              </div>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
                The UI combines ultra-responsive data visualizations with a cohesive dark/light brand identity system designed from scratch.
              </p>
            </motion.div>

            {/* Card 2: Backend C# ASP.NET Core Engine */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="p-6 rounded-sm bg-zinc-900 text-white border border-zinc-800 shadow-xl"
            >
              <div className="flex items-center justify-between mb-4 font-mono">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <h4 className="font-bold text-sm uppercase tracking-wider text-white">C# ASP.NET Core Microservices</h4>
                </div>
                <span className="px-2 py-0.5 rounded-sm text-[9px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Sub-50ms Response
                </span>
              </div>

              <div className="p-4 rounded-sm bg-black font-mono text-xs overflow-x-auto text-emerald-400 border border-zinc-800 mb-4">
                <pre>{kznProject.codeSnippet?.code}</pre>
              </div>

              <ul className="space-y-2 text-xs font-sans text-zinc-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>High-performance asynchronous data controllers in C# .NET.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>PostgreSQL / SQL Server database connection pooling with zero memory leaks.</span>
                </li>
              </ul>
            </motion.div>

            {/* Card 3: Award Highlights & Competition Feedback */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="p-6 rounded-sm bg-zinc-900/60 border border-zinc-800 shadow-md"
            >
              <div className="flex items-center gap-2 mb-4 font-mono">
                <Award className="w-4 h-4 text-white" />
                <h4 className="font-bold text-xs uppercase tracking-widest text-white">Why It Won 2nd Place</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {kznProject.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-sm bg-[#09090b] border border-zinc-800 text-zinc-300 flex items-start gap-2"
                  >
                    <Zap className="w-3.5 h-3.5 text-white flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};

