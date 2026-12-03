import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { CONTACT_DATA, PORTFOLIO_CONTENT, type Language } from '../data/portfolio';
import Gsap3DCard from './Gsap3DCard';
import GsapRevealText from './GsapRevealText';

interface ContactSectionProps {
  language: Language;
}

export default function ContactSection({ language }: ContactSectionProps) {
  const { hero, contactSection } = PORTFOLIO_CONTENT[language];
  const [copiedToast, setCopiedToast] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_DATA.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedToast(true);
    window.setTimeout(() => setCopiedToast(false), 2600);
  };

  return (
    <section
      id="collaborate"
      className="relative z-10 pt-16 pb-12 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      {/* Large Centered Luxury Glassmorphism Card */}
      <Gsap3DCard
        maxTilt={2.2}
        hoverScale={1.003}
        hoverLift={-2}
        className="relative glass-card glass-spotlight rounded-[2rem] p-6 sm:p-10 lg:p-12 max-w-5xl mx-auto overflow-hidden"
      >
        {/* Subtle Violet Back Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[360px] sm:w-[500px] h-[260px] rounded-full bg-purple-400/20 dark:bg-[#7c3aed]/25 blur-[110px]"
        />

        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-purple-700 dark:text-purple-300">
            {contactSection.kicker}
          </p>
          <GsapRevealText
            as="h2"
            text={contactSection.heading}
            className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white leading-tight text-balance"
          />
          <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {contactSection.descriptionPrefix}
            <strong className="text-slate-900 dark:text-white font-semibold">
              {contactSection.roleOne}
            </strong>
            {', '}
            <strong className="text-slate-900 dark:text-white font-semibold">
              {contactSection.roleTwo}
            </strong>
            {contactSection.descriptionMiddle}
            {contactSection.descriptionSuffix}
          </p>
        </div>

        {/* Interactive 3D Contact Cards Grid */}
        <div className="relative z-10 mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Email Card with Copy Button */}
          <Gsap3DCard
            revealOnScroll={false}
            maxTilt={7}
            hoverScale={1.018}
            hoverLift={-4}
            className="glass-spotlight rounded-2xl bg-white/70 dark:bg-white/[0.04] border border-purple-200/70 dark:border-white/10 hover:border-purple-400/70 dark:hover:border-purple-400/35 p-5 flex items-center justify-between gap-4 transition-colors"
          >
            <div className="relative z-10 flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-purple-100 dark:bg-purple-500/20 border border-purple-300/70 dark:border-purple-400/30 flex items-center justify-center text-purple-700 dark:text-purple-300 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {contactSection.emailLabel}
                </p>
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="block text-sm sm:text-base font-medium text-slate-900 dark:text-white hover:text-purple-700 dark:hover:text-purple-200 truncate"
                >
                  {CONTACT_DATA.email}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="relative z-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 dark:bg-purple-600/25 dark:hover:bg-purple-600/45 border border-purple-600 dark:border-purple-400/35 text-xs font-medium text-white dark:text-purple-100 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {copiedToast ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span>{contactSection.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{contactSection.copyEmailBtn}</span>
                </>
              )}
            </button>
          </Gsap3DCard>

          {/* WhatsApp / Phone */}
          <Gsap3DCard
            as="a"
            revealOnScroll={false}
            maxTilt={7}
            hoverScale={1.018}
            hoverLift={-4}
            href={CONTACT_DATA.whatsappExactUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-spotlight group rounded-2xl bg-white/70 hover:bg-purple-50/90 dark:bg-white/[0.04] dark:hover:bg-purple-500/15 border border-purple-200/70 dark:border-white/10 hover:border-purple-400/70 dark:hover:border-purple-400/35 p-5 flex items-center justify-between gap-4 transition-colors"
          >
            <div className="relative z-10 flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-500/15 border border-emerald-300/80 dark:border-emerald-400/30 flex items-center justify-center text-emerald-700 dark:text-emerald-300 shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {contactSection.phoneLabel}
                </p>
                <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white tabular-nums">
                  {CONTACT_DATA.phoneDisplay}
                </p>
              </div>
            </div>
            <ArrowUpRight className="relative z-10 w-4 h-4 text-slate-400 group-hover:text-purple-700 dark:group-hover:text-purple-200 transition-colors shrink-0" />
          </Gsap3DCard>

          {/* LinkedIn */}
          <Gsap3DCard
            as="a"
            revealOnScroll={false}
            maxTilt={7}
            hoverScale={1.018}
            hoverLift={-4}
            href={CONTACT_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-spotlight group rounded-2xl bg-white/70 hover:bg-purple-50/90 dark:bg-white/[0.04] dark:hover:bg-purple-500/15 border border-purple-200/70 dark:border-white/10 hover:border-purple-400/70 dark:hover:border-purple-400/35 p-5 flex items-center justify-between gap-4 transition-colors"
          >
            <div className="relative z-10 flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-sky-100 dark:bg-sky-500/15 border border-sky-300/80 dark:border-sky-400/30 flex items-center justify-center text-sky-700 dark:text-sky-300 shrink-0">
                <Linkedin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {contactSection.linkedinLabel}
                </p>
                <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white truncate">
                  {CONTACT_DATA.linkedinLabel}
                </p>
              </div>
            </div>
            <ArrowUpRight className="relative z-10 w-4 h-4 text-slate-400 group-hover:text-purple-700 dark:group-hover:text-purple-200 transition-colors shrink-0" />
          </Gsap3DCard>

          {/* GitHub */}
          <Gsap3DCard
            as="a"
            revealOnScroll={false}
            maxTilt={7}
            hoverScale={1.018}
            hoverLift={-4}
            href={CONTACT_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-spotlight group rounded-2xl bg-white/70 hover:bg-purple-50/90 dark:bg-white/[0.04] dark:hover:bg-purple-500/15 border border-purple-200/70 dark:border-white/10 hover:border-purple-400/70 dark:hover:border-purple-400/35 p-5 flex items-center justify-between gap-4 transition-colors"
          >
            <div className="relative z-10 flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-white/[0.08] border border-slate-300/80 dark:border-white/15 flex items-center justify-center text-slate-800 dark:text-slate-200 shrink-0">
                <Github className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {contactSection.githubLabel}
                </p>
                <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-white truncate">
                  {CONTACT_DATA.githubLabel}
                </p>
              </div>
            </div>
            <ArrowUpRight className="relative z-10 w-4 h-4 text-slate-400 group-hover:text-purple-700 dark:group-hover:text-purple-200 transition-colors shrink-0" />
          </Gsap3DCard>
        </div>

        {/* Location Footer Strip Inside Card */}
        <div className="relative z-10 mt-6 pt-5 border-t border-purple-200/70 dark:border-white/10 flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          <MapPin className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
          <span>{contactSection.location}</span>
        </div>
      </Gsap3DCard>

      {/* Minimalist Copyright Footer */}
      <footer className="mt-14 pt-6 border-t border-purple-200/70 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <p>
          © {new Date().getFullYear()} {hero.name}. {contactSection.copyrightSuffix}
        </p>
        <div className="flex items-center gap-6">
          <a
            href={CONTACT_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
          >
            GitHub
          </a>
          <a
            href={CONTACT_DATA.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
          >
            LinkedIn
          </a>
          <a href="#profile" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            {contactSection.backToTop}
          </a>
        </div>
      </footer>

      {/* Toast Notification for Copy Email */}
      {copiedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-white/95 dark:bg-[#120b24]/95 backdrop-blur-xl border border-purple-300 dark:border-purple-400/40 shadow-2xl text-sm font-medium text-slate-900 dark:text-white"
        >
          <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>{contactSection.copiedToast}</span>
        </div>
      )}
    </section>
  );
}
