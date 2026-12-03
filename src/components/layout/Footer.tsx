import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE_CONFIG } from '../../data/portfolioData';
import { MagneticWrapper } from '../motion/MotionPrimitives';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden rounded-t-[1.5rem] bg-[#161616] text-[#fffdf9]">
      {/* Subtle warm radial glow matching Nova dark CTA footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[42rem] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(185,139,110,0.45) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20 pb-10 space-y-14">
        {/* Top Nova Centered Hero CTA Block */}
        <div className="mx-auto max-w-4xl text-center space-y-6">
          <p className="flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-[0.16em] text-[#b98b6e]">
            <span className="h-px w-10 bg-[#b98b6e]/70" aria-hidden="true" />
            <span>{PROFILE_CONFIG.availabilityLabel}</span>
            <span className="h-px w-10 bg-[#b98b6e]/70" aria-hidden="true" />
          </p>

          <h2 className="font-display text-[clamp(2.5rem,6.5vw,5rem)] font-bold leading-[0.95] tracking-[-0.055em] text-[#fffdf9]">
            Let&apos;s build together
          </h2>

          <p className="mx-auto max-w-xl text-base sm:text-lg leading-relaxed text-[#fffdf9]/75">
            {PROFILE_CONFIG.heroIntro}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/contact"
              data-cursor="CONNECT"
              className="group inline-flex items-center justify-center rounded-full bg-[#b98b6e] px-7 py-3.5 text-sm font-semibold text-[#161616] transition-colors hover:bg-[#fffdf9] w-full sm:w-auto"
            >
              <span className="nova-btn-text-wrap">
                <span className="nova-btn-text-default">Get in touch</span>
                <span className="nova-btn-text-hover" aria-hidden="true">
                  Get in touch
                </span>
              </span>
            </Link>

            <Link
              to="/projects"
              data-cursor="PROJECTS"
              className="group inline-flex items-center justify-center rounded-full border border-[#fffdf9]/35 bg-white/5 px-7 py-3.5 text-sm font-semibold text-[#fffdf9] transition-colors hover:border-[#b98b6e] hover:text-[#b98b6e] w-full sm:w-auto"
            >
              <span className="nova-btn-text-wrap">
                <span className="nova-btn-text-default">Explore projects</span>
                <span className="nova-btn-text-hover" aria-hidden="true">
                  Explore projects
                </span>
              </span>
            </Link>
          </div>
        </div>

        {/* Middle Row: Channels & Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-white/15 pt-8">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            <a
              href={PROFILE_CONFIG.contact.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#fffdf9]/75 hover:text-[#b98b6e] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PROFILE_CONFIG.contact.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#fffdf9]/75 hover:text-[#b98b6e] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <MagneticWrapper strength={0.18}>
              <button
                type="button"
                onClick={scrollToTop}
                data-cursor="TOP"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold text-[#fffdf9] hover:border-[#b98b6e] hover:text-[#b98b6e] transition-colors cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </MagneticWrapper>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6 text-sm">
            {[
              { label: 'Home', to: '/' },
              { label: 'About', to: '/about' },
              { label: 'Projects', to: '/projects' },
              { label: 'Experience', to: '/experience' },
              { label: 'Contact', to: '/contact' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[#fffdf9]/85 hover:text-[#b98b6e] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#fffdf9]/65 text-center sm:text-left">
          <span>
            © {new Date().getFullYear()} {PROFILE_CONFIG.name} · @{PROFILE_CONFIG.handle}
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b98b6e]" />
            <span>1st Place SVH · Top 200 GSSoC</span>
          </span>
        </div>
      </div>
    </footer>
  );
};
