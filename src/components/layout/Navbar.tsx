import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE_CONFIG } from '../../data/portfolioData';
import { EASE_EDITORIAL } from '../motion/MotionPrimitives';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Experience', path: '/experience' },
  { label: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isRouteActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#fffdf9]/92 backdrop-blur-md border-b border-[#161616]/10 shadow-[0_8px_30px_-22px_rgba(22,22,22,0.22)]'
            : 'bg-[#fffdf9]/80 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex h-16 sm:h-[4.5rem] items-center justify-between gap-4">
            {/* Left: Nova Editorial Brand Wordmark */}
            <Link
              to="/"
              data-cursor="HOME"
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#161616] text-xs font-bold tracking-tight text-[#fffdf9] transition-colors duration-300 group-hover:bg-[#b98b6e] group-hover:text-[#161616]">
                {PROFILE_CONFIG.monogram}
              </span>
              <span className="font-display text-base font-bold tracking-[0.16em] uppercase text-[#161616]">
                {PROFILE_CONFIG.firstName}
              </span>
            </Link>

            {/* Center: Clean Nova Navigation Links */}
            <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
              {NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    data-cursor="OPEN"
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                      active ? 'text-[#161616]' : 'text-[#161616]/65 hover:text-[#161616]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#f4f0e9] border border-[#161616]/10"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-[#b98b6e]" />}
                      <span>{item.label}</span>
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Right: Nova Pill CTA + Mobile Menu Button */}
            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                data-cursor="CONNECT"
                className="group hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[#161616] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#fffdf9] transition-all duration-300 hover:bg-[#b98b6e] hover:text-[#161616]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#b98b6e] transition-colors group-hover:bg-[#161616]" />
                <span className="nova-btn-text-wrap">
                  <span className="nova-btn-text-default">Get in touch</span>
                  <span className="nova-btn-text-hover" aria-hidden="true">
                    Let&apos;s talk
                  </span>
                </span>
              </Link>

              <button
                type="button"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[#161616]/15 bg-[#f4f0e9] text-[#161616] hover:border-[#b98b6e] transition-colors"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Subtle warm scroll progress hairline */}
        <motion.div
          style={{ scaleX, transformOrigin: 'left' }}
          className="h-[2px] w-full bg-[#b98b6e]/75"
        />
      </header>

      {/* Mobile Drawer — Nova Dark Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
            className="fixed inset-x-0 top-16 bottom-0 z-30 bg-[#161616] text-[#fffdf9] p-6 flex flex-col justify-between md:hidden"
          >
            <div className="space-y-1 pt-4">
              <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#b98b6e] pb-4 border-b border-white/10">
                Navigation
              </div>
              {NAV_ITEMS.map((item, idx) => {
                const active = isRouteActive(item.path);
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05, ease: EASE_EDITORIAL }}
                  >
                    <Link
                      to={item.path}
                      className={`flex items-center justify-between py-4 border-b border-white/10 font-display text-2xl font-bold tracking-tight transition-colors ${
                        active ? 'text-[#b98b6e]' : 'text-[#fffdf9] hover:text-[#b98b6e]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-5 w-5" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="space-y-4 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#b98b6e]" />
                <span className="text-xs uppercase tracking-wider text-[#fffdf9]/80">
                  {PROFILE_CONFIG.availabilityLabel}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs text-[#fffdf9]/60">
                <span>{PROFILE_CONFIG.contact.githubHandle}</span>
                <span>{PROFILE_CONFIG.locationLabel}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
