import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Award, GraduationCap, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(value);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  const cardRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 180, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 180, damping: 20 });

  const onMove = (e) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            01 · About Me
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Bridging <span className="gradient-text">data science</span> &amp; full-stack craft.
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Portrait Tilt Card */}
          <motion.div
            ref={cardRef}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="glass-card relative overflow-hidden p-3 lg:col-span-4 lg:row-span-2"
          >
            <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-2xl bg-[var(--bg-elevated)]">
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width="480"
                height="640"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-4 pt-16">
                <div className="flex items-center gap-1.5 text-xs font-medium text-white">
                  <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  {profile.location}
                </div>
                <div className="mt-1 font-mono text-[11px] text-slate-300">
                  {profile.institute}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="glass-card flex flex-col justify-between gap-6 p-7 sm:p-8 lg:col-span-8"
          >
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {profile.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {profile.softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Education & Credential Quick Tiles */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="glass-card flex items-start gap-4 p-6 lg:col-span-4"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-dim)]">
                Education · Class of {profile.gradYear}
              </div>
              <div className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                {profile.degree}
              </div>
              <div className="mt-0.5 text-sm text-[var(--text-muted)]">
                CGPA {profile.cgpa} / 10
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="glass-card flex items-start gap-4 p-6 lg:col-span-4"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--success-soft)] text-[var(--success)]">
              <Award className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-dim)]">
                Key Credentials
              </div>
              <div className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                IBM SkillsBuild · Oracle OCI · IIT Madras
              </div>
              <div className="mt-0.5 text-sm text-[var(--text-muted)]">
                8 verified certificate PDFs
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Counters Strip */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {profile.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="glass-card p-5 text-center"
            >
              <div className="font-display text-2xl font-bold gradient-text sm:text-3xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-xs font-medium text-[var(--text-muted)]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
