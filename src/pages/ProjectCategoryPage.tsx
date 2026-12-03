import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types/portfolio';
import { PROJECT_CATEGORIES } from '../components/sections/ProjectsSection';
import { ProjectSchematic } from '../components/sections/ProjectSchematic';
import { EASE_EDITORIAL, FadeInView, RevealMask } from '../components/motion/MotionPrimitives';

const CategoryProjectCard: React.FC<{
  project: ProjectItem;
  categorySlug: string;
  reversed: boolean;
}> = ({ project, categorySlug, reversed }) => {
  const [hovered, setHovered] = useState(false);
  const prefersReduced = useReducedMotion();
  const detailPath = `/projects/${categorySlug}/${project.slug}`;

  return (
    <FadeInView>
      <article
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative rounded-[1.5rem] border border-[#161616]/10 bg-[#fffdf9] shadow-[0_14px_40px_-24px_rgba(22,22,22,0.22)] transition-all duration-300 hover:border-[#b98b6e] overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div
            className={`lg:col-span-5 p-4 sm:p-6 ${reversed ? 'lg:order-2' : ''}`}
          >
            <Link to={detailPath} data-cursor="DETAILS" className="block h-full">
              <ProjectSchematic
                type={project.schematicType}
                index={project.index}
                hovered={hovered}
              />
            </Link>
          </div>

          <div
            className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 ${
              reversed ? 'lg:order-1' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#161616]/10">
                <div className="flex items-center gap-3">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-[#b98b6e] leading-none">
                    {project.index}
                  </span>
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#68635d]">
                    {project.category}
                  </span>
                </div>
                <span className="rounded-full bg-[#f4f0e9] border border-[#161616]/10 px-3 py-1 text-[11px] font-semibold uppercase text-[#161616]">
                  {project.status}
                </span>
              </div>

              <div className="mt-6 space-y-2.5">
                <Link to={detailPath} data-cursor="DETAILS" className="block">
                  <motion.h2
                    animate={prefersReduced ? undefined : { x: hovered ? 4 : 0 }}
                    transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                    className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#161616] group-hover:text-[#b98b6e] transition-colors"
                  >
                    {project.title}
                  </motion.h2>
                </Link>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#68635d]">
                  {project.subtitle}
                </p>
                <p className="text-sm sm:text-base text-[#161616]/75 leading-relaxed pt-1">
                  {project.shortDescription}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#161616]/10 bg-[#f4f0e9] px-3 py-1 text-xs font-medium text-[#161616]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-[#161616]/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="CODE"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#161616] hover:text-[#b98b6e] transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="LIVE"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#68635d] hover:text-[#b98b6e] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Live Demo</span>
                </a>
              </div>

              <Link
                to={detailPath}
                data-cursor="DETAILS"
                className="inline-flex items-center gap-2 rounded-full bg-[#161616] text-[#fffdf9] px-5 py-2.5 text-xs font-semibold hover:bg-[#b98b6e] hover:text-[#161616] transition-colors"
              >
                <span>View Details</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </FadeInView>
  );
};

export const ProjectCategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const activeCategory =
    PROJECT_CATEGORIES.find((c) => c.routeSlug === category) || PROJECT_CATEGORIES[0];

  const projects = PROJECTS_DATA.filter((p) => p.tier === activeCategory.tier);

  return (
    <div className="pt-28 pb-24 bg-[#fffdf9]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ddd4c9] pb-4">
          <Link
            to="/projects"
            data-cursor="BACK"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#68635d] hover:text-[#b98b6e] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Project Tracks</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = cat.routeSlug === activeCategory.routeSlug;
              return (
                <Link
                  key={cat.routeSlug}
                  to={`/projects/${cat.routeSlug}`}
                  data-cursor="SWITCH"
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#161616] text-[#fffdf9]'
                      : 'border border-[#161616]/12 bg-[#f4f0e9] text-[#68635d] hover:text-[#161616] hover:border-[#b98b6e]'
                  }`}
                >
                  {cat.title}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#b98b6e]">
            <span className="h-2 w-2 rounded-full bg-[#b98b6e]" />
            <span>Track {activeCategory.code}</span>
          </div>
          <RevealMask>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.045em] text-[#161616] leading-[1.0]">
              {activeCategory.title}
            </h1>
          </RevealMask>
          <p className="text-base sm:text-lg text-[#68635d] max-w-2xl leading-relaxed">
            {activeCategory.description} Click any project below to inspect its full technical
            architecture, implementation highlights, and live deployment.
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((proj, idx) => (
            <CategoryProjectCard
              key={proj.id}
              project={proj}
              categorySlug={activeCategory.routeSlug}
              reversed={idx % 2 === 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
