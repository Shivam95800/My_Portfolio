import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Image as ImageIcon, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const previousFocus = document.activeElement;
    closeBtnRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      previousFocus?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card-solid)] p-6 shadow-2xl sm:p-8"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-muted)] transition hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                {project.badge}
              </span>
              <span className="rounded-full border border-[var(--border-subtle)] px-3 py-1 font-mono text-xs text-[var(--text-muted)]">
                {project.year}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              {project.title}
            </h3>

            {/* Screenshot Area (clearly marked placeholder until user adds PNGs) */}
            <div
              className={`mt-5 flex h-44 flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-gradient-to-br ${project.accent} p-6 text-center`}
            >
              <ImageIcon className="h-8 w-8 text-[var(--accent-secondary)] opacity-80" aria-hidden="true" />
              <p className="mt-2 text-xs font-medium text-[var(--text-secondary)]">
                Screenshot Preview Placeholder
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[var(--text-dim)]">
                {project.screenshotPlaceholder}
              </p>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.details}
            </p>

            {project.highlights?.length > 0 && (
              <div className="mt-5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-dim)]">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-[var(--border-subtle)] pt-5">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
              >
                {project.liveLabel ?? 'Live Demo'}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                View Source
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
