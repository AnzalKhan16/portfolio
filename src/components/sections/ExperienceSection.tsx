import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Award, GitPullRequest, Layers, Plus } from 'lucide-react';
import { PLACEHOLDER_EXPERIENCE } from '../../data/portfolioData';
import { ExperienceItem } from '../../types/portfolio';
import { EASE_EDITORIAL, EditorialSectionHeader, FadeInView } from '../motion/MotionPrimitives';

type FilterType = 'all' | ExperienceItem['type'];

export const ExperienceSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('all');
  const [expandedId, setExpandedId] = useState<string>(PLACEHOLDER_EXPERIENCE[0]?.id ?? '');
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const filteredItems =
    filter === 'all'
      ? PLACEHOLDER_EXPERIENCE
      : filter === 'hackathon'
      ? PLACEHOLDER_EXPERIENCE.filter(
          (item) => item.type === 'hackathon' || item.id === 'exp-svh-hackathon'
        )
      : PLACEHOLDER_EXPERIENCE.filter((item) => item.type === filter);

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 bg-[#fffdf9] border-b border-[#ddd4c9]/60"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <EditorialSectionHeader
          index="03"
          tag="Timeline"
          title="Experience & Achievements"
          subtitle="Campus technical club leadership, hackathon organization, GitHub open-source contributions, and verified achievements."
          rightMeta={`${String(PLACEHOLDER_EXPERIENCE.length).padStart(2, '0')} Entries`}
        />

        {/* Nova Pill Filter Bar */}
        <div className="mb-12 flex flex-wrap items-center gap-2">
          {[
            { id: 'all' as const, label: 'All Entries' },
            { id: 'experience' as const, label: 'Experience' },
            { id: 'open-source' as const, label: 'Open Source' },
            { id: 'achievement' as const, label: 'Achievements' },
            { id: 'hackathon' as const, label: 'Hackathons' },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#161616] text-[#fffdf9] shadow-sm'
                    : 'border border-[#161616]/12 bg-[#f4f0e9] text-[#68635d] hover:text-[#161616] hover:border-[#b98b6e]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative pl-6 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-px bg-[#ddd4c9]"
          />

          <motion.div
            aria-hidden="true"
            style={
              prefersReduced
                ? { scaleY: 1, transformOrigin: 'top' }
                : { scaleY: lineScaleY, transformOrigin: 'top' }
            }
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] -translate-x-[0.5px] bg-[#b98b6e]"
          />

          <div className="space-y-5">
            {filteredItems.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <FadeInView key={item.id}>
                  <div className="relative">
                    {/* Rounded Node Marker on Spine */}
                    <div
                      aria-hidden="true"
                      className={`absolute -left-6 sm:-left-12 top-7 flex h-4 w-4 sm:h-8 sm:w-8 items-center justify-center rounded-full border bg-[#fffdf9] transition-colors ${
                        item.isFeaturedAchievement
                          ? 'border-[#b98b6e] text-[#b98b6e]'
                          : 'border-[#ddd4c9] text-[#161616]'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          item.isFeaturedAchievement ? 'bg-[#b98b6e]' : 'bg-[#161616]/45'
                        }`}
                      />
                    </div>

                    {/* Nova Accordion Card */}
                    <div
                      className={`rounded-[1.5rem] border transition-all duration-300 overflow-hidden ${
                        isExpanded
                          ? 'border-[#161616]/20 bg-[#fffdf9] shadow-[0_14px_40px_-24px_rgba(22,22,22,0.22)]'
                          : 'border-[#161616]/10 bg-[#fffdf9] hover:border-[#b98b6e]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? '' : item.id)}
                        data-cursor={isExpanded ? 'CLOSE' : 'EXPAND'}
                        className="w-full text-left p-6 sm:p-7 cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#161616]/8">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="text-xs font-bold text-[#b98b6e]">{item.index}.</span>
                            <span className="rounded-full bg-[#f4f0e9] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#161616]">
                              {item.type}
                            </span>
                            {item.badgeText && (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#b98b6e] px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#161616]">
                                <Award className="h-3 w-3" />
                                {item.badgeText}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-3 text-xs font-medium text-[#68635d]">
                            <span>{item.period}</span>
                            <span
                              className={`flex size-8 items-center justify-center rounded-full border border-[#161616]/15 text-[#b98b6e] transition-transform duration-300 ${
                                isExpanded ? 'rotate-45 bg-[#161616] text-[#fffdf9]' : ''
                              }`}
                            >
                              <Plus className="h-4 w-4" />
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#161616]">
                            {item.title}
                          </h3>
                          <span className="text-xs font-medium text-[#68635d]">
                            {item.organization} · {item.location}
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm sm:text-base text-[#161616]/75 leading-relaxed max-w-3xl">
                          {item.description}
                        </p>
                      </button>

                      {isExpanded && (
                        <motion.div
                          initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                          className="border-t border-[#161616]/8 bg-[#f4f0e9]/60 px-6 sm:px-7 py-6 space-y-4"
                        >
                          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#b98b6e]">
                            {item.type === 'open-source' || item.type === 'achievement' ? (
                              <GitPullRequest className="h-3.5 w-3.5" />
                            ) : (
                              <Layers className="h-3.5 w-3.5" />
                            )}
                            <span>Key Details &amp; Highlights</span>
                          </div>

                          <ul className="space-y-2.5">
                            {item.highlights.map((bullet, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-3 text-sm text-[#161616]/80"
                              >
                                <span className="mt-2 h-1.5 w-1.5 rounded-full shrink-0 bg-[#b98b6e]" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="flex flex-wrap gap-2 pt-2">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-[#161616]/10 bg-[#fffdf9] px-3 py-1 text-xs font-medium text-[#68635d]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </FadeInView>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
