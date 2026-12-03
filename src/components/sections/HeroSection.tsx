import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github } from 'lucide-react';
import heroPhoto from '../../assets/anzal-hero.png';
import {
  HERO_BIO_PARAGRAPHS,
  OPEN_SOURCE_SUMMARY,
  PROFILE_CONFIG,
} from '../../data/portfolioData';
import { HeroCanvas } from '../hero/HeroCanvas';
import { EASE_EDITORIAL, MagneticWrapper } from '../motion/MotionPrimitives';
import { InteractiveBio } from './InteractiveBio';

interface HeroSectionProps {
  onExploreClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick }) => {
  const prefersReduced = useReducedMotion();

  const stats = [
    { value: `${OPEN_SOURCE_SUMMARY.mergedPrs}+`, label: 'Merged pull requests' },
    { value: `${OPEN_SOURCE_SUMMARY.totalRepos}+`, label: 'Open-source repositories' },
    { value: '1st', label: 'SVH Hackathon Winner' },
    { value: 'Top 200', label: 'GSSoC Contributor' },
  ];

  return (
    <section
      id="hero"
      className="relative pt-20 sm:pt-24 pb-0 overflow-hidden bg-[#fffdf9]"
    >
      <HeroCanvas />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center py-8 sm:py-12 lg:py-14">
          {/* Left Column: Nova Editorial Typography, Bio & Pill CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              className="font-sans text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#b98b6e]"
            >
              SOFTWARE DEVELOPER / AI &amp; INTERACTIVE SYSTEMS
            </motion.p>

            {/* Tight Editorial Display Headline */}
            <div className="space-y-1">
              <div className="overflow-hidden">
                <motion.h1
                  initial={prefersReduced ? false : { y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.78, delay: 0.1, ease: EASE_EDITORIAL }}
                  className="font-display text-[clamp(3rem,9vw,5.75rem)] font-bold leading-[0.94] tracking-[-0.055em] text-[#161616]"
                >
                  {PROFILE_CONFIG.firstName}{' '}
                  <span className="text-[#b98b6e]">{PROFILE_CONFIG.lastName}</span>
                </motion.h1>
              </div>
              <motion.div
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.25, ease: EASE_EDITORIAL }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-[#f4f0e9] border border-[#161616]/10 px-3.5 py-1 text-xs font-medium text-[#161616]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b98b6e]" />
                  @{PROFILE_CONFIG.handle}
                </span>
                <span className="text-xs font-medium text-[#68635d]">
                  {PROFILE_CONFIG.roleTitle}
                </span>
              </motion.div>
            </div>

            {/* Interactive Bio */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: EASE_EDITORIAL }}
              className="max-w-2xl"
            >
              <InteractiveBio paragraphs={HERO_BIO_PARAGRAPHS} size="hero" showControls={false} />
            </motion.div>

            {/* Nova Pill CTA Buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4, ease: EASE_EDITORIAL }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticWrapper strength={0.2}>
                {onExploreClick ? (
                  <button
                    type="button"
                    onClick={onExploreClick}
                    data-cursor="EXPLORE"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#161616] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#fffdf9] transition-all duration-300 hover:bg-[#b98b6e] hover:text-[#161616] cursor-pointer"
                  >
                    <span className="nova-btn-text-wrap">
                      <span className="nova-btn-text-default">Explore Projects</span>
                      <span className="nova-btn-text-hover" aria-hidden="true">
                        Explore Projects
                      </span>
                    </span>
                    <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </button>
                ) : (
                  <Link
                    to="/projects"
                    data-cursor="EXPLORE"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#161616] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#fffdf9] transition-all duration-300 hover:bg-[#b98b6e] hover:text-[#161616]"
                  >
                    <span className="nova-btn-text-wrap">
                      <span className="nova-btn-text-default">Explore Projects</span>
                      <span className="nova-btn-text-hover" aria-hidden="true">
                        Explore Projects
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
              </MagneticWrapper>

              <MagneticWrapper strength={0.18}>
                <Link
                  to="/contact"
                  data-cursor="CONTACT"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#161616]/20 bg-[#fffdf9] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#161616] transition-all duration-300 hover:border-[#161616] hover:bg-[#f4f0e9]"
                >
                  <span className="nova-btn-text-wrap">
                    <span className="nova-btn-text-default">Get in Touch</span>
                    <span className="nova-btn-text-hover" aria-hidden="true">
                      Let&apos;s Talk
                    </span>
                  </span>
                </Link>
              </MagneticWrapper>

              <a
                href={PROFILE_CONFIG.contact.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-[#68635d] hover:text-[#161616] transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Enlarged Front-Page Portrait blended into Nova Organic Blob */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.22, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[430px]">
              {/* Nova Organic Blob Clip Path Definition */}
              <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
                <defs>
                  <clipPath id="nova-hero-photo-blob" clipPathUnits="objectBoundingBox">
                    <path d="M .22 .06 C .40 .00 .66 .00 .86 .06 C .98 .10 1.01 .26 .98 .46 C .95 .64 .89 .76 .78 .88 C .64 1.00 .42 1.01 .24 .94 C .10 .88 .03 .72 .03 .52 C .03 .34 .09 .14 .22 .06 Z" />
                  </clipPath>
                </defs>
              </svg>

              {/* Soft warm terracotta halo behind blob */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[3rem] bg-[#b98b6e]/12 blur-2xl pointer-events-none"
              />

              {/* Organic Blob Studio Portrait Frame — Enlarged & Blended */}
              <div className="relative h-[430px] sm:h-[480px] lg:h-[520px] w-full bg-[#f4f0e9] [clip-path:url(#nova-hero-photo-blob)] flex items-end justify-center pt-4 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#ddd4c9]/45 via-transparent to-[#fffdf9]/35 pointer-events-none"
                />
                <img
                  src={heroPhoto}
                  alt="Anzal Khan"
                  className="relative z-10 h-[96%] w-auto max-w-none object-contain object-bottom select-none drop-shadow-[0_18px_36px_rgba(22,22,22,0.16)]"
                />
              </div>

              {/* Clean Caption Below */}
              <div className="mt-3 flex items-center justify-between px-3 text-xs font-medium text-[#68635d]">
                <span className="inline-flex items-center gap-2 text-[#161616] font-semibold">
                  <span className="h-2 w-2 rounded-full bg-[#b98b6e]" />
                  {PROFILE_CONFIG.name}
                </span>
                <span>@{PROFILE_CONFIG.handle}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Nova Signature Dark Rounded Stats Bar */}
      <div className="relative z-10 mx-auto max-w-7xl px-3 sm:px-6 lg:px-10 mt-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          className="grid grid-cols-2 md:grid-cols-4 rounded-t-[1.5rem] bg-[#161616] px-4 sm:px-8 py-8 sm:py-10 text-[#fffdf9]"
        >
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`relative flex flex-col items-center justify-center gap-1 px-4 py-3 text-center ${
                idx > 0 ? 'md:border-l md:border-white/15' : ''
              } ${idx % 2 === 1 ? 'border-l border-white/15 md:border-l' : ''} ${
                idx < 2 ? 'border-b border-white/15 md:border-b-0' : ''
              }`}
            >
              <strong className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#b98b6e]">
                {stat.value}
              </strong>
              <span className="text-xs sm:text-sm text-[#fffdf9]/80">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
