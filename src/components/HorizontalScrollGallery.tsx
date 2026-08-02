import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Layers, Sparkles, FolderCode, Palette, Database, Eye, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCategory, ProjectItem } from '../types';
import { LazyImage } from './LazyImage';

interface HorizontalScrollGalleryProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const HorizontalScrollGallery: React.FC<HorizontalScrollGalleryProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const targetRef = useRef<HTMLDivElement>(null);

  // Horizontal scroll transform setup tied to vertical scroll position
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Map vertical scroll (0 to 1) to horizontal movement (-70% shift)
  const xTransform = useTransform(scrollYProgress, [0, 1], ['0%', '-68%']);

  const categories: { id: ProjectCategory; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'all', label: 'All Work', icon: Layers },
    { id: 'code', label: 'C# / ASP.NET / React', icon: FolderCode },
    { id: 'design', label: 'Brand & Graphic Design', icon: Palette },
    { id: 'digital-art', label: 'Digital Art', icon: Sparkles },
    { id: 'database-infra', label: 'Database & Cisco Infra', icon: Database },
  ];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory || (activeCategory === 'code' && p.category === 'award-winning'));

  return (
    <section id="projects-gallery" className="py-20 bg-[#09090b] text-zinc-100 transition-colors border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-zinc-900 text-zinc-400 border border-zinc-800 text-[10px] font-mono font-bold uppercase tracking-[0.2em]">
              <FolderCode className="w-3.5 h-3.5 text-zinc-300" />
              PORTFOLIO ARCHIVE / HORIZONTAL SHOWCASE
            </div>
            <h2 className="text-3xl sm:text-5xl font-light text-white tracking-tight font-heading">
              Featured Projects &amp; <br />
              <span className="text-zinc-500 italic font-serif">Creative Design Work</span>
            </h2>
          </div>

          {/* Filter Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-sm text-[10px] font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  activeCategory === cat.id
                    ? 'bg-white text-black shadow-md'
                    : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:bg-zinc-800 hover:text-white'
                }`}
              >
                <cat.icon className="w-3 h-3" />
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Desktop Horizontal Scroll Track Container (Sticky height container) */}
      <div ref={targetRef} className="relative h-[240vh] hidden md:block">
        <div className="sticky top-20 flex h-[80vh] items-center overflow-hidden">
          
          <motion.div
            style={{ x: xTransform }}
            className="flex gap-8 px-8 sm:px-12 w-max"
          >
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group relative w-[420px] lg:w-[480px] h-[520px] rounded-sm bg-zinc-900 border border-zinc-800 p-6 shadow-2xl hover:border-zinc-500 transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden flex-shrink-0"
              >
                {/* Top Badge Row */}
                <div className="flex items-center justify-between mb-4 z-10 font-mono">
                  <span className="px-2.5 py-1 rounded-sm text-[10px] font-bold uppercase tracking-widest bg-zinc-950 text-zinc-300 border border-zinc-800">
                    {project.category.toUpperCase()}
                  </span>
                  {project.awardTag && (
                    <span className="px-2.5 py-1 rounded-sm text-[9px] font-bold bg-amber-400/10 text-amber-400 border border-amber-400/20 uppercase tracking-widest">
                      {project.awardTag}
                    </span>
                  )}
                </div>

                {/* Image Showcase */}
                <div className="relative rounded-sm overflow-hidden mb-4 h-52 shadow-md bg-black border border-zinc-800">
                  <LazyImage
                    src={project.localImagePath}
                    fallbackSrc={project.fallbackImageUrl}
                    alt={project.title}
                    aspectRatio="aspect-video"
                    className="group-hover:scale-105 transition-transform duration-700 object-cover grayscale group-hover:grayscale-0"
                  />
                  
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-4 py-2 rounded-sm bg-white text-black text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <Eye className="w-4 h-4 text-black" />
                      View Project Details
                    </span>
                  </div>
                </div>

                {/* Card Title & Description */}
                <div className="space-y-2 z-10">
                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-zinc-300 transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-sans line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 my-3 z-10 font-mono">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-sm text-[10px] bg-zinc-950 text-zinc-400 border border-zinc-800"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-2 py-0.5 rounded-sm text-[10px] bg-zinc-950 text-zinc-500 border border-zinc-800">
                      +{project.techStack.length - 4}
                    </span>
                  )}
                </div>

                {/* Bottom Action Footer */}
                <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-500 font-mono z-10">
                  <span className="text-[10px] text-zinc-600">[ {project.localImagePath} ]</span>
                  <span className="text-white font-bold uppercase tracking-wider text-[10px] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

              </div>
            ))}
          </motion.div>

        </div>
      </div>

      {/* Mobile Card Grid (Fallback for mobile viewports) */}
      <div className="block md:hidden max-w-7xl mx-auto px-4 space-y-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => onSelectProject(project)}
            className="p-5 rounded-sm bg-zinc-900 border border-zinc-800 shadow-md space-y-3 cursor-pointer"
          >
            <div className="rounded-sm overflow-hidden aspect-video bg-black border border-zinc-800">
              <LazyImage
                src={project.localImagePath}
                fallbackSrc={project.fallbackImageUrl}
                alt={project.title}
                aspectRatio="aspect-video"
                className="grayscale"
              />
            </div>

            <div className="flex items-center justify-between font-mono">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                {project.category}
              </span>
              {project.awardTag && (
                <span className="text-[9px] font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-sm border border-amber-400/20">
                  {project.awardTag}
                </span>
              )}
            </div>

            <h3 className="text-lg font-bold font-heading text-white">
              {project.title}
            </h3>
            <p className="text-xs text-zinc-400 font-sans leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1 font-mono">
              {project.techStack.map((tech) => (
                <span key={tech} className="px-2 py-0.5 rounded-sm text-[10px] bg-zinc-950 text-zinc-400 border border-zinc-800">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

