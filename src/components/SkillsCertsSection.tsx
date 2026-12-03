import { useState, type ReactNode } from 'react';
import {
  Award,
  Box,
  Code2,
  Cpu,
  Database,
  Figma,
  FileCode2,
  Film,
  GitBranch,
  Globe,
  Maximize2,
  Scissors,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  PORTFOLIO_CONTENT,
  TECHNICAL_SKILLS,
  TOOL_PLATFORMS,
  type CertificateItem,
  type Language,
  type TechItem,
} from '../data/portfolio';
import Gsap3DCard from './Gsap3DCard';
import GsapRevealText from './GsapRevealText';

interface SkillsCertsSectionProps {
  language: Language;
  onSelectCertificate: (cert: CertificateItem) => void;
}

function getTechIcon(name: string): ReactNode {
  const key = name.toLowerCase();
  if (key.includes('next')) return <Globe className="w-4 h-4" />;
  if (key.includes('laravel')) return <Server className="w-4 h-4" />;
  if (key.includes('postgres') || key.includes('mysql') || key.includes('supabase'))
    return <Database className="w-4 h-4" />;
  if (key.includes('javascript') || key.includes('php') || key.includes('python'))
    return <FileCode2 className="w-4 h-4" />;
  if (key.includes('visual studio')) return <Terminal className="w-4 h-4" />;
  if (key.includes('git')) return <GitBranch className="w-4 h-4" />;
  if (key.includes('docker')) return <Box className="w-4 h-4" />;
  if (key.includes('figma')) return <Figma className="w-4 h-4" />;
  if (key.includes('premiere')) return <Film className="w-4 h-4" />;
  if (key.includes('capcut')) return <Scissors className="w-4 h-4" />;
  return <Code2 className="w-4 h-4" />;
}

export default function SkillsCertsSection({
  language,
  onSelectCertificate,
}: SkillsCertsSectionProps) {
  const { skillsSection } = PORTFOLIO_CONTENT[language];
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const renderTechCard = (item: TechItem) => (
    <Gsap3DCard
      key={item.name}
      revealOnScroll={false}
      maxTilt={11}
      hoverScale={1.04}
      hoverLift={-4}
      perspective={700}
      className="group relative flex items-center gap-3 px-4 py-3 rounded-2xl bg-purple-50/70 hover:bg-purple-100/90 dark:bg-white/[0.04] dark:hover:bg-purple-500/15 border border-purple-200/70 dark:border-white/10 hover:border-purple-400/70 dark:hover:border-purple-400/45 transition-colors duration-200 hover:shadow-[0_10px_28px_-4px_rgba(124,58,237,0.28)] dark:hover:shadow-[0_0_26px_-4px_rgba(168,85,247,0.45)]"
    >
      <span className="w-8 h-8 rounded-xl bg-white dark:bg-white/[0.06] group-hover:bg-purple-600 dark:group-hover:bg-purple-500/25 border border-purple-200/70 dark:border-white/10 flex items-center justify-center text-purple-700 dark:text-purple-300 group-hover:text-white transition-colors shrink-0">
        {getTechIcon(item.name)}
      </span>
      <span className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-purple-950 dark:group-hover:text-white whitespace-nowrap">
        {item.name}
      </span>
    </Gsap3DCard>
  );

  return (
    <section
      id="skills-achievements"
      className="relative z-10 py-16 sm:py-20 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      {/* Section Heading */}
      <div className="mb-10">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-purple-700 dark:text-purple-300">
          {skillsSection.kicker}
        </p>
        <GsapRevealText
          as="h2"
          text={skillsSection.heading}
          className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white text-balance"
        />
      </div>

      {/* Sub-Section 1: Tech Stack (Technical Skills & Tools Only) */}
      <Gsap3DCard
        maxTilt={2.2}
        hoverScale={1.003}
        hoverLift={-2}
        className="glass-card glass-spotlight rounded-3xl p-6 sm:p-9 mb-10"
      >
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Technical Skills */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-500/15 border border-purple-300/70 dark:border-purple-400/30 flex items-center justify-center text-purple-700 dark:text-purple-300">
                <Cpu className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {skillsSection.techTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {skillsSection.techSubtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {TECHNICAL_SKILLS.map(renderTechCard)}
            </div>
          </div>

          {/* Tools & Platforms */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-500/15 border border-indigo-300/70 dark:border-indigo-400/30 flex items-center justify-center text-indigo-700 dark:text-indigo-300">
                <Wrench className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {skillsSection.toolsTitle}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {skillsSection.toolsSubtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {TOOL_PLATFORMS.map(renderTechCard)}
            </div>
          </div>
        </div>
      </Gsap3DCard>

      {/* Sub-Section 2: Certifications & Achievements */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <GsapRevealText
              as="h3"
              text={skillsSection.certsTitle}
              className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white"
            />
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {skillsSection.certsSubtitle}
            </p>
          </div>
          <span className="text-xs text-purple-700 dark:text-purple-300 font-medium tabular-nums">
            {skillsSection.certificates.length} {skillsSection.certsCountSuffix}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillsSection.certificates.map((cert, idx) => {
            const imgFailed = failedImages[cert.id];
            return (
              <Gsap3DCard
                as="button"
                key={cert.id}
                type="button"
                revealDelay={idx * 0.07}
                maxTilt={8.5}
                hoverScale={1.02}
                hoverLift={-6}
                onClick={() => onSelectCertificate(cert)}
                aria-label={`${skillsSection.certPreviewBtn}: ${cert.issuer} - ${cert.title}`}
                className="glass-card glass-spotlight rounded-3xl p-4 text-left flex flex-col justify-between group hover:border-purple-400/70 dark:hover:border-purple-400/40 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-purple-500"
              >
                {/* Certificate Image Preview */}
                <div className="relative z-10 w-full">
                  <div className="relative aspect-[4/3] w-full rounded-2xl bg-slate-900 border border-purple-300/70 dark:border-purple-400/25 overflow-hidden">
                    {!imgFailed ? (
                      <img
                        src={cert.image}
                        alt={`${cert.issuer} - ${cert.title}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [cert.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#f3edff] via-[#ebe2fc] to-[#e2d4fb] dark:from-[#160e2f] dark:via-[#0c081a] dark:to-[#070410] p-4 flex flex-col items-center justify-center text-center">
                        <div className="w-9 h-9 rounded-xl bg-white/85 dark:bg-purple-500/20 border border-purple-300 dark:border-purple-400/35 flex items-center justify-center text-purple-700 dark:text-purple-300 mb-2">
                          <Award className="w-4 h-4" />
                        </div>
                        <p className="font-display text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                          {cert.issuer}
                        </p>
                      </div>
                    )}

                    {/* Subtle Contrast Scrim */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                    {/* Hover Zoom Overlay */}
                    <div className="absolute inset-0 bg-purple-950/45 dark:bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-medium shadow-lg">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>{skillsSection.certPreviewBtn}</span>
                      </span>
                    </div>
                  </div>

                  {/* Certificate Metadata */}
                  <div className="mt-4 px-1">
                    <div className="flex items-center gap-2 text-xs text-purple-700 dark:text-purple-300">
                      <span>{cert.date}</span>
                      <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
                      <span className="text-slate-500 dark:text-slate-400 truncate">{cert.category}</span>
                    </div>
                    <h4 className="mt-1.5 font-display text-base font-bold text-slate-900 dark:text-white group-hover:text-purple-700 dark:group-hover:text-purple-200 transition-colors">
                      {cert.issuer}
                    </h4>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                      {cert.subtitle}
                    </p>
                  </div>
                </div>
              </Gsap3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
