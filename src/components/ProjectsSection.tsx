import { useState } from 'react';
import { ArrowUpRight, Github, Layers, Maximize2 } from 'lucide-react';
import { PORTFOLIO_CONTENT, type Language, type ProjectItem } from '../data/portfolio';
import Gsap3DCard from './Gsap3DCard';
import GsapRevealText from './GsapRevealText';

interface ProjectsSectionProps {
  language: Language;
  onSelectProject: (project: ProjectItem) => void;
}

export default function ProjectsSection({ language, onSelectProject }: ProjectsSectionProps) {
  const { projectsSection } = PORTFOLIO_CONTENT[language];
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="projects"
      className="relative z-10 py-16 sm:py-20 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-purple-700 dark:text-purple-300">
            {projectsSection.kicker}
          </p>
          <GsapRevealText
            as="h2"
            text={projectsSection.heading}
            className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white text-balance"
          />
        </div>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-md">
          {projectsSection.subtitle}
        </p>
      </div>

      {/* Luxury 2-Column Desktop / 1-Column Mobile Glass Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {projectsSection.items.map((project, index) => {
          const isFeatured = index === 0;
          const imgFailed = failedImages[project.id];

          return (
            <Gsap3DCard
              as="article"
              key={project.id}
              revealDelay={index * 0.08}
              maxTilt={isFeatured ? 4 : 6.5}
              hoverScale={1.012}
              hoverLift={-5}
              className={`glass-card glass-spotlight rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-purple-400/60 dark:hover:border-purple-400/35 transition-colors duration-200 ${
                isFeatured ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
              }`}
            >
              {/* Clickable Preview Image Container */}
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`${projectsSection.expandPreview}: ${project.title}`}
                className={`relative block w-full overflow-hidden bg-slate-900 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-purple-500 ${
                  isFeatured ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-full' : 'aspect-[16/10]'
                }`}
              >
                {!imgFailed ? (
                  <img
                    src={project.image}
                    alt={`Preview of ${project.title}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full min-h-[220px] bg-gradient-to-br from-[#170e33] via-[#0d081c] to-[#06040c] flex flex-col items-center justify-center p-6 text-center">
                    <Layers className="w-10 h-10 text-purple-400 mb-3" />
                    <p className="font-display text-base font-semibold text-white">
                      {project.title}
                    </p>
                  </div>
                )}

                {/* Contrast Scrim & Zoom Indicator */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 group-hover:opacity-65 transition-opacity" />

                <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-black/70 backdrop-blur-md border border-white/20 text-xs font-medium text-white group-hover:bg-purple-600/90 group-hover:border-purple-300/50 transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{projectsSection.expandPreview}</span>
                </span>
              </button>

              {/* Card Body Content */}
              <div
                className={`relative z-10 p-6 sm:p-8 flex flex-col justify-between ${
                  isFeatured ? 'lg:col-span-5' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-purple-700 dark:text-purple-300 mb-2">
                    <span className="font-medium">{project.category}</span>
                    {project.client.trim() && (
                      <>
                        <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
                        <span className="text-slate-500 dark:text-slate-400">{project.client}</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug text-balance">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-purple-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-purple-700 dark:text-purple-200">
                    {project.techStack.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2.5">
                        <span>{tech}</span>
                        {idx < project.techStack.length - 1 && (
                          <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">·</span>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${projectsSection.githubBtn}: ${project.title}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-600 dark:bg-white/[0.06] dark:hover:bg-purple-600 border border-purple-200/80 dark:border-white/15 hover:border-purple-500 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:text-white transition-all whitespace-nowrap shrink-0"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>{projectsSection.githubBtn}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-white hover:text-purple-700 dark:hover:text-purple-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>{projectsSection.detailsBtn}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </Gsap3DCard>
          );
        })}
      </div>
    </section>
  );
}
