import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, ArrowUpRight, ExternalLink, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VERIFIED_ACHIEVEMENTS } from '../../data/portfolioData';
import { EASE_EDITORIAL } from '../motion/MotionPrimitives';

/**
 * Nova-styled achievement highlight cards overlapping cleanly from the dark stats strip.
 */
export const AchievementHighlight: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="Featured Achievements"
      className="relative z-10 -mt-4 rounded-t-[1.5rem] bg-[#fffdf9] py-12 sm:py-16 border-b border-[#ddd4c9]/60"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#68635d]">
          <span className="flex items-center gap-2 text-[#161616]">
            <span className="h-2 w-2 rounded-full bg-[#b98b6e]" />
            <span>Verified Achievements</span>
          </span>
          <span className="rounded-full bg-[#f4f0e9] px-3 py-1 text-[11px] font-medium text-[#68635d]">
            02 Milestones
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {VERIFIED_ACHIEVEMENTS.map((item, idx) => {
            const Icon = idx === 0 ? Trophy : Award;
            return (
              <motion.div
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                whileHover={prefersReduced ? undefined : { y: -3 }}
                className="group relative rounded-[1.5rem] border border-[#161616]/10 bg-[#fffdf9] p-6 sm:p-8 shadow-[0_14px_40px_-24px_rgba(22,22,22,0.25)] transition-all duration-300 hover:border-[#b98b6e] hover:bg-[#b98b6e]/[0.06] flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  {/* Top Badge Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#161616]/10">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#b98b6e]/35 bg-[#b98b6e]/12 text-[#b98b6e] transition-colors group-hover:bg-[#b98b6e] group-hover:text-[#161616]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#b98b6e]">
                          {item.program}
                        </div>
                        <div className="text-xs text-[#68635d] mt-0.5">{item.code}</div>
                      </div>
                    </div>

                    <span className="rounded-full bg-[#161616] px-3.5 py-1 text-[11px] font-semibold tracking-wider uppercase text-[#fffdf9]">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <div className="space-y-2">
                    <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-[-0.03em] text-[#161616] leading-tight">
                      {item.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#161616]/70 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* Bottom Action Row */}
                <div className="pt-4 border-t border-[#161616]/10 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="OPEN"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#b98b6e] hover:text-[#161616] transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{item.externalLabel}</span>
                  </a>

                  <Link
                    to="/experience"
                    data-cursor="VIEW"
                    className="inline-flex items-center gap-2 rounded-full border border-[#161616]/15 bg-[#f4f0e9] px-4 py-1.5 text-xs font-semibold text-[#161616] transition-colors hover:border-[#b98b6e] hover:bg-[#b98b6e]"
                  >
                    <span>Timeline Entry</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
