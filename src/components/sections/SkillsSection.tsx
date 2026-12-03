import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu } from 'lucide-react';
import { SKILL_CATEGORIES, SKILL_NODES } from '../../data/portfolioData';
import { SkillCategoryId, SkillNode } from '../../types/portfolio';
import { EditorialSectionHeader, FadeInView } from '../motion/MotionPrimitives';

/**
 * Interactive technical capabilities matrix styled in Nova's warm card aesthetic.
 */
export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId | 'all'>('all');
  const [activeSkill, setActiveSkill] = useState<SkillNode>(SKILL_NODES[0]);

  const visibleSkills =
    selectedCategory === 'all'
      ? SKILL_NODES
      : SKILL_NODES.filter((s) => s.category === selectedCategory);

  const isRelated = (id: string) => activeSkill.relatedIds.includes(id);

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 bg-[#fffdf9] border-b border-[#ddd4c9]/60"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <EditorialSectionHeader
          index="04"
          tag="Capabilities"
          title="Technical Stack & Systems"
          subtitle="Interactive capability map showing architectural roles and cross-stack relationships without arbitrary skill bars."
          rightMeta={`${SKILL_NODES.length} Modules`}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Domain Cards & Active Skill Inspector */}
          <div className="lg:col-span-5 space-y-6">
            <FadeInView>
              <div className="rounded-[1.5rem] border border-[#161616]/10 bg-[#fffdf9] shadow-[0_14px_40px_-24px_rgba(22,22,22,0.22)] overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#161616]/8 text-xs font-semibold uppercase tracking-[0.16em] text-[#68635d]">
                  <span>Domains</span>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('all')}
                    className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
                      selectedCategory === 'all'
                        ? 'bg-[#161616] text-[#fffdf9]'
                        : 'hover:text-[#161616]'
                    }`}
                  >
                    Show All
                  </button>
                </div>

                <div className="divide-y divide-[#161616]/8">
                  {SKILL_CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setSelectedCategory(active ? 'all' : cat.id)}
                        data-cursor="FILTER"
                        className={`w-full text-left px-5 py-4 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                          active ? 'bg-[#b98b6e]/12' : 'hover:bg-[#f4f0e9]/75'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span className="text-xs font-bold text-[#b98b6e]">{cat.index}.</span>
                            <span className="font-display text-base font-bold text-[#161616]">
                              {cat.label}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#68635d] leading-relaxed">
                            {cat.summary}
                          </p>
                        </div>
                        <span
                          className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 transition-colors ${
                            active ? 'bg-[#b98b6e]' : 'bg-[#ddd4c9]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </FadeInView>

            {/* Dark Nova Node Inspector Panel */}
            <FadeInView delay={0.1}>
              <div className="rounded-[1.5rem] bg-[#161616] text-[#fffdf9] p-6 sm:p-7 space-y-4 shadow-[0_14px_40px_-24px_rgba(22,22,22,0.35)]">
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em]">
                  <span className="flex items-center gap-2 text-[#b98b6e]">
                    <Activity className="h-3.5 w-3.5" />
                    <span>Skill Details</span>
                  </span>
                  <span className="text-[#fffdf9]/55">{activeSkill.codeTag}</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#fffdf9]">
                    {activeSkill.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#b98b6e] mt-1">
                    {activeSkill.role}
                  </p>
                </div>

                <p className="text-sm text-[#fffdf9]/80 leading-relaxed">{activeSkill.context}</p>

                <div className="pt-3 border-t border-white/12">
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-[#fffdf9]/55 mb-2.5">
                    Related Technologies
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeSkill.relatedIds.map((relId) => {
                      const rel = SKILL_NODES.find((n) => n.id === relId);
                      if (!rel) return null;
                      return (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => setActiveSkill(rel)}
                          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-[#fffdf9] hover:border-[#b98b6e] hover:bg-[#b98b6e] hover:text-[#161616] transition-colors cursor-pointer"
                        >
                          → {rel.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </FadeInView>
          </div>

          {/* Right: Interactive Node Matrix Grid */}
          <div className="lg:col-span-7">
            <div className="rounded-[1.5rem] border border-[#161616]/10 bg-[#f4f0e9]/65 p-6 sm:p-8 relative overflow-hidden">
              <div className="relative z-10 flex items-center justify-between pb-5 mb-6 border-b border-[#161616]/10 text-xs font-semibold uppercase tracking-wider text-[#68635d]">
                <span className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[#b98b6e]" />
                  <span>Select a skill to view its role and related tools</span>
                </span>
                <span className="rounded-full bg-[#fffdf9] px-3 py-0.5 text-[#161616]">
                  {visibleSkills.length} Active
                </span>
              </div>

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
                {visibleSkills.map((skill) => {
                  const isSelected = activeSkill.id === skill.id;
                  const related = isRelated(skill.id);

                  return (
                    <motion.button
                      key={skill.id}
                      layout
                      type="button"
                      onMouseEnter={() => setActiveSkill(skill)}
                      onClick={() => setActiveSkill(skill)}
                      data-cursor="INSPECT"
                      className={`group relative text-left rounded-2xl p-4 border transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'border-[#b98b6e] bg-[#fffdf9] shadow-[0_14px_32px_-20px_rgba(22,22,22,0.3)]'
                          : related
                          ? 'border-[#b98b6e]/60 bg-[#b98b6e]/10'
                          : 'border-[#161616]/10 bg-[#fffdf9] hover:border-[#b98b6e]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-semibold tracking-wider uppercase mb-2">
                        <span className={isSelected ? 'text-[#b98b6e]' : 'text-[#68635d]'}>
                          {skill.codeTag}
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full transition-colors ${
                            isSelected
                              ? 'bg-[#b98b6e]'
                              : related
                              ? 'bg-[#b98b6e]/60'
                              : 'bg-[#ddd4c9]'
                          }`}
                        />
                      </div>

                      <div className="font-display text-base font-bold text-[#161616]">
                        {skill.name}
                      </div>
                      <div className="mt-1 text-xs text-[#68635d] line-clamp-1">{skill.role}</div>

                      {related && !isSelected && (
                        <div className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-[#b98b6e]">
                          Linked Module
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
