import { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Github, Info, Search, Sparkles } from 'lucide-react';
import { projectCategories, projects } from '../data/projects';

function TiltProjectCard({ project, onOpen }) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 200, damping: 20 });

  const handleMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.28 }}
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`glass-card group relative flex flex-col justify-between overflow-hidden p-6 ${
        project.featured ? 'md:col-span-2 lg:col-span-1 border-[var(--accent-primary)]/35' : ''
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${project.accent} opacity-70 transition-opacity group-hover:opacity-100`}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                <Sparkles className="h-3 w-3" aria-hidden="true" /> Featured
              </span>
            )}
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
              {project.year}
            </span>
          </div>
          <span className="truncate font-mono text-[11px] text-[var(--accent-secondary)]">
            {project.badge}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-primary)] transition hover:bg-[var(--accent-primary)] hover:text-white"
        >
          <Info className="h-3.5 w-3.5" aria-hidden="true" /> Details
        </button>

        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" /> Code
        </a>

        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-secondary)] hover:underline"
        >
          {project.liveLabel ?? 'Live'}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects({ onSelectProject }) {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = projects.filter((p) => {
    const matchCat = category === 'all' || p.tags.includes(category);
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q));
    return matchCat && matchQ;
  });

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
              03 · Projects
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              Featured <span className="gradient-text">works &amp; repos</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)] sm:text-base">
              All {projects.length} projects served from a single data source — click Details on any card for architecture notes.
            </p>
          </div>
          <span className="self-start rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-muted)] sm:self-auto">
            Showing {filtered.length} / {projects.length}
          </span>
        </motion.div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 backdrop-blur-md">
            {projectCategories.map((cat) => {
              const active = cat.id === category;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`relative rounded-xl px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                    active ? 'text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl btn-gradient"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-dim)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title or tech (e.g. FastAPI, React)..."
              aria-label="Search projects"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder-[var(--text-dim)] backdrop-blur-md transition focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <TiltProjectCard key={project.id} project={project} onOpen={onSelectProject} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="glass-card mt-8 p-12 text-center">
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              No matching projects found
            </h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Try clearing the search or picking another category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
