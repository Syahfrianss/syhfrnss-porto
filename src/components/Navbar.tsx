import { useEffect, useState } from 'react';
import { Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_CONTENT, type Language } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  language: Language;
  onToggleLanguage: () => void;
}

export default function Navbar({
  theme,
  onToggleTheme,
  language,
  onToggleLanguage,
}: NavbarProps) {
  const content = PORTFOLIO_CONTENT[language];
  const [activeSection, setActiveSection] = useState<string>('profile');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const sectionIds = content.navItems.map((item) => item.id);

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + window.innerHeight * 0.32;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            current = id;
          }
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [content.navItems]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const middleNavItems = content.navItems.slice(0, 4);
  const ctaNavItem = content.navItems[4];
  const isDark = theme === 'dark';

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4">
      <nav
        aria-label={language === 'en' ? 'Main Navigation' : 'Navigasi Utama'}
        className={`max-w-7xl mx-auto rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:items-center gap-4 lg:gap-6 transition-all duration-300 ${
          scrolled
            ? 'bg-white/85 dark:bg-[#0b0718]/85 backdrop-blur-xl border border-purple-200/70 dark:border-white/15 shadow-[0_12px_36px_-10px_rgba(76,29,149,0.16)] dark:shadow-[0_12px_40px_-10px_rgba(0,0,0,0.85)]'
            : 'bg-white/65 dark:bg-white/[0.04] backdrop-blur-xl border border-purple-200/60 dark:border-white/10'
        }`}
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#profile"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('profile');
          }}
          className="justify-self-start font-display text-base sm:text-lg font-bold tracking-wider text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-500 rounded-md"
        >
          Syhfrianss<span className="text-purple-600 dark:text-purple-400">.</span>
        </a>

        {/* Zone 2: Primary Navigation Links (Centered) */}
        <div className="hidden md:flex items-center justify-center justify-self-center gap-5 lg:gap-7">
          {middleNavItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-500 rounded-sm ${
                  isActive
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-purple-700 dark:hover:text-purple-200'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-500 dark:from-purple-400 dark:to-fuchsia-400 transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Zone 3: Language Switcher + Light/Dark Toggle + Primary CTA + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0 justify-self-end">
          {/* Language Toggle (EN / ID) */}
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={
              language === 'en'
                ? 'Switch language to Indonesian'
                : 'Ganti bahasa ke Inggris'
            }
            title={language === 'en' ? 'Switch to Bahasa Indonesia' : 'Ganti ke Bahasa Inggris'}
            className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-xl bg-purple-100/70 hover:bg-purple-200/80 dark:bg-white/[0.06] dark:hover:bg-white/[0.14] border border-purple-200/80 dark:border-white/15 text-xs font-semibold text-purple-900 dark:text-purple-100 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Languages className="w-3.5 h-3.5 text-purple-700 dark:text-purple-300" />
            <span className="tabular-nums">{language === 'en' ? 'EN' : 'ID'}</span>
          </button>

          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-purple-100/70 hover:bg-purple-200/80 dark:bg-white/[0.06] dark:hover:bg-white/[0.14] border border-purple-200/80 dark:border-white/15 text-purple-800 dark:text-purple-200 transition-colors cursor-pointer shrink-0"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={ctaNavItem.href}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(ctaNavItem.id);
            }}
            className={`hidden md:inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 ${
              activeSection === ctaNavItem.id
                ? 'bg-purple-600 text-white shadow-[0_0_24px_rgba(124,58,237,0.45)] border border-purple-400/50'
                : 'bg-purple-600 hover:bg-purple-700 dark:bg-white/[0.08] dark:hover:bg-purple-600/80 text-white border border-purple-600 dark:border-white/15 dark:hover:border-purple-400/50'
            }`}
          >
            {ctaNavItem.label}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl bg-purple-100/70 hover:bg-purple-200/80 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] border border-purple-200/80 dark:border-white/10 text-slate-800 dark:text-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 rounded-2xl bg-white/95 dark:bg-[#0b0718]/95 backdrop-blur-2xl border border-purple-200/70 dark:border-white/15 p-3 shadow-2xl">
          <div className="flex flex-col gap-1">
            {content.navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-purple-600/15 dark:bg-purple-600/25 text-purple-900 dark:text-white border border-purple-400/40 dark:border-purple-400/35'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-white/[0.06] hover:text-purple-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <p className="mt-2 pt-2 border-t border-slate-200 dark:border-white/10 px-4 text-xs text-slate-500 dark:text-slate-400">
            {content.hero.name}
          </p>
        </div>
      )}
    </header>
  );
}
