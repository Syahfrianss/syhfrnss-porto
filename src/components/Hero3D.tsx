import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowDownRight, GraduationCap, Mail, MapPin, Upload } from 'lucide-react';
import { HERO_IMAGE_PATH, PORTFOLIO_CONTENT, type Language } from '../data/portfolio';
import Gsap3DCard from './Gsap3DCard';
import GsapRevealText from './GsapRevealText';

interface Hero3DProps {
  language: Language;
}

export default function Hero3D({ language }: Hero3DProps) {
  const { hero } = PORTFOLIO_CONTENT[language];
  const stageRef = useRef<HTMLDivElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const kineticRef = useRef<HTMLDivElement>(null);
  const backdropTextRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [customCharacterUrl, setCustomCharacterUrl] = useState<string | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const hasAnimatedKineticMount = useRef(false);

  // Framer Motion smooth cursor tracking values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 110, damping: 20, mass: 0.65 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // 3D Tilt & Parallax transforms
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const parallaxX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const parallaxY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const normX = e.clientX / w - 0.5;
      const normY = e.clientY / h - 0.5;
      mouseX.set(normX);
      mouseY.set(normY);
    };

    const handlePointerLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [mouseX, mouseY]);

  // Smooth GSAP exit -> swap -> enter cycle for kinetic roles
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isTransitioning = false;

    const timer = window.setInterval(() => {
      if (isTransitioning) return;
      const container = kineticRef.current;
      if (!container || prefersReducedMotion) {
        setRoleIndex((prev) => (prev + 1) % hero.kineticRoles.length);
        return;
      }

      isTransitioning = true;
      const ghostChars = container.querySelectorAll('.gsap-ghost-char');
      const mainChars = container.querySelectorAll('.gsap-main-char');

      const exitTl = gsap.timeline({
        onComplete: () => {
          isTransitioning = false;
          setRoleIndex((prev) => (prev + 1) % hero.kineticRoles.length);
        },
      });

      exitTl.to(
        ghostChars,
        {
          yPercent: -55,
          opacity: 0,
          filter: 'blur(5px)',
          duration: 0.42,
          stagger: 0.01,
          ease: 'power2.inOut',
        },
        0
      );

      exitTl.to(
        mainChars,
        {
          yPercent: -65,
          opacity: 0,
          filter: 'blur(6px)',
          duration: 0.44,
          stagger: 0.012,
          ease: 'power2.inOut',
        },
        0.04
      );
    }, 3800);

    return () => window.clearInterval(timer);
  }, [hero.kineticRoles.length]);

  // GSAP character-level smooth entrance whenever roleIndex or language changes
  useLayoutEffect(() => {
    const container = kineticRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const ghostChars = container.querySelectorAll('.gsap-ghost-char');
      const mainChars = container.querySelectorAll('.gsap-main-char');
      const initialDelay = hasAnimatedKineticMount.current ? 0 : 0.22;
      hasAnimatedKineticMount.current = true;

      gsap.fromTo(
        ghostChars,
        { yPercent: 60, opacity: 0, filter: 'blur(6px)' },
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.78,
          delay: initialDelay,
          stagger: 0.018,
          ease: 'expo.out',
          clearProps: 'filter,transform',
        }
      );

      gsap.fromTo(
        mainChars,
        { yPercent: 68, opacity: 0, filter: 'blur(7px)' },
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.85,
          delay: initialDelay + 0.08,
          stagger: 0.02,
          ease: 'expo.out',
          clearProps: 'filter,transform',
        }
      );
    }, kineticRef);

    return () => ctx.revert();
  }, [roleIndex, language]);

  // GSAP subtle fluid entrance for hero subtitle, tagline, and backdrop typography
  useLayoutEffect(() => {
    const heroCopy = heroCopyRef.current;
    const backdrop = backdropTextRef.current;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (heroCopy) {
        gsap.fromTo(
          heroCopy.querySelectorAll('.gsap-hero-fade'),
          { y: 16, opacity: 0, filter: 'blur(5px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.9,
            delay: 0.16,
            stagger: 0.09,
            ease: 'expo.out',
            clearProps: 'filter,transform',
          }
        );
      }

      if (backdrop) {
        gsap.fromTo(
          backdrop.querySelectorAll('.gsap-backdrop-line'),
          { y: 20, scale: 0.97, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.35,
            stagger: 0.16,
            ease: 'expo.out',
            clearProps: 'transform',
          }
        );
      }
    });

    return () => ctx.revert();
  }, [language]);

  useEffect(() => {
    return () => {
      if (customCharacterUrl) {
        URL.revokeObjectURL(customCharacterUrl);
      }
    };
  }, [customCharacterUrl]);

  const handleUploadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCustomCharacterUrl(url);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeCharacterSrc = customCharacterUrl ?? HERO_IMAGE_PATH;
  const activeKinetic = hero.kineticRoles[roleIndex];

  return (
    <section
      id="profile"
      className="relative z-10 pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      {/* Hero Stage with Layered Typography + Interactive 3D Character */}
      <div
        ref={stageRef}
        className="relative min-h-[calc(100svh-7.5rem)] flex flex-col justify-center rounded-3xl py-4"
      >
        {/* Ambient Violet Atmospheric Glows */}
        <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[280px] sm:w-[460px] h-[280px] sm:h-[460px] rounded-full bg-purple-400/20 dark:bg-[#7c3aed]/20 blur-[120px] -z-10" />

        {/* Giant Layered Display Typography Framing Behind/Around the 3D Character */}
        <div
          ref={backdropTextRef}
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-4 sm:top-6 flex flex-col items-center justify-center overflow-hidden z-0"
        >
          <span className="gsap-backdrop-line font-display font-bold uppercase tracking-[-0.04em] leading-[0.88] text-[13vw] sm:text-[10vw] lg:text-[7.2rem] xl:text-[8.2rem] bg-gradient-to-b from-purple-900/15 via-purple-600/10 to-transparent dark:from-white/15 dark:via-purple-300/10 dark:to-transparent bg-clip-text text-transparent">
            FULLSTACK
          </span>
          <span className="gsap-backdrop-line font-display font-bold uppercase tracking-[-0.03em] leading-[0.88] text-[12vw] sm:text-[9.5vw] lg:text-[6.8rem] xl:text-[7.8rem] hero-text-outline -mt-1 sm:-mt-2.5">
            DEVELOPER
          </span>
        </div>

        {/* Main 3-Zone Hero Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_1.08fr_1fr] gap-6 xl:gap-8 items-center">
          {/* Left Column: Identity, GSAP Text Reveal, Role & Primary CTAs */}
          <div ref={heroCopyRef} className="text-center lg:text-left order-2 lg:order-1 min-w-0">
            <div className="gsap-hero-fade inline-flex items-center gap-2 text-xs sm:text-sm text-purple-700 dark:text-purple-300 font-medium mb-2.5">
              <MapPin className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
              <span>{hero.location}</span>
            </div>

            <GsapRevealText
              as="h1"
              immediate
              stagger={0.05}
              text={hero.name}
              className="font-display text-3xl sm:text-4xl lg:text-[2.15rem] xl:text-[2.6rem] font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-white text-balance"
            />

            <p className="gsap-hero-fade mt-2.5 text-sm sm:text-base lg:text-[1.05rem] font-medium bg-gradient-to-r from-purple-700 via-violet-600 to-indigo-600 dark:from-purple-200 dark:via-purple-300 dark:to-indigo-200 bg-clip-text text-transparent">
              {hero.role}
            </p>

            <p className="gsap-hero-fade mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md mx-auto lg:mx-0">
              {hero.tagline}
            </p>

            <div className="gsap-hero-fade mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7c3aed] to-[#a855f7] hover:brightness-110 text-white text-sm font-semibold shadow-[0_12px_32px_-8px_rgba(124,58,237,0.55)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{hero.viewProjectsCta}</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('collaborate')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/80 hover:bg-purple-50 dark:bg-white/[0.05] dark:hover:bg-white/[0.1] border border-purple-200 dark:border-white/15 hover:border-purple-400 text-slate-800 dark:text-slate-100 text-sm font-medium backdrop-blur-xl transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Mail className="w-4 h-4 text-purple-600 dark:text-purple-300" />
                <span>{hero.contactCta}</span>
              </button>
            </div>
          </div>

          {/* Center Column: Balanced Frameless 3D Animated Character with Framer Motion 3D Tilt & Floating */}
          <div className="flex flex-col items-center justify-center order-1 lg:order-2 min-w-0 [perspective:1200px]">
            <motion.div
              style={{
                rotateX,
                rotateY,
                x: parallaxX,
                y: parallaxY,
                transformStyle: 'preserve-3d',
              }}
              className="relative flex items-center justify-center w-full"
            >
              {/* Neon Violet Rim Backlight Behind Character */}
              <motion.div
                style={{ x: glowX, y: glowY }}
                aria-hidden="true"
                className="pointer-events-none absolute w-[220px] h-[220px] sm:w-[290px] sm:h-[290px] lg:w-[330px] lg:h-[330px] rounded-full bg-gradient-to-tr from-purple-400/45 via-fuchsia-300/35 to-indigo-300/30 dark:from-[#7c3aed]/60 dark:via-[#a855f7]/50 dark:to-[#c084fc]/35 blur-[85px] -z-10"
              />

              {/* Continuous Gentle Floating Animation */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative flex items-center justify-center w-full"
              >
                <img
                  src={activeCharacterSrc}
                  alt={`3D Character of ${hero.name}`}
                  referrerPolicy="no-referrer"
                  className="w-full max-w-[250px] sm:max-w-[310px] lg:max-w-[350px] xl:max-w-[390px] max-h-[46vh] lg:max-h-[54vh] h-auto object-contain select-none pointer-events-none [mask-image:linear-gradient(to_bottom,black_68%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_68%,transparent_100%)] drop-shadow-[0_18px_36px_rgba(109,40,217,0.22)] dark:drop-shadow-[0_0_40px_rgba(168,85,247,0.4)]"
                />
              </motion.div>
            </motion.div>

            {/* Subtle Custom 3D Avatar Photo Switcher */}
            <div className="relative z-20 mt-1 flex items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleUploadChange}
                className="hidden"
                aria-label={hero.uploadPhoto}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/75 hover:bg-purple-100/80 dark:bg-white/[0.05] dark:hover:bg-purple-500/20 border border-purple-200/80 dark:border-white/10 text-xs text-slate-700 dark:text-slate-300 hover:text-purple-950 dark:hover:text-white backdrop-blur-md transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-purple-600 dark:text-purple-300" />
                <span>{customCharacterUrl ? hero.changePhoto : hero.uploadPhoto}</span>
              </button>
              {customCharacterUrl && (
                <button
                  type="button"
                  onClick={() => setCustomCharacterUrl(null)}
                  className="text-xs text-purple-700 dark:text-purple-300 hover:text-purple-950 dark:hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  {hero.resetPhoto}
                </button>
              )}
            </div>
          </div>

          {/* Right Column: GSAP Kinetic Role Text Animation + Glass Highlight Card */}
          <div className="order-3 text-center lg:text-right flex flex-col items-center lg:items-end min-w-0">
            {/* GSAP Animated Cycling Layered Role Text */}
            <div className="relative select-none mb-5 w-full flex flex-col items-center lg:items-end">
              <p className="font-display text-base sm:text-lg text-purple-700 dark:text-purple-300/95 font-medium mb-1">
                {hero.modernPrefix}
              </p>

              <div
                ref={kineticRef}
                className="relative min-h-[68px] sm:min-h-[82px] flex flex-col items-center lg:items-end justify-center w-full overflow-hidden"
              >
                <div className="overflow-hidden pb-[0.06em] -mb-[0.06em]">
                  <span className="block font-display text-[clamp(1.3rem,2.1vw,2.05rem)] font-bold uppercase tracking-tight leading-none whitespace-nowrap kinetic-text-outline">
                    {activeKinetic.ghost.split('').map((ch, idx) => (
                      <span
                        key={`${roleIndex}-g-${idx}`}
                        className="gsap-ghost-char inline-block will-change-transform"
                      >
                        {ch === ' ' ? '\u00A0' : ch}
                      </span>
                    ))}
                  </span>
                </div>
                <div className="overflow-hidden -mt-2 sm:-mt-3 pb-[0.08em] -mb-[0.08em]">
                  <span className="block font-display text-[clamp(1.35rem,2.2vw,2.15rem)] font-bold uppercase tracking-tight leading-tight whitespace-nowrap text-slate-900 dark:text-white drop-shadow-[0_4px_18px_rgba(124,58,237,0.18)] dark:drop-shadow-[0_0_24px_rgba(168,85,247,0.48)]">
                    {activeKinetic.main.split('').map((ch, idx) => (
                      <span
                        key={`${roleIndex}-m-${idx}`}
                        className="gsap-main-char inline-block will-change-transform"
                      >
                        {ch === ' ' ? '\u00A0' : ch}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
            </div>

            <Gsap3DCard
              immediateReveal
              revealDelay={0.25}
              maxTilt={7}
              hoverScale={1.02}
              hoverLift={-5}
              className="glass-card glass-spotlight rounded-2xl p-5 space-y-3.5 w-full max-w-[290px] text-left"
            >
              <div className="relative z-10">
                <p className="text-xs font-medium text-purple-700 dark:text-purple-300">
                  {hero.statsHeading}
                </p>
                <p className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                  3.74 <span className="text-sm font-normal text-slate-500 dark:text-slate-400">/ 4.00</span>
                </p>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                  {hero.statsDegree}
                </p>
              </div>

              <div className="relative z-10 h-px bg-purple-200/70 dark:bg-white/10" />

              <div className="relative z-10 grid grid-cols-2 gap-4">
                <div>
                  <p className="font-display text-lg font-bold text-slate-900 dark:text-white tabular-nums">4</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{hero.statsRolesLabel}</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-purple-700 dark:text-purple-300 tabular-nums">3+</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{hero.statsProjectsLabel}</p>
                </div>
              </div>
            </Gsap3DCard>
          </div>
        </div>
      </div>

      {/* About Me & Education Glass Cards */}
      <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* About Me */}
        <Gsap3DCard
          maxTilt={4.5}
          hoverScale={1.008}
          hoverLift={-4}
          className="lg:col-span-7 glass-card glass-spotlight rounded-3xl p-7 sm:p-9 flex flex-col justify-between"
        >
          <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-stretch gap-6 sm:gap-7">
            {/* Profile Photo */}
            <div className="relative w-44 sm:w-[175px] xl:w-[190px] aspect-[3/4] shrink-0 rounded-2xl overflow-hidden border border-purple-300/70 dark:border-purple-400/25 shadow-[0_14px_32px_-10px_rgba(124,58,237,0.28)] dark:shadow-[0_14px_34px_-10px_rgba(0,0,0,0.65)] bg-purple-100/60 dark:bg-white/[0.04]">
              <img
                src="/assets/aistudio/me_916f2d5f.jpeg"
                alt={hero.name}
                className="w-full h-full object-cover object-[50%_22%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-purple-950/35 via-transparent to-transparent ring-1 ring-inset ring-white/25 dark:ring-white/10 rounded-2xl"
              />
            </div>

            {/* Bio Content */}
            <div className="flex-1 min-w-0 text-center sm:text-left flex flex-col justify-center">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-purple-700 dark:text-purple-300">
                {hero.aboutLabel}
              </p>
              <GsapRevealText
                as="h2"
                text={hero.aboutHeading}
                className="mt-2 font-display text-2xl sm:text-[1.65rem] xl:text-3xl font-bold text-slate-900 dark:text-white leading-snug text-balance"
              />
              <p className="mt-3.5 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {hero.aboutText}
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-7 pt-5 border-t border-purple-200/70 dark:border-white/10 flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 text-xs text-slate-600 dark:text-slate-300">
            {hero.aboutPillars.map((pillar, idx) => (
              <span key={pillar} className="inline-flex items-center gap-5">
                <span>{pillar}</span>
                {idx < hero.aboutPillars.length - 1 && (
                  <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
                )}
              </span>
            ))}
          </div>
        </Gsap3DCard>

        {/* Education Card */}
        <Gsap3DCard
          maxTilt={5.5}
          hoverScale={1.01}
          hoverLift={-4}
          revealDelay={0.1}
          className="lg:col-span-5 glass-card glass-spotlight rounded-3xl p-7 sm:p-9 flex flex-col justify-between"
        >
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-500/15 border border-purple-300/70 dark:border-purple-400/30 flex items-center justify-center text-purple-700 dark:text-purple-300 shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-purple-700 dark:text-purple-300 font-medium">
                  {hero.educationSubtitle}
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {hero.educationHeading}
                </h3>
              </div>
            </div>

            <div className="space-y-6">
              {hero.education.map((edu, index) => (
                <div
                  key={edu.id}
                  className={index > 0 ? 'pt-6 border-t border-purple-200/70 dark:border-white/10' : ''}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-purple-700 dark:text-purple-300">
                    <span className="tabular-nums">{edu.period}</span>
                    <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
                    <span className="text-slate-500 dark:text-slate-400">{edu.location}</span>
                  </div>
                  <h4 className="mt-1.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {edu.institution}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                    {edu.degree}
                    {edu.gpa && (
                      <>
                        <span aria-hidden="true" className="mx-2 text-slate-400 dark:text-slate-500">·</span>
                        <span className="text-purple-700 dark:text-purple-200 font-medium tabular-nums">
                          {edu.gpa}
                        </span>
                      </>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Gsap3DCard>
      </div>
    </section>
  );
}
