import React from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { AchievementHighlight } from '../components/sections/AchievementHighlight';
import { AboutSection } from '../components/sections/AboutSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { OpenSourceSection } from '../components/sections/OpenSourceSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { ContactSection } from '../components/sections/ContactSection';
import { SectionRail } from '../components/layout/SectionRail';

export const HomePage: React.FC = () => {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <SectionRail />
      <HeroSection onExploreClick={scrollToProjects} />
      <AchievementHighlight />
      <AboutSection />
      <ProjectsSection showAllLink />
      <ExperienceSection />
      <OpenSourceSection />
      <SkillsSection />
      <ContactSection />
    </div>
  );
};
