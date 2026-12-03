import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Award, Calendar, ExternalLink, Layers, ShieldCheck, X } from 'lucide-react';
import {
  PORTFOLIO_CONTENT,
  type CertificateItem,
  type Language,
  type ProjectItem,
} from '../data/portfolio';

export type ModalPayload =
  | { type: 'project'; item: ProjectItem }
  | { type: 'certificate'; item: CertificateItem }
  | null;

interface ImageModalProps {
  language: Language;
  payload: ModalPayload;
  onClose: () => void;
}

export default function ImageModal({ language, payload, onClose }: ImageModalProps) {
  const { hero, modal } = PORTFOLIO_CONTENT[language];

  useEffect(() => {
    if (!payload) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [payload, onClose]);

  return (
    <AnimatePresence>
      {payload && (
        <motion.div
          key="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={payload.item.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 dark:bg-black/80 backdrop-blur-xl"
        >
          <motion.div
            key="lightbox-panel"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white/95 dark:bg-[#0e091d]/95 border border-purple-200 dark:border-purple-400/25 shadow-[0_30px_90px_rgba(0,0,0,0.45)] dark:shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={modal.closeLabel}
              className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/85 dark:bg-black/60 hover:bg-purple-100 dark:hover:bg-purple-600/40 border border-purple-200 dark:border-white/15 text-slate-800 dark:text-slate-200 hover:text-purple-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {payload.type === 'project' ? (
              <div>
                <div className="relative bg-slate-900 aspect-[16/10] w-full overflow-hidden border-b border-purple-200/70 dark:border-white/10">
                  <img
                    src={payload.item.image}
                    alt={payload.item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-purple-700 dark:text-purple-300 mb-2">
                    <span className="font-medium">{payload.item.category}</span>
                    <span aria-hidden="true" className="text-slate-400 dark:text-slate-500">·</span>
                    <span className="text-slate-600 dark:text-slate-300">{payload.item.client}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
                    {payload.item.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {payload.item.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-purple-200/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700 dark:text-slate-200">
                      <Layers className="w-4 h-4 text-purple-600 dark:text-purple-400 mr-1" />
                      {payload.item.techStack.map((tech, idx) => (
                        <span key={tech} className="inline-flex items-center gap-2">
                          <span>{tech}</span>
                          {idx < payload.item.techStack.length - 1 && (
                            <span aria-hidden="true" className="text-slate-400 dark:text-slate-500">·</span>
                          )}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 dark:bg-white/[0.08] dark:hover:bg-purple-600/35 border border-purple-600 dark:border-white/15 text-xs font-medium text-white transition-colors cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{modal.closeBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 sm:p-10">
                {/* Enlarged Luxury Certificate Plate */}
                <div className="relative rounded-2xl p-6 sm:p-10 bg-gradient-to-br from-[#f6f1ff] via-[#eee5fc] to-[#e4d6fb] dark:from-[#140d29] dark:via-[#0c081a] dark:to-[#080512] border border-purple-300 dark:border-purple-400/35 overflow-hidden shadow-inner">
                  {/* Subtle Corner Ornaments */}
                  <div className="pointer-events-none absolute top-0 right-0 w-64 h-64 rounded-full bg-purple-400/20 dark:bg-purple-600/15 blur-3xl" />
                  <div className="pointer-events-none absolute bottom-0 left-0 w-64 h-64 rounded-full bg-indigo-400/15 dark:bg-indigo-600/10 blur-3xl" />
                  <div className="pointer-events-none absolute inset-3 rounded-xl border border-purple-400/35 dark:border-purple-300/15" />

                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-2xl bg-white/90 dark:bg-purple-500/20 border border-purple-300 dark:border-purple-400/40 flex items-center justify-center text-purple-700 dark:text-purple-300 mb-4">
                      <Award className="w-7 h-7" />
                    </div>

                    <p className="text-xs font-medium tracking-[0.22em] uppercase text-purple-700 dark:text-purple-300">
                      {modal.certHeader}
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                      {payload.item.issuer}
                    </h3>

                    <div className="my-5 h-px w-24 bg-gradient-to-r from-transparent via-purple-500/60 to-transparent" />

                    <p className="text-xs text-slate-500 dark:text-slate-400">{modal.awardedTo}</p>
                    <p className="mt-1 font-display text-xl sm:text-2xl font-semibold text-purple-900 dark:text-purple-100">
                      {hero.name}
                    </p>

                    <h4 className="mt-5 font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-white max-w-xl">
                      {payload.item.title}
                    </h4>
                    <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                      {payload.item.subtitle}
                    </p>

                    <div className="mt-8 w-full max-w-lg pt-5 border-t border-purple-300/70 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-300">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <span>{payload.item.date}</span>
                      </div>
                      <div className="flex items-center gap-2 font-mono text-purple-800 dark:text-purple-200 tabular-nums">
                        <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <span>{payload.item.credentialCode}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
