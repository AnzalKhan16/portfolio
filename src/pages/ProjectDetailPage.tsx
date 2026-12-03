import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { PROJECT_CATEGORIES } from '../components/sections/ProjectsSection';
import { ProjectSchematic } from '../components/sections/ProjectSchematic';
import { FadeInView, MagneticWrapper, RevealMask } from '../components/motion/MotionPrimitives';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ category?: string; slug: string }>();
  const projectIndex = PROJECTS_DATA.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS_DATA[projectIndex] : PROJECTS_DATA[0];

  const categoryMeta =
    PROJECT_CATEGORIES.find((c) => c.tier === project.tier) || PROJECT_CATEGORIES[0];

  const sameCategoryProjects = PROJECTS_DATA.filter((p) => p.tier === project.tier);
  const posInCategory = sameCategoryProjects.findIndex((p) => p.id === project.id);
  const nextProject =
    sameCategoryProjects.length > 1
      ? sameCategoryProjects[(posInCategory + 1) % sameCategoryProjects.length]
      : PROJECTS_DATA[(Math.max(0, projectIndex) + 1) % PROJECTS_DATA.length];

  const nextCategoryMeta =
    PROJECT_CATEGORIES.find((c) => c.tier === nextProject.tier) || PROJECT_CATEGORIES[0];

  return (
    <div className="pt-28 pb-24 bg-[#fffdf9]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ddd4c9] pb-4 text-xs font-semibold uppercase tracking-wider">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={`/projects/${categoryMeta.routeSlug}`}
              data-cursor="BACK"
              className="inline-flex items-center gap-2 text-[#68635d] hover:text-[#b98b6e] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to {categoryMeta.title}</span>
            </Link>
            <span className="text-[#ddd4c9]">/</span>
            <Link to="/projects" className="text-[#68635d] hover:text-[#161616] transition-colors">
              All Tracks
            </Link>
          </div>
          <span className="rounded-full bg-[#f4f0e9] px-3 py-1 text-[#b98b6e]">
            Project {project.index}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b98b6e]">
              {project.category} · {project.year}
            </div>
            <RevealMask>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.045em] text-[#161616] leading-[1.0]">
                {project.title}
              </h1>
            </RevealMask>
            <p className="text-lg text-[#68635d] max-w-2xl">{project.subtitle}</p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <MagneticWrapper strength={0.18}>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="CODE"
                className="inline-flex items-center gap-2 rounded-full bg-[#161616] text-[#fffdf9] px-6 py-3 text-xs font-semibold hover:bg-[#b98b6e] hover:text-[#161616] transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>Repository</span>
              </a>
            </MagneticWrapper>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="LIVE"
              className="inline-flex items-center gap-2 rounded-full border border-[#161616]/20 bg-[#fffdf9] px-6 py-3 text-xs font-semibold text-[#161616] hover:border-[#b98b6e] hover:bg-[#f4f0e9] transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Live Deployment</span>
            </a>
          </div>
        </div>

        <FadeInView>
          <div className="h-[300px] sm:h-[380px]">
            <ProjectSchematic type={project.schematicType} index={project.index} hovered />
          </div>
        </FadeInView>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#b98b6e]">
              <Layers className="h-4 w-4" />
              <span>Overview &amp; Architecture</span>
            </div>
            <p className="text-base sm:text-lg text-[#161616]/90 leading-relaxed font-medium">
              {project.shortDescription}
            </p>
            <p className="text-base text-[#68635d] leading-relaxed">
              {project.architectureOverview}
            </p>

            <div className="border-t border-[#ddd4c9] pt-6 space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#68635d]">
                Implementation Highlights
              </h2>
              <ul className="space-y-3">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-[#161616]">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full shrink-0 bg-[#b98b6e]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[1.5rem] border border-[#161616]/10 bg-[#f4f0e9]/75 p-6 space-y-5">
              <div className="text-xs font-semibold uppercase tracking-widest text-[#68635d] pb-3 border-b border-[#161616]/10">
                Specification Sheet
              </div>
              {project.metricsPlaceholder.map((metric) => (
                <div key={metric.label} className="flex items-center justify-between text-xs">
                  <span className="text-[#68635d] font-medium">{metric.label}</span>
                  <span className="text-[#161616] font-semibold">{metric.value}</span>
                </div>
              ))}
              <div className="pt-4 border-t border-[#161616]/10">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#68635d] mb-3">
                  Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#161616]/10 bg-[#fffdf9] px-3 py-1 text-xs font-medium text-[#161616]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#ddd4c9] pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs font-semibold uppercase tracking-widest text-[#68635d]">
            Next Project · {nextProject.index}
          </div>
          <Link
            to={`/projects/${nextCategoryMeta.routeSlug}/${nextProject.slug}`}
            data-cursor="NEXT"
            className="group inline-flex items-center gap-3 font-display text-2xl sm:text-3xl font-bold text-[#161616] hover:text-[#b98b6e] transition-colors"
          >
            <span>{nextProject.title}</span>
            <ArrowUpRight className="h-6 w-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};
