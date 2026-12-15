import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  X,
  Infinity as InfinityIcon,
  Globe,
  LayoutGrid,
  Github,
  Pin,
} from 'lucide-react';
import { basithProjects } from '../data';
import { WorkProject } from '../types';

interface WorkSectionProps {}

const ElongatedArrow = () => (
  <svg
    viewBox="0 0 36 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-8 h-3 text-current transition-transform duration-200 group-hover:translate-x-1"
  >
    <path
      d="M1 6H34M34 6L29.5 1.5M34 6L29.5 10.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const WorkSection: React.FC<WorkSectionProps> = () => {
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);
  const [showAll, setShowAll] = useState(false);

  const displayProjects = showAll ? basithProjects : basithProjects.slice(0, 4);

  const cardSurfaceTints = [
    'bg-[#2C3128]',
    'bg-[#242B27]',
    'bg-[#322C24]',
    'bg-[#2A2927]',
    'bg-[#272D2B]',
  ];

  const handleProjectClick = (project: WorkProject) => {
    if (project.link) {
      window.location.href = project.link;
      return;
    }
    setSelectedProject(project);
  };

  return (
    <section
      id="work"
      data-no-custom-cursor="true"
      className="scroll-snap-section snap-start scroll-mt-16 relative z-10 w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-[1240px] mx-auto overflow-x-clip select-none"
    >
      {/* Subtle Warm Olive & Amber Background Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[380px] bg-[#687A52]/12 blur-[140px] rounded-full pointer-events-none -z-10" />

      {/* Reference Split: 2x2 Visual Showcase Grid (Left) + Editorial Intro (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: 2x2 Visual Showcase Cards matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5"
        >
          {displayProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => handleProjectClick(project)}
              className={`group relative aspect-[4/3.6] rounded-[22px] overflow-hidden border border-white/[0.07] hover:border-[#C6DF6F]/55 transition-all duration-300 text-left cursor-pointer shadow-[0_20px_45px_rgba(0,0,0,0.45)] ${
                cardSurfaceTints[idx % cardSurfaceTints.length]
              }`}
            >
              <img
                src={project.image}
                alt={`${project.title} — ${project.category} by Abdul Basith MM`}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Measured Contrast Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Bottom Caption */}
              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[11px] font-medium text-[#C6DF6F] truncate">
                    {project.category}
                  </div>
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#F5F5F3] truncate leading-snug">
                    {project.title}
                  </h3>
                </div>
                <div className="w-7 h-7 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[#F5F5F3] group-hover:bg-[#C6DF6F] group-hover:text-[#141513] group-hover:border-[#C6DF6F] transition-colors shrink-0">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </button>
          ))}
        </motion.div>

        {/* Right Column: Editorial Headline + Description + Elongated Arrow CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-5 lg:pl-6"
        >
          <div className="text-xs font-medium text-[#C6DF6F] tracking-wide">
            Selected Works
          </div>

          <h2
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#F5F5F3] tracking-tight leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Hot Trending <br className="hidden sm:inline" />
            On This Season.
          </h2>

          <p className="text-[#9C9C97] text-sm sm:text-base leading-relaxed max-w-md">
            Curated motion graphics, graphic posters, event identity systems, and web visuals engineered to capture attention and elevate brand storytelling.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-3 text-sm font-medium text-[#F5F5F3] hover:text-[#F0DB73] transition-colors cursor-pointer group whitespace-nowrap shrink-0 py-2"
            >
              <span>{showAll ? 'Show Featured' : 'See all'}</span>
              <ElongatedArrow />
            </button>

            <a
              href="https://basith-design-nu.vercel.app/"
              className="btn-outline-pill px-5 py-2 text-xs font-medium whitespace-nowrap shrink-0"
            >
              Graphic Design Archive
            </a>
          </div>
        </motion.div>
      </div>

      {/* Monochrome Partner / Platform Strip matching reference (Meta, Google, Microsoft, GitHub, Pinterest) */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mt-16 sm:mt-24 pt-10 border-t border-white/[0.06]"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center justify-center max-w-5xl mx-auto">
          {[
            { name: 'Meta', icon: InfinityIcon },
            { name: 'Google', icon: Globe },
            { name: 'Microsoft', icon: LayoutGrid },
            { name: 'GitHub', icon: Github },
            { name: 'Pinterest', icon: Pin },
          ].map((item, i) => {
            const IconComp = item.icon;
            return (
              <div
                key={i}
                className="flex items-center justify-center gap-2.5 text-[#F5F5F3]/70 hover:text-[#F5F5F3] font-heading font-bold text-base tracking-tight py-2 transition-colors"
              >
                <IconComp className="w-5 h-5 text-[#F5F5F3]/80" />
                <span>{item.name}</span>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Project Detail Lightbox Portal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                data-lenis-prevent
                className="fixed inset-0 z-[999999] flex items-center justify-center p-4 sm:p-6 bg-black/88 backdrop-blur-xl cursor-pointer"
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0, y: 16 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.94, opacity: 0, y: 16 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-3xl w-full rounded-[24px] bg-[#1C1D1B] border border-white/10 overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.85)] cursor-default"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-[#C6DF6F] text-white hover:text-[#141513] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Close project preview"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="aspect-[16/10] w-full bg-[#151514] overflow-hidden">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="p-6 sm:p-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#C6DF6F]">
                      <span>{selectedProject.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#8E8E88]">{selectedProject.tools}</span>
                    </div>
                    <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#F5F5F3]">
                      {selectedProject.title}
                    </h3>
                    <p className="text-sm text-[#A0A09B] leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
