import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { skillGroups, techMarquee } from '../data/skills';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('frontend');
  const currentGroup = skillGroups.find((g) => g.id === activeTab) ?? skillGroups[0];

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
              02 · Skills &amp; Stack
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              Technical <span className="gradient-text">capabilities</span>
            </h2>
          </motion.div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 backdrop-blur-md"
          >
            {skillGroups.map((group) => {
              const selected = group.id === activeTab;
              return (
                <button
                  key={group.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(group.id)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    selected
                      ? 'text-white'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="skills-tab-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl btn-gradient"
                    />
                  )}
                  <span className="relative z-10">{group.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Skill Group Animated Bars */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentGroup.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="glass-card p-6 sm:p-8"
              role="tabpanel"
            >
              <div className="mb-7 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                    {currentGroup.label}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{currentGroup.description}</p>
                </div>
                <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                  {currentGroup.items.length} skills
                </span>
              </div>

              <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
                {currentGroup.items.map((item, i) => (
                  <div key={item.name}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="font-medium text-[var(--text-primary)]">{item.name}</span>
                      <span className="font-mono text-xs text-[var(--accent-secondary)]">
                        {item.level}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.level}%` }}
                        transition={{ duration: 0.75, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full"
                        style={{ background: 'var(--gradient-accent)' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Infinite Tech Marquee */}
        <div
          className="relative mt-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] py-4 backdrop-blur-md"
          aria-label="Technologies marquee"
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[var(--bg-page)] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[var(--bg-page)] to-transparent" />
          <div className="animate-marquee flex gap-3">
            {[...techMarquee, ...techMarquee].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-secondary)]" aria-hidden="true" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
