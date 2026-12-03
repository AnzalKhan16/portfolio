import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Briefcase, Cpu, Layers } from 'lucide-react';
import { PROJECTS_DATA } from '../../data/portfolioData';
import { ProjectItem, ProjectTier } from '../../types/portfolio';
import { EditorialSectionHeader, FadeInView } from '../motion/MotionPrimitives';
import { ProjectSchematic } from './ProjectSchematic';

export interface CategoryMeta {
  tier: ProjectTier;
  routeSlug: 'major' | 'mini' | 'internship';
  code: string;
  title: string;
  subtitle: string;
  description: string;
  schematicType: ProjectItem['schematicType'];
  icon: React.ComponentType<{ className?: string }>;
}

export const PROJECT_CATEGORIES: CategoryMeta[] = [
  {
    tier: 'major',
    routeSlug: 'major',
    code: '01',
    title: 'Major Projects',
    subtitle: 'Full-Stack AI, Analytics & Web Platforms',
    description:
      'Production-grade full-stack applications integrating AI analytics, real-time roadmaps, and interactive web engineering.',
    schematicType: 'topology',
    icon: Layers,
  },
  {
    tier: 'minor',
    routeSlug: 'mini',
    code: '02',
    title: 'Mini Projects',
    subtitle: 'OS, Machine Learning & DSA Visualizers',
    description:
      'Focused engineering builds exploring CPU scheduling algorithms, clinical ML triage, and graph pathfinding visualization.',
    schematicType: 'matrix',
    icon: Cpu,
  },
  {
    tier: 'internship',
    routeSlug: 'internship',
    code: '03',
    title: 'Internship Task',
    subtitle: 'Applied Data Analytics & KPI Reporting',
    description:
      'Data analytics assessment dashboard engineered for NayePankh Foundation to monitor digital growth and donor engagement.',
    schematicType: 'waveform',
    icon: Briefcase,
  },
];

interface ProjectsSectionProps {
  showAllLink?: boolean;
}

const CategoryColumnCard: React.FC<{ category: CategoryMeta; delayIndex: number }> = ({
  category,
  delayIndex,
}) => {
  const [hovered, setHovered] = useState(false);
  const Icon = category.icon;
  const items = PROJECTS_DATA.filter((p) => p.tier === category.tier);

  return (
    <FadeInView delay={delayIndex * 0.08} className="h-full">
      <Link
        to={`/projects/${category.routeSlug}`}
        data-cursor="OPEN"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative flex h-full flex-col justify-between rounded-[1.5rem] border border-[#161616]/10 bg-[#fffdf9] p-6 sm:p-7 shadow-[0_14px_40px_-24px_rgba(22,22,22,0.25)] transition-all duration-300 hover:border-[#b98b6e] hover:bg-[#b98b6e]/[0.06]"
      >
        <div className="space-y-5 flex-1 flex flex-col">
          {/* Header Row */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#b98b6e]/35 bg-[#b98b6e]/10 text-[#b98b6e] transition-colors group-hover:bg-[#b98b6e] group-hover:text-[#161616]">
                <Icon className="h-4 w-4" />
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-[#b98b6e]">
                {category.code}.
              </span>
            </div>

            <span className="rounded-full bg-[#f4f0e9] border border-[#161616]/8 px-3 py-1 text-[11px] font-semibold text-[#68635d]">
              0{items.length} {items.length === 1 ? 'Project' : 'Projects'}
            </span>
          </div>

          {/* Interactive Schematic Preview */}
          <div className="h-40">
            <ProjectSchematic
              type={category.schematicType}
              index={category.code}
              hovered={hovered}
              compact
            />
          </div>

          {/* Category Title & Summary */}
          <div className="space-y-2">
            <h3 className="font-display text-2xl sm:text-[1.65rem] font-bold tracking-[-0.03em] text-[#161616]">
              {category.title}
            </h3>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#b98b6e]">
              {category.subtitle}
            </p>
            <p className="text-sm text-[#161616]/70 leading-relaxed pt-1">{category.description}</p>
          </div>

          {/* Included Projects List */}
          <div className="pt-4 border-t border-[#161616]/10 space-y-2 mt-auto">
            {items.map((proj, idx) => (
              <div
                key={proj.id}
                className="flex items-center justify-between gap-2 rounded-xl bg-[#f4f0e9]/80 px-3.5 py-2.5 text-xs font-medium text-[#161616]"
              >
                <span className="truncate">
                  <span className="font-bold text-[#b98b6e] mr-2">0{idx + 1}</span>
                  {proj.title}
                </span>
                <span className="text-[11px] text-[#68635d] shrink-0">{proj.techStack[0]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Nova Circular Arrow CTA */}
        <div className="mt-6 pt-4 border-t border-[#161616]/10 flex items-center justify-between text-sm font-semibold text-[#161616]">
          <span>Explore {category.title}</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#161616]/15 bg-[#f4f0e9] text-[#161616] transition-all duration-300 group-hover:border-[#b98b6e] group-hover:bg-[#b98b6e]">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </FadeInView>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = () => {
  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 bg-[#f4f0e9]/55 border-b border-[#ddd4c9]/60"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <EditorialSectionHeader
          index="02"
          tag="Selected Work"
          title="Projects"
          subtitle="Select a track below — Major Projects, Mini Projects, or Internship Task — to inspect all builds and open individual project details."
          rightMeta={`03 Tracks · 0${PROJECTS_DATA.length} Builds`}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PROJECT_CATEGORIES.map((category, idx) => (
            <CategoryColumnCard key={category.tier} category={category} delayIndex={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
