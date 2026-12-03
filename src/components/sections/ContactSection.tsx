import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE_CONFIG } from '../../data/portfolioData';
import {
  EASE_EDITORIAL,
  EditorialSectionHeader,
  FadeInView,
  MagneticWrapper,
  RevealMask,
} from '../motion/MotionPrimitives';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE_CONFIG.contact.emailPlaceholder).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.setTimeout(() => {
      setFormState({ name: '', email: '', message: '' });
    }, 300);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-[#fffdf9]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <EditorialSectionHeader
          index="05"
          tag="Contact"
          title="Initiate Collaboration"
          subtitle="Direct channels and interactive inquiry dispatch."
          rightMeta="Open to Collaboration"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Display Statement & Rounded Channel Cards */}
          <div className="lg:col-span-6 space-y-8">
            <RevealMask>
              <h3 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.045em] text-[#161616] leading-[0.98]">
                Let&apos;s build
                <span className="block text-[#b98b6e]">something</span>
                remarkable.
              </h3>
            </RevealMask>

            <FadeInView delay={0.1}>
              <p className="text-base text-[#161616]/70 leading-relaxed max-w-md">
                Open to software engineering roles, open-source collaborations, and creative
                technical builds.
              </p>
            </FadeInView>

            <div className="space-y-3 pt-2">
              {/* Email */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#161616]/10 bg-[#f4f0e9]/65 p-4 transition-colors hover:border-[#b98b6e]">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fffdf9] border border-[#161616]/10 text-[#b98b6e]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-[#68635d]">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE_CONFIG.contact.emailPlaceholder}`}
                      className="text-sm font-medium text-[#161616] hover:text-[#b98b6e] transition-colors"
                    >
                      {PROFILE_CONFIG.contact.emailPlaceholder}
                    </a>
                  </div>
                </div>

                <MagneticWrapper strength={0.18}>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    data-cursor="COPY"
                    className="inline-flex items-center gap-2 rounded-full border border-[#161616]/15 bg-[#fffdf9] px-4 py-2 text-xs font-semibold text-[#161616] hover:bg-[#161616] hover:text-[#fffdf9] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#b98b6e]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </MagneticWrapper>
              </div>

              {/* GitHub */}
              <a
                href={PROFILE_CONFIG.contact.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="GITHUB"
                className="group flex items-center justify-between rounded-2xl border border-[#161616]/10 bg-[#f4f0e9]/65 p-4 hover:border-[#b98b6e] hover:bg-[#b98b6e]/10 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fffdf9] border border-[#161616]/10 text-[#161616] group-hover:text-[#b98b6e] transition-colors">
                    <Github className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-[#68635d]">
                      GitHub Profile
                    </div>
                    <div className="text-sm font-medium text-[#161616]">
                      {PROFILE_CONFIG.contact.githubHandle}
                    </div>
                  </div>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fffdf9] text-[#68635d] group-hover:bg-[#b98b6e] group-hover:text-[#161616] transition-colors">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>

              {/* LinkedIn */}
              <a
                href={PROFILE_CONFIG.contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="LINKEDIN"
                className="group flex items-center justify-between rounded-2xl border border-[#161616]/10 bg-[#f4f0e9]/65 p-4 hover:border-[#b98b6e] hover:bg-[#b98b6e]/10 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fffdf9] border border-[#161616]/10 text-[#161616] group-hover:text-[#b98b6e] transition-colors">
                    <Linkedin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-[#68635d]">
                      LinkedIn Profile
                    </div>
                    <div className="text-sm font-medium text-[#161616]">
                      {PROFILE_CONFIG.contact.linkedinLabel}
                    </div>
                  </div>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fffdf9] text-[#68635d] group-hover:bg-[#b98b6e] group-hover:text-[#161616] transition-colors">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </div>
          </div>

          {/* Right: Nova Rounded Inquiry Card */}
          <FadeInView delay={0.14} className="lg:col-span-6">
            <div className="rounded-[1.5rem] border border-[#161616]/10 bg-[#f4f0e9]/70 p-6 sm:p-8 shadow-[0_14px_40px_-24px_rgba(22,22,22,0.2)]">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#161616]/10 text-xs font-semibold uppercase tracking-widest text-[#68635d]">
                <span className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#b98b6e]" />
                  <span>Send a Message</span>
                </span>
                <span>Demo Mode</span>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#b98b6e] bg-[#b98b6e]/15 text-[#b98b6e]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-[#161616]">
                    Message Queued [Placeholder]
                  </h4>
                  <p className="text-sm text-[#68635d] max-w-sm mx-auto">
                    This form demonstrates the interactive state transition. Connect a backend
                    endpoint or email service when finalizing deployment.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 rounded-full border border-[#161616]/20 bg-[#fffdf9] px-6 py-2.5 text-xs font-semibold text-[#161616] hover:border-[#b98b6e] transition-colors cursor-pointer"
                  >
                    Send Another Note
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#68635d] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-[#161616]/12 bg-[#fffdf9] px-4 py-3 text-sm text-[#161616] placeholder:text-[#68635d]/60 focus:border-[#b98b6e] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#68635d] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#161616]/12 bg-[#fffdf9] px-4 py-3 text-sm text-[#161616] placeholder:text-[#68635d]/60 focus:border-[#b98b6e] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#68635d] mb-2"
                    >
                      Project or Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Share details about your project, team, or open-source collaboration..."
                      className="w-full rounded-xl border border-[#161616]/12 bg-[#fffdf9] px-4 py-3 text-sm text-[#161616] placeholder:text-[#68635d]/60 focus:border-[#b98b6e] focus:outline-none transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <MagneticWrapper strength={0.15} className="w-full sm:w-auto">
                      <button
                        type="submit"
                        data-cursor="SEND"
                        className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-[#161616] text-[#fffdf9] px-8 py-3.5 text-sm font-semibold hover:bg-[#b98b6e] hover:text-[#161616] transition-colors cursor-pointer"
                      >
                        <span className="nova-btn-text-wrap">
                          <span className="nova-btn-text-default">Send Message</span>
                          <span className="nova-btn-text-hover" aria-hidden="true">
                            Send Message
                          </span>
                        </span>
                        <Send className="h-4 w-4" />
                      </button>
                    </MagneticWrapper>
                  </div>
                </form>
              )}
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
};
