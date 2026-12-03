import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Bug,
  CheckCircle2,
  FileCode2,
  GitMerge,
  GitPullRequest,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  OPEN_SOURCE_CONTRIBUTIONS,
  OPEN_SOURCE_SUMMARY,
} from '../../data/portfolioData';
import { IssueDomain, OpenSourceContribution } from '../../types/portfolio';
import {
  EASE_EDITORIAL,
  EditorialSectionHeader,
  FadeInView,
} from '../motion/MotionPrimitives';

type DomainFilter = 'all' | IssueDomain;

const DOMAIN_TABS: {
  id: DomainFilter;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'all', label: 'All Repos', icon: GitPullRequest },
  { id: 'bugs', label: 'Bug & Build Fixes', icon: Bug },
  { id: 'security-ci', label: 'CI/CD & DevSecOps', icon: ShieldCheck },
  { id: 'ui-motion', label: 'UI & Accessibility', icon: Sparkles },
  { id: 'architecture', label: 'Systems & WebRTC', icon: Layers },
  { id: 'docs-types', label: 'Docs & Type Safety', icon: FileCode2 },
];

export const OpenSourceSection: React.FC = () => {
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(OPEN_SOURCE_CONTRIBUTIONS[0].id);
  const prefersReduced = useReducedMotion();

  const filteredRepos = useMemo(() => {
    if (domainFilter === 'all') return OPEN_SOURCE_CONTRIBUTIONS;
    return OPEN_SOURCE_CONTRIBUTIONS.filter((item) => item.domains.includes(domainFilter));
  }, [domainFilter]);

  const activeRepo: OpenSourceContribution = useMemo(() => {
    return (
      filteredRepos.find((r) => r.id === selectedId) ||
      filteredRepos[0] ||
      OPEN_SOURCE_CONTRIBUTIONS[0]
    );
  }, [filteredRepos, selectedId]);

  const handleFilterChange = (next: DomainFilter) => {
    setDomainFilter(next);
    const nextList =
      next === 'all'
        ? OPEN_SOURCE_CONTRIBUTIONS
        : OPEN_SOURCE_CONTRIBUTIONS.filter((item) => item.domains.includes(next));
    if (nextList.length > 0 && !nextList.some((r) => r.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  return (
    <section
      id="open-source"
      className="relative py-20 sm:py-28 border-b border-[#ddd4c9]/60 bg-[#f4f0e9]/55"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <EditorialSectionHeader
          index="03B"
          tag="Open Source"
          title="Open-Source Contributions"
          subtitle="Verified contributions across 14 external GitHub repositories — spanning bug fixes, WebRTC systems, DevSecOps pipelines, UI engineering, and documentation."
          rightMeta="GitHub Ledger"
        />

        {/* Nova Dark Rounded Summary Strip */}
        <FadeInView>
          <div className="mb-10 grid grid-cols-2 lg:grid-cols-4 rounded-[1.5rem] bg-[#161616] text-[#fffdf9] overflow-hidden divide-y lg:divide-y-0 divide-x-0 sm:divide-x divide-white/10 shadow-[0_14px_40px_-24px_rgba(22,22,22,0.35)]">
            <div className="p-6 sm:p-7">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#fffdf9]/60">
                External Repos
              </div>
              <div className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#fffdf9]">
                {OPEN_SOURCE_SUMMARY.totalRepos}
              </div>
              <div className="mt-1 text-xs text-[#fffdf9]/60">Public OSS codebases</div>
            </div>

            <div className="p-6 sm:p-7 border-l border-white/10 sm:border-l-0">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b98b6e]">
                Merged Pull Requests
              </div>
              <div className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#b98b6e]">
                {OPEN_SOURCE_SUMMARY.mergedPrs}
              </div>
              <div className="mt-1 text-xs text-[#fffdf9]/60">
                Out of {OPEN_SOURCE_SUMMARY.authoredPrs} authored PRs
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#fffdf9]/60">
                Active Open PRs
              </div>
              <div className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#fffdf9]">
                {OPEN_SOURCE_SUMMARY.openPrs}
              </div>
              <div className="mt-1 text-xs text-[#fffdf9]/60">Under maintainer review</div>
            </div>

            <div className="p-6 sm:p-7 border-l border-white/10 sm:border-l-0">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#fffdf9]/60">
                Program Recognition
              </div>
              <div className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#fffdf9]">
                Top 200
              </div>
              <div className="mt-1 text-xs text-[#b98b6e]">GirlScript Summer of Code</div>
            </div>
          </div>
        </FadeInView>

        {/* Nova Pill Domain Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {DOMAIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = domainFilter === tab.id;
            const tabId = tab.id;
            const count =
              tabId === 'all'
                ? OPEN_SOURCE_CONTRIBUTIONS.length
                : OPEN_SOURCE_CONTRIBUTIONS.filter((r) => r.domains.includes(tabId)).length;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                data-cursor="FILTER"
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#161616] text-[#fffdf9] shadow-sm'
                    : 'border border-[#161616]/12 bg-[#fffdf9] text-[#68635d] hover:text-[#161616] hover:border-[#b98b6e]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    active ? 'bg-[#b98b6e] text-[#161616]' : 'bg-[#f4f0e9] text-[#161616]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Repository List + Sticky Detail Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            {filteredRepos.map((item, idx) => {
              const isSelected = activeRepo.id === item.id;
              return (
                <motion.button
                  key={item.id}
                  layout={!prefersReduced}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  data-cursor="INSPECT"
                  className={`w-full text-left rounded-[1.25rem] border p-5 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#b98b6e] bg-[#fffdf9] shadow-[0_14px_40px_-24px_rgba(22,22,22,0.25)]'
                      : 'border-[#161616]/10 bg-[#fffdf9]/85 hover:border-[#b98b6e]/70 hover:bg-[#fffdf9]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-xs font-bold text-[#b98b6e]">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#161616] truncate">
                        {item.repo}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {item.gssocApproved && (
                        <span className="rounded-full bg-[#b98b6e]/15 text-[#b98b6e] border border-[#b98b6e]/35 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                          GSSoC
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#161616]/10 bg-[#f4f0e9] px-3 py-0.5 text-[11px] font-semibold text-[#161616]">
                        <GitMerge className="h-3 w-3 text-[#b98b6e]" />
                        {item.mergedPrs > 0
                          ? `${item.mergedPrs} Merged`
                          : item.openPrs > 0
                          ? `${item.openPrs} Open`
                          : `${item.totalPrs} Submitted`}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 text-sm text-[#161616]/70 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#161616]/8">
                    <div className="flex flex-wrap gap-1.5">
                      {item.issueTypesFixed.slice(0, 2).map((issueType) => (
                        <span
                          key={issueType}
                          className="rounded-full bg-[#f4f0e9] text-[#161616] px-2.5 py-0.5 text-[11px] font-medium"
                        >
                          {issueType}
                        </span>
                      ))}
                      {item.issueTypesFixed.length > 2 && (
                        <span className="text-[11px] text-[#68635d] px-1">
                          +{item.issueTypesFixed.length - 2} more
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-medium text-[#68635d]">{item.language}</span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRepo.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                className="rounded-[1.5rem] border border-[#161616]/12 bg-[#fffdf9] p-6 sm:p-7 shadow-[0_14px_40px_-24px_rgba(22,22,22,0.25)] space-y-6"
              >
                <div className="space-y-2 pb-4 border-b border-[#161616]/10">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em]">
                    <span className="flex items-center gap-2 text-[#b98b6e]">
                      <span className="h-2 w-2 rounded-full bg-[#b98b6e]" />
                      Repository Details
                    </span>
                    <span className="text-[#68635d]">{activeRepo.language}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#161616] break-words">
                    {activeRepo.repo}
                  </h3>
                  <p className="text-sm text-[#161616]/70 leading-relaxed">
                    {activeRepo.description}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="rounded-2xl border border-[#161616]/8 bg-[#f4f0e9] p-3">
                    <div className="text-[10px] font-semibold uppercase text-[#68635d]">Merged</div>
                    <div className="mt-1 font-display text-xl font-bold text-[#b98b6e]">
                      {activeRepo.mergedPrs}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#161616]/8 bg-[#f4f0e9] p-3">
                    <div className="text-[10px] font-semibold uppercase text-[#68635d]">Open</div>
                    <div className="mt-1 font-display text-xl font-bold text-[#161616]">
                      {activeRepo.openPrs}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-[#161616]/8 bg-[#f4f0e9] p-3">
                    <div className="text-[10px] font-semibold uppercase text-[#68635d]">Total PRs</div>
                    <div className="mt-1 font-display text-xl font-bold text-[#161616]">
                      {activeRepo.totalPrs}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#68635d]">
                    Issues Corrected &amp; Contributions
                  </div>
                  <p className="text-sm text-[#161616]/80 leading-relaxed">{activeRepo.summary}</p>
                  <ul className="space-y-2 pt-1">
                    {activeRepo.issueTypesFixed.map((issue) => (
                      <li
                        key={issue}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#161616]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#b98b6e]" />
                        <span>{issue}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-[#161616]/10">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#68635d]">
                    Verified Pull Requests
                  </div>
                  <div className="space-y-2">
                    {activeRepo.samplePrs.map((pr) => (
                      <a
                        key={pr.number}
                        href={pr.url}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="OPEN PR"
                        className="group flex items-start justify-between gap-3 rounded-2xl border border-[#161616]/10 bg-[#f4f0e9]/65 p-3 hover:border-[#b98b6e] transition-colors"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase">
                            <span className="text-[#b98b6e]">#{pr.number}</span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] ${
                                pr.status === 'merged'
                                  ? 'bg-[#161616] text-[#fffdf9]'
                                  : pr.status === 'open'
                                  ? 'bg-[#b98b6e]/20 text-[#161616]'
                                  : 'bg-[#eee8df] text-[#68635d]'
                              }`}
                            >
                              {pr.status}
                            </span>
                          </div>
                          <div className="text-xs font-medium text-[#161616] group-hover:text-[#b98b6e] transition-colors line-clamp-2">
                            {pr.title}
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#68635d] group-hover:text-[#b98b6e] mt-0.5" />
                      </a>
                    ))}
                  </div>
                </div>

                <a
                  href={activeRepo.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="GITHUB"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#161616] text-[#fffdf9] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#b98b6e] hover:text-[#161616] transition-colors"
                >
                  <span>Inspect Repository on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
