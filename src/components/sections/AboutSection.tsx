import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Compass, Cpu, Layers } from 'lucide-react';
import profilePhoto from '../../assets/anzal-profile.png';
import { FULL_BIO_PARAGRAPHS, PROFILE_CONFIG } from '../../data/portfolioData';
import {
  EASE_EDITORIAL,
  EditorialSectionHeader,
  FadeInView,
  ParallaxContainer,
} from '../motion/MotionPrimitives';
import { InteractiveBio } from './InteractiveBio';

type AboutTabId = 'overview' | 'interests' | 'architecture';

export const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AboutTabId>('overview');

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#fffdf9] border-b border-[#ddd4c9]/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <EditorialSectionHeader
          index="01"
          tag="Profile"
          title="About & Engineering Profile"
          subtitle="Hands-on experience across full-stack AI systems, open-source contributions, data analytics, and rapid hackathon prototyping."
          rightMeta="About Me"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Nova Soft-Rounded Profile Portrait + Specs */}
          <div className="lg:col-span-5 space-y-6">
            <ParallaxContainer offset={16}>
              <div className="relative rounded-[2rem] border border-[#161616]/10 bg-[#f4f0e9] p-6 sm:p-8 shadow-[0_14px_40px_-24px_rgba(22,22,22,0.22)] overflow-hidden group">
                {/* Top Frame Header */}
                <div className="relative z-10 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#68635d] pb-4 border-b border-[#161616]/10">
                  <span>{PROFILE_CONFIG.name}</span>
                  <span className="rounded-full bg-[#fffdf9] px-3 py-0.5 text-[11px] text-[#b98b6e]">
                    @{PROFILE_CONFIG.handle}
                  </span>
                </div>

                {/* Soft Studio Portrait Stage */}
                <div className="relative z-10 my-5 h-[360px] sm:h-[400px] rounded-[1.5rem] bg-[#fffdf9] border border-[#161616]/8 overflow-hidden flex items-end justify-center pt-4">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(185,139,110,0.14),transparent_68%)] pointer-events-none"
                  />

                  <span className="absolute top-3 left-3 z-20 rounded-full bg-[#f4f0e9] border border-[#161616]/10 px-3 py-1 text-[10px] font-semibold tracking-wider uppercase text-[#161616]">
                    {PROFILE_CONFIG.monogram} · Profile
                  </span>

                  <img
                    src={profilePhoto}
                    alt="Anzal Khan profile portrait"
                    className="relative z-10 h-[96%] w-auto max-w-none object-contain object-bottom select-none transition-transform duration-500 group-hover:scale-[1.02] drop-shadow-[0_14px_26px_rgba(22,22,22,0.14)]"
                  />
                </div>

                {/* Spec Sheet List */}
                <div className="relative z-10 rounded-[1.25rem] bg-[#fffdf9] border border-[#161616]/8 p-4 space-y-2.5">
                  {PROFILE_CONFIG.aboutSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 text-xs"
                    >
                      <span className="text-[#68635d] text-[11px] font-medium tracking-wider uppercase">
                        {spec.label}
                      </span>
                      <span className="text-[#161616] font-semibold text-right">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ParallaxContainer>
          </div>

          {/* Right Column: Editorial Headline + Nova Pill Tabs */}
          <div className="lg:col-span-7 space-y-8">
            <FadeInView>
              <blockquote className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-[-0.04em] text-[#161616] leading-[1.12]">
                {PROFILE_CONFIG.aboutHeadline}
              </blockquote>
            </FadeInView>

            {/* Nova Pill Tab Switcher */}
            <div className="flex flex-wrap gap-2 rounded-full bg-[#f4f0e9] p-1.5 border border-[#161616]/8 w-fit">
              {[
                { id: 'overview' as const, label: 'Overview', icon: Compass },
                { id: 'interests' as const, label: 'Interests & Focus', icon: Cpu },
                { id: 'architecture' as const, label: 'Design Principles', icon: Layers },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    data-cursor="SWITCH"
                    className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
                      active ? 'text-[#fffdf9]' : 'text-[#68635d] hover:text-[#161616]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="about-tab-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#161616]"
                      />
                    )}
                    <Icon className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="space-y-6"
                >
                  <InteractiveBio paragraphs={FULL_BIO_PARAGRAPHS} size="editorial" showControls />

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <a
                      href={PROFILE_CONFIG.contact.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="GITHUB"
                      className="group inline-flex items-center gap-2.5 rounded-full bg-[#161616] px-6 py-3 text-xs sm:text-sm font-semibold text-[#fffdf9] transition-colors hover:bg-[#b98b6e] hover:text-[#161616]"
                    >
                      <span>GitHub Profile (@AnzalKhan16)</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <span className="text-xs font-medium text-[#68635d]">
                      1st Place SVH Hackathon · Top 200 GSSoC
                    </span>
                  </div>
                </motion.div>
              )}

              {activeTab === 'interests' && (
                <motion.div
                  key="interests"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="space-y-6"
                >
                  <p className="text-base text-[#161616]/70 leading-relaxed">
                    Core domains I actively explore across coursework, full-stack product builds,
                    open-source maintenance, and hackathons.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {PROFILE_CONFIG.aboutInterests.map((interest) => (
                      <div
                        key={interest}
                        className="group flex items-center gap-3.5 rounded-2xl border border-[#161616]/10 bg-[#fffdf9] p-4 shadow-sm transition-all duration-300 hover:border-[#b98b6e] hover:bg-[#b98b6e]/10"
                      >
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#b98b6e] text-[#161616] transition-transform group-hover:translate-x-0.5">
                          <ArrowRight className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-semibold text-[#161616]">{interest}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'architecture' && (
                <motion.div
                  key="architecture"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {[
                    {
                      code: '01.',
                      title: 'End-to-End Ownership',
                      desc: 'Building across the full stack — from Python/FastAPI ML services and PostgreSQL schemas to responsive React & Framer Motion UIs.',
                    },
                    {
                      code: '02.',
                      title: 'Security & Reliability First',
                      desc: 'Shipping production workflows backed by automated testing, non-root containers, CodeQL/Trivy scanning, and clean error recovery.',
                    },
                    {
                      code: '03.',
                      title: 'Interactive Clarity',
                      desc: 'Translating complex algorithms, telemetry, and analytics into intuitive visualizers and tactile interfaces.',
                    },
                    {
                      code: '04.',
                      title: 'Ship Under Constraints',
                      desc: 'Proven through 342 merged open-source PRs and winning 1st Place at SVH Hackathon with a working hardware prototype.',
                    },
                  ].map((item) => (
                    <div
                      key={item.code}
                      className="rounded-[1.5rem] border border-[#161616]/10 bg-[#f4f0e9]/65 p-5 space-y-2 transition-colors hover:border-[#b98b6e]"
                    >
                      <span className="text-xs font-bold text-[#b98b6e]">{item.code}</span>
                      <h3 className="font-display text-lg font-bold tracking-tight text-[#161616]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#161616]/70 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
