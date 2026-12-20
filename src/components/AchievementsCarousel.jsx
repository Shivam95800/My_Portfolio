import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight, ExternalLink, FileText, Pause, Play } from 'lucide-react';
import { certificates } from '../data/certificates';

export default function AchievementsCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = certificates.length;
  const next = () => setIndex((i) => (i + 1) % count);
  const prev = () => setIndex((i) => (i - 1 + count) % count);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReduced) return;
    const id = setInterval(next, 4500);
    return () => clearInterval(id);
  }, [paused]);

  const current = certificates[index];

  return (
    <section id="achievements" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
              05 · Achievements &amp; Credentials
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              Verified <span className="gradient-text">certifications</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume auto-slide' : 'Pause auto-slide'}
              className="glass-card inline-flex h-10 w-10 items-center justify-center !rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous credential"
              className="glass-card inline-flex h-10 w-10 items-center justify-center !rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next credential"
              className="glass-card inline-flex h-10 w-10 items-center justify-center !rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Auto-Sliding Spotlight Card */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="glass-card relative overflow-hidden p-7 sm:p-10"
        >
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl"
            style={{ background: 'var(--accent-glow)' }}
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--success-soft)] px-3 py-1 text-xs font-semibold text-[var(--success)]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {current.badge}
                  </span>
                  <span className="rounded-full border border-[var(--border-subtle)] px-3 py-1 font-mono text-xs text-[var(--text-muted)]">
                    {current.date}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-dim)]">
                    {index + 1} / {count}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                  {current.title}
                </h3>
                <div className="mt-1.5 text-sm font-semibold text-[var(--accent-secondary)]">
                  {current.issuer}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {current.summary}
                </p>
                <div className="mt-3 font-mono text-[11px] text-[var(--text-dim)]">
                  ID: {current.credentialId}
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3 md:flex-col">
                <a
                  href={current.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  View PDF
                </a>
                {current.verifyUrl && (
                  <a
                    href={current.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
                  >
                    Verify
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dot Indicators */}
          <div className="mt-8 flex items-center justify-center gap-2" role="tablist" aria-label="Choose certificate slide">
            {certificates.map((cert, i) => (
              <button
                key={cert.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`View ${cert.title}`}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'w-7 bg-[var(--accent-primary)]' : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Compact Quick-Access Grid of All 8 PDFs */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((cert, i) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`glass-card p-4 text-left transition ${
                i === index ? '!border-[var(--accent-primary)]/60 bg-[var(--accent-soft)]' : ''
              }`}
            >
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-secondary)]">
                {cert.date}
              </div>
              <div className="mt-1 line-clamp-2 font-display text-sm font-bold text-[var(--text-primary)]">
                {cert.title}
              </div>
              <div className="mt-1 truncate text-xs text-[var(--text-dim)]">{cert.issuer}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
