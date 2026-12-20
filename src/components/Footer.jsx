import { ArrowUp, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <div className="font-display text-sm font-bold text-[var(--text-primary)]">
            {profile.name}
            <span className="text-[var(--accent-secondary)]">.</span>
          </div>
          <p className="mt-1 text-xs text-[var(--text-dim)]">
            © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS, Framer Motion &amp; GSAP.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {[
            { href: profile.socials.github, label: 'GitHub', icon: Github },
            { href: profile.socials.linkedin, label: 'LinkedIn', icon: Linkedin },
            { href: profile.socials.leetcode, label: 'LeetCode', icon: Code2 },
            { href: `mailto:${profile.email}`, label: 'Email', icon: Mail },
          ].map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-muted)] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-secondary)]"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-secondary)]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
