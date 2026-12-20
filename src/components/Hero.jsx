import { useEffect, useMemo, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { ArrowDownRight, Code2, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { profile } from '../data/profile';
import { useTheme } from '../context/ThemeContext';
import MagneticButton from './MagneticButton';

export default function Hero() {
  const { theme } = useTheme();
  const [particlesReady, setParticlesReady] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [deleting, setDeleting] = useState(false);

  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 600], [0, 90]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setParticlesReady(true));
  }, []);

  // Typing effect across Shivam's real roles
  useEffect(() => {
    const current = profile.roles[roleIdx];
    const speed = deleting ? 42 : 76;

    const timer = setTimeout(() => {
      if (!deleting && typed.length < current.length) {
        setTyped(current.slice(0, typed.length + 1));
      } else if (!deleting && typed.length === current.length) {
        setTimeout(() => setDeleting(true), 1500);
      } else if (deleting && typed.length > 0) {
        setTyped(current.slice(0, typed.length - 1));
      } else {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % profile.roles.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typed, deleting, roleIdx]);

  const particleOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      interactivity: {
        events: {
          onHover: { enable: true, mode: 'grab' },
          resize: { enable: true },
        },
        modes: { grab: { distance: 140, links: { opacity: 0.45 } } },
      },
      particles: {
        color: { value: theme === 'dark' ? ['#3b82f6', '#06b6d4'] : ['#2563eb', '#0891b2'] },
        links: {
          color: theme === 'dark' ? '#38bdf8' : '#2563eb',
          distance: 135,
          enable: true,
          opacity: theme === 'dark' ? 0.16 : 0.12,
          width: 1,
        },
        move: { enable: true, speed: 0.75, outModes: { default: 'bounce' } },
        number: { density: { enable: true, area: 900 }, value: 48 },
        opacity: { value: theme === 'dark' ? 0.45 : 0.35 },
        size: { value: { min: 1, max: 2.5 } },
      },
      detectRetina: true,
    }),
    [theme]
  );

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      {/* Ambient Radial Gradient Glows */}
      <div
        className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full blur-[120px]"
        style={{ background: 'var(--accent-glow)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/6 h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ background: 'var(--accent-cyan-glow)' }}
        aria-hidden="true"
      />
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      {/* tsParticles Interactive Background */}
      {particlesReady && (
        <Particles
          id="tsparticles"
          options={particleOptions}
          className="pointer-events-none absolute inset-0 z-0"
        />
      )}

      <motion.div
        style={{ y: yParallax }}
        className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {profile.availability}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl"
        >
          Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
        </motion.h1>

        {/* Typing Role Line */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mt-5 flex min-h-[2.2rem] items-center justify-center font-mono text-base font-medium text-[var(--accent-secondary)] sm:text-xl"
          aria-live="polite"
        >
          <span>{typed}</span>
          <span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-[var(--accent-primary)]" aria-hidden="true" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
        >
          Final-year <strong className="font-semibold text-[var(--text-primary)]">B.Tech CSE (Data Science)</strong> student at{' '}
          <strong className="font-semibold text-[var(--text-primary)]">Galgotias College</strong> — shipping production web apps, ML pipelines, and scalable APIs across Python, React, FastAPI, Django &amp; SQL.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <MagneticButton>
            <a
              href="#projects"
              className="btn-gradient inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href={profile.resume}
              download={profile.resumeFilename}
              className="glass-card inline-flex items-center gap-2 !rounded-xl px-6 py-3 text-sm font-semibold text-[var(--text-primary)] hover:!border-[var(--accent-primary)]/50"
            >
              <Download className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
              Download Resume
            </a>
          </MagneticButton>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="mt-9 flex items-center justify-center gap-3"
        >
          {[
            { href: profile.socials.github, label: 'GitHub', icon: Github },
            { href: profile.socials.linkedin, label: 'LinkedIn', icon: Linkedin },
            { href: profile.socials.leetcode, label: 'LeetCode (110+ solved)', icon: Code2 },
            { href: `mailto:${profile.email}`, label: 'Email Shivam', icon: Mail },
          ].map(({ href, label, icon: Icon }) => (
            <MagneticButton key={label} strength={0.3}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                title={label}
                className="glass-card flex h-11 w-11 items-center justify-center !rounded-xl text-[var(--text-muted)] transition hover:!border-[var(--accent-primary)]/50 hover:text-[var(--accent-secondary)]"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>
          ))}
        </motion.div>

        {/* Highlight Pill Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.52 }}
          className="mx-auto mt-12 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 text-xs text-[var(--text-muted)] backdrop-blur-md"
        >
          <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-secondary)]" aria-hidden="true" />
            Latest: Edunet × AICTE · IBM SkillsBuild
          </span>
          <span className="hidden h-3 w-px bg-[var(--border-strong)] sm:block" aria-hidden="true" />
          <span className="font-mono">20+ Deployed Projects</span>
          <span className="hidden h-3 w-px bg-[var(--border-strong)] sm:block" aria-hidden="true" />
          <span className="font-mono">110+ LeetCode Solved</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
