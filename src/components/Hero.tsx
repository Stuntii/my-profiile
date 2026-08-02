import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Award, Code2, Palette, ShieldCheck, ArrowRight, Download, Terminal, Layers } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LazyImage } from './LazyImage';

interface HeroProps {
  onOpenResumeModal: () => void;
  onOpenImageGuide: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal, onOpenImageGuide }) => {
  const { scrollY } = useScroll();
  
  // Parallax transforms
  const yBg = useTransform(scrollY, [0, 600], [0, 150]);
  const yForeground = useTransform(scrollY, [0, 600], [0, -60]);
  const opacityHero = useTransform(scrollY, [0, 500], [1, 0.4]);

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#09090b] text-zinc-100 transition-colors">
      {/* Parallax Background Ambient Grid */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_top_right,_#1c1c1f_0%,_transparent_70%)] opacity-80" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      </motion.div>

      <motion.div
        style={{ opacity: opacityHero }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-stretch">
          
          {/* Left Hero Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              {/* Winner Badge Pill */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-white text-black text-[10px] font-mono font-bold uppercase tracking-widest shadow-sm"
              >
                <Award className="w-3.5 h-3.5 text-black" />
                <span>KZN TECH HORIZON 2026 — 2ND PLACE WINNER</span>
              </motion.div>

              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-6xl xl:text-7xl font-light leading-[0.95] tracking-tight text-white font-heading"
              >
                Designing <br />
                Systems, <span className="text-zinc-600 italic font-serif">Building</span> Solutions.
              </motion.h1>

              {/* Sub-headline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-zinc-400 max-w-xl text-sm sm:text-base leading-relaxed font-sans"
              >
                Hybrid creative specializing in professional ASP.NET Core architectures, relational SQL database efficiency, Cisco networking, and high-fidelity corporate brand design.
              </motion.p>
            </div>

            {/* Key Skill Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-2"
            >
              {[
                { label: 'C# / ASP.NET CORE', icon: Terminal },
                { label: 'REACT / TYPESCRIPT', icon: Code2 },
                { label: 'BRANDING / GRAPHIC', icon: Palette },
                { label: 'DATABASE MGMT / SQL', icon: Layers },
                { label: 'CISCO CCNA CERTIFIED', icon: ShieldCheck }
              ].map((tag) => (
                <span
                  key={tag.label}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-[10px] font-mono font-bold uppercase tracking-wider bg-zinc-900 border border-zinc-800 text-zinc-300"
                >
                  <tag.icon className="w-3 h-3 text-zinc-400" />
                  {tag.label}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href="#projects-gallery"
                className="px-6 py-3 rounded-sm bg-white text-zinc-950 font-mono text-xs uppercase font-bold tracking-wider hover:bg-zinc-200 transition-all flex items-center gap-2 group"
              >
                <span>Explore Showcase</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenResumeModal}
                className="px-6 py-3 rounded-sm bg-zinc-900 text-zinc-200 border border-zinc-800 font-mono text-xs uppercase font-bold tracking-wider hover:bg-zinc-800 hover:text-white transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-zinc-400" />
                <span>Credentials CV</span>
              </button>
            </motion.div>

            {/* Quick Stats Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-zinc-800/80 w-full"
            >
              {PERSONAL_INFO.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-xl sm:text-2xl font-bold text-white font-mono tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Hero Interactive Visual Card (Parallax Foreground) */}
          <motion.div
            style={{ y: yForeground }}
            className="lg:col-span-5 relative flex flex-col justify-between"
          >
            <div className="bg-zinc-900 p-6 border border-zinc-800 rounded-sm space-y-6 flex-grow flex flex-col justify-between">
              
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 font-mono">
                    System Architecture &amp; Identity
                  </h3>
                  <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                    Available
                  </span>
                </div>

                {/* Avatar with Local Image Support */}
                <div className="relative rounded-sm overflow-hidden mb-6 aspect-square bg-zinc-950 border border-zinc-800">
                  <LazyImage
                    src="/images/avatar.jpg"
                    fallbackSrc="/images/avatar.svg"
                    alt="Developer and Designer Portfolio Avatar"
                    aspectRatio="aspect-square"
                    className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute bottom-2 left-2 bg-black/90 px-2 py-1 text-[8px] font-mono uppercase tracking-tighter text-zinc-300 border border-zinc-800">
                    [ Avatar_Profile.jpg ]
                  </div>
                </div>
              </div>

              {/* Competency Bars */}
              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-300">C# / ASP.NET CORE</span>
                  <div className="flex gap-1">
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-zinc-800" />
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-zinc-300">REACT / TYPESCRIPT</span>
                  <div className="flex gap-1">
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-zinc-300">DATABASE MGMT / SQL</span>
                  <div className="flex gap-1">
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-zinc-800" />
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-zinc-300">BRANDING / GRAPHIC</span>
                  <div className="flex gap-1">
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                    <div className="w-4 h-1 bg-white" />
                  </div>
                </div>
              </div>

              {/* Bottom Footer Info */}
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                <span>[ CISCO CERTIFIED ]</span>
                <span>[ TFG ASSOCIATE ]</span>
                <button
                  onClick={onOpenImageGuide}
                  className="text-zinc-300 hover:text-white uppercase tracking-wider underline"
                >
                  Assets Guide →
                </button>
              </div>

            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
};

