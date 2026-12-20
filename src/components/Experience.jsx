import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, FileText, GraduationCap, MapPin } from 'lucide-react';
import { education, experience } from '../data/experience';

gsap.registerPlugin(ScrollTrigger);

function TimelineColumn({ title, icon: Icon, items }) {
  return (
    <div>
      <div className="mb-7 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">{title}</h3>
      </div>

      <div className="relative space-y-5 pl-7">
        <div
          className="timeline-line absolute bottom-2 left-[10px] top-2 w-[2px] origin-top rounded-full"
          style={{ background: 'var(--gradient-accent)' }}
          aria-hidden="true"
        />

        {items.map((item) => (
          <div key={item.id} className="timeline-item relative">
            <span
              className="absolute -left-7 top-6 h-3.5 w-3.5 rounded-full border-2 border-[var(--accent-secondary)] bg-[var(--bg-page)] shadow-[0_0_12px_var(--accent-glow)]"
              aria-hidden="true"
            />
            <div className="glass-card p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[var(--accent-soft)] px-3 py-0.5 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                  {item.period}
                </span>
                <span className="rounded-full bg-[var(--success-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--success)]">
                  {item.duration}
                </span>
              </div>

              <h4 className="mt-3 font-display text-lg font-bold text-[var(--text-primary)]">
                {item.role}
              </h4>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm font-medium text-[var(--accent-secondary)]">
                <span>{item.org}</span>
                <span className="inline-flex items-center gap-1 text-xs text-[var(--text-dim)]">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  {item.location}
                </span>
              </div>

              <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-muted)]">
                {item.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5">
                <span className="font-mono text-[11px] text-[var(--text-dim)]">{item.meta}</span>
                {item.certificatePdf && (
                  <a
                    href={item.certificatePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-primary)] transition hover:bg-[var(--accent-primary)] hover:text-white"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.certificateLabel}
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.timeline-line', {
        scaleY: 0,
        duration: 1.0,
        ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
      });

      gsap.from('.timeline-item', {
        opacity: 0,
        x: -24,
        stagger: 0.12,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            04 · Journey
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Experience &amp; <span className="gradient-text">education</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <TimelineColumn title="Internships & Work" icon={Briefcase} items={experience} />
          <TimelineColumn title="Academic Background" icon={GraduationCap} items={education} />
        </div>
      </div>
    </section>
  );
}
