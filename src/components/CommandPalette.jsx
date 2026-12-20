import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Code2,
  Download,
  ExternalLink,
  Mail,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { certificates } from '../data/certificates';
import { useTheme } from '../context/ThemeContext';

export default function CommandPalette({ open, onClose, onSelectProject }) {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const nav = [
      { id: 'nav-about', group: 'Navigate', label: 'About Me', icon: ArrowRight, run: () => go('about') },
      { id: 'nav-skills', group: 'Navigate', label: 'Skills & Tech Stack', icon: ArrowRight, run: () => go('skills') },
      { id: 'nav-projects', group: 'Navigate', label: 'Projects Showcase', icon: ArrowRight, run: () => go('projects') },
      { id: 'nav-experience', group: 'Navigate', label: 'Experience & Education', icon: ArrowRight, run: () => go('experience') },
      { id: 'nav-achievements', group: 'Navigate', label: 'Verified Credentials', icon: ArrowRight, run: () => go('achievements') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact', icon: ArrowRight, run: () => go('contact') },
    ];

    const actions = [
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        icon: theme === 'dark' ? Sun : Moon,
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume (PDF)',
        icon: Download,
        run: () => {
          const a = document.createElement('a');
          a.href = profile.resume;
          a.download = profile.resumeFilename;
          a.click();
          onClose();
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: `Email ${profile.email}`,
        icon: Mail,
        run: () => {
          window.location.href = `mailto:${profile.email}`;
          onClose();
        },
      },
    ];

    const certCmds = certificates.map((c) => ({
      id: `cert-${c.id}`,
      group: 'Certificates',
      label: c.title,
      meta: c.issuer,
      icon: Award,
      run: () => {
        window.open(c.pdf, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    const projCmds = projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      meta: p.badge,
      icon: Code2,
      run: () => {
        onSelectProject(p);
        onClose();
      },
    }));

    const socials = [
      {
        id: 'soc-gh',
        group: 'Links',
        label: 'Open GitHub Profile',
        icon: ExternalLink,
        run: () => {
          window.open(profile.socials.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'soc-li',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        icon: ExternalLink,
        run: () => {
          window.open(profile.socials.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...nav, ...actions, ...certCmds, ...projCmds, ...socials];
  }, [theme, toggleTheme, onClose, onSelectProject]);

  function go(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    onClose();
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q) ||
        it.meta?.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const prev = document.activeElement;
    setTimeout(() => inputRef.current?.focus(), 20);
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [open, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[1050] flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card-solid)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, or certificate..."
                aria-label="Command search"
                className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder-[var(--text-dim)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-dim)]">
                ESC
              </kbd>
            </div>

            <div
              role="listbox"
              aria-label="Commands"
              className="max-h-[360px] overflow-y-auto p-2"
            >
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--text-muted)]">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="truncate font-medium">{item.label}</span>
                      </span>
                      <span className="shrink-0 rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-dim)]">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 font-mono text-[10px] text-[var(--text-dim)]">
              <span>↑↓ Navigate · ↵ Open</span>
              <span>Ctrl + K to toggle</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
