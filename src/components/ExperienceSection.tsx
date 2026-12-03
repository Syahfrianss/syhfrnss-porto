import { useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import { PORTFOLIO_CONTENT, type ExperienceItem, type Language } from '../data/portfolio';
import Gsap3DCard from './Gsap3DCard';
import GsapRevealText from './GsapRevealText';

type FilterType = 'all' | ExperienceItem['category'];

interface ExperienceSectionProps {
  language: Language;
}

export default function ExperienceSection({ language }: ExperienceSectionProps) {
  const { experienceSection } = PORTFOLIO_CONTENT[language];
  const [filter, setFilter] = useState<FilterType>('all');
  const [expandedId, setExpandedId] = useState<string>(experienceSection.items[0].id);

  const visibleExperiences =
    filter === 'all'
      ? experienceSection.items
      : experienceSection.items.filter((item) => item.category === filter);

  return (
    <section
      id="experience"
      className="relative z-10 py-16 sm:py-20 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      {/* Section Header + Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-purple-700 dark:text-purple-300">
            {experienceSection.kicker}
          </p>
          <GsapRevealText
            as="h2"
            text={experienceSection.heading}
            className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white text-balance"
          />
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl">
            {experienceSection.subtitle}
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter experience"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-white/75 dark:bg-white/[0.03] border border-purple-200/70 dark:border-white/10 backdrop-blur-xl self-start"
        >
          {experienceSection.filters.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(opt.id);
                  const nextList =
                    opt.id === 'all'
                      ? experienceSection.items
                      : experienceSection.items.filter((e) => e.category === opt.id);
                  if (nextList.length > 0) {
                    setExpandedId(nextList[0].id);
                  }
                }}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-purple-600 text-white shadow-[0_0_20px_rgba(124,58,237,0.35)]'
                    : 'text-slate-600 dark:text-slate-300 hover:text-purple-900 dark:hover:text-white hover:bg-purple-50 dark:hover:bg-white/[0.06]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Glass Timeline */}
      <div className="relative pl-0 md:pl-8">
        {/* Vertical Timeline Spine on Desktop */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-3 top-4 bottom-4 w-px bg-gradient-to-b from-purple-500/70 via-purple-400/30 to-transparent"
        />

        <div className="space-y-6">
          {visibleExperiences.map((exp, idx) => {
            const isExpanded = expandedId === exp.id;
            return (
              <div key={exp.id} className="relative">
                {/* Timeline Node Dot on Desktop */}
                <span
                  aria-hidden="true"
                  className="hidden md:flex absolute -left-[29px] top-9 z-20 w-5 h-5 rounded-full bg-[#f6f3fc] dark:bg-[#06040c] border-2 border-purple-500 dark:border-purple-400 items-center justify-center shadow-[0_0_14px_rgba(168,85,247,0.45)]"
                >
                  <span className="w-2 h-2 rounded-full bg-purple-600 dark:bg-purple-300" />
                </span>

                <Gsap3DCard
                  as="article"
                  immediateReveal={filter !== 'all'}
                  revealDelay={idx * 0.08}
                  maxTilt={4.5}
                  hoverScale={1.008}
                  hoverLift={-3}
                  className="relative glass-card glass-spotlight rounded-3xl p-6 sm:p-8 transition-colors duration-200 hover:border-purple-400/50 dark:hover:border-purple-400/30"
                >
                  <div className="relative z-10">
                    {/* Top Header Row — Clickable to Expand/Collapse */}
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? '' : exp.id)}
                      aria-expanded={isExpanded}
                      className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer group"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-purple-700 dark:text-purple-300 mb-1.5">
                          <span className="tabular-nums font-medium">{exp.period}</span>
                          <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
                          <span className="text-slate-500 dark:text-slate-400">{exp.location}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-purple-700 dark:group-hover:text-purple-200 transition-colors">
                          {exp.company}
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-purple-700 dark:text-purple-200/90">
                          <Briefcase className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
                          <span>{exp.role}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                        <span className="text-xs text-slate-500 dark:text-slate-400 group-hover:text-purple-700 dark:group-hover:text-purple-200 transition-colors">
                          {isExpanded ? experienceSection.hideDetails : experienceSection.showDetails}
                        </span>
                        <span className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-white/[0.05] border border-purple-200/80 dark:border-white/10 group-hover:border-purple-400/60 flex items-center justify-center text-slate-700 dark:text-slate-200 transition-colors">
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </span>
                      </div>
                    </button>

                    {/* Expandable Detail Points */}
                    {isExpanded && (
                      <div className="mt-6 pt-6 border-t border-purple-200/70 dark:border-white/10">
                        <ul className="space-y-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                          {exp.highlights.map((point, pointIdx) => (
                            <li key={pointIdx} className="flex items-start gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-400 shrink-0"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Clean Typographic Tech Tags */}
                        <div className="mt-5 pt-4 border-t border-purple-200/50 dark:border-white/5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-purple-700 dark:text-purple-200/90">
                          {exp.tags.map((tag, tagIdx) => (
                            <span key={tag} className="inline-flex items-center gap-3">
                              <span>{tag}</span>
                              {tagIdx < exp.tags.length - 1 && (
                                <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </Gsap3DCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
