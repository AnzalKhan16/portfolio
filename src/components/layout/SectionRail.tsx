import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const HOME_SECTIONS = [
  { id: 'hero', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Floating vertical section-tracking rail visible on desktop Home view.
 */
export const SectionRail: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    HOME_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const yOffset = -72;
    const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Section index"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
    >
      {HOME_SECTIONS.map((sec) => {
        const active = activeId === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollToSection(sec.id)}
            className="group flex items-center gap-2.5 cursor-pointer focus:outline-none"
          >
            <span
              className={`font-sans text-[11px] font-medium tracking-wider uppercase transition-all duration-200 ${
                active
                  ? 'opacity-100 text-[#b98b6e] font-semibold'
                  : 'opacity-0 group-hover:opacity-100 text-[#68635d]'
              }`}
            >
              {sec.label}
            </span>
            <span className="relative flex h-3.5 w-3.5 items-center justify-center">
              {active && (
                <motion.span
                  layoutId="section-rail-dot"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full border border-[#b98b6e]"
                />
              )}
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  active ? 'bg-[#b98b6e]' : 'bg-[#ddd4c9] group-hover:bg-[#161616]'
                }`}
              />
            </span>
          </button>
        );
      })}
    </aside>
  );
};
