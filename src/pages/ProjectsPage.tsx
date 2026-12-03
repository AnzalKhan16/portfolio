import React from 'react';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ContactSection } from '../components/sections/ContactSection';

export const ProjectsPage: React.FC = () => {
  return (
    <div className="pt-16">
      <ProjectsSection />
      <ContactSection />
    </div>
  );
};
