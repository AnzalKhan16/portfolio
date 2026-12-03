import React from 'react';
import { AboutSection } from '../components/sections/AboutSection';
import { AchievementHighlight } from '../components/sections/AchievementHighlight';
import { SkillsSection } from '../components/sections/SkillsSection';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-16">
      <AboutSection />
      <AchievementHighlight />
      <SkillsSection />
    </div>
  );
};
