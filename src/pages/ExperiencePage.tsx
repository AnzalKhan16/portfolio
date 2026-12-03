import React from 'react';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { OpenSourceSection } from '../components/sections/OpenSourceSection';
import { AchievementHighlight } from '../components/sections/AchievementHighlight';

export const ExperiencePage: React.FC = () => {
  return (
    <div className="pt-16">
      <ExperienceSection />
      <OpenSourceSection />
      <AchievementHighlight />
    </div>
  );
};
