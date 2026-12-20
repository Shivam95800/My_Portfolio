import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Code2, Copy, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '../data/profile';

export default function Contact({ onToast }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleCopy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onToast?.(`Copied "${value}" to clipboard`, 'success');
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      onToast?.('Clipboard access blocked — please copy manually.', 'error');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Guard clearly marked placeholder Formspree endpoint
    if (profile.formspreeEndpoint.includes('YOUR_FORM_ID')) {
      onToast?.(
        'Formspree endpoint not configured yet — opening email client instead.',
        'info'
      );
      const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(profile.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Request failed');
      onToast?.('Message sent! Thanks for reaching out.', 'success');
      setForm({ name: '', email: '', message: '' });
      setErrors({});
    } catch {
      onToast?.('Failed to send message. Please email me directly.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-secondary)]">
            06 · Contact
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            Let&apos;s build <span className="gradient-text">something great</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)] sm:text-base">
            Open to internships, full-time 2027 roles, and collaborative AI/full-stack projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact Cards */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="glass-card flex items-center justify-between gap-3 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">Email</div>
                  <a href={`mailto:${profile.email}`} className="block truncate text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-secondary)]">
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('email', profile.email)}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                aria-label="Copy email address"
              >
                {copiedKey === 'email' ? <Check className="h-3.5 w-3.5 text-[var(--success)]" /> : <Copy className="h-3.5 w-3.5" />}
                Copy
              </button>
            </div>

            <div className="glass-card flex items-center justify-between gap-3 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">Phone</div>
                  <a href={`tel:${profile.phoneRaw}`} className="block truncate text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-secondary)]">
                    {profile.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('phone', profile.phoneRaw)}
                className="inline-flex h-9 items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]"
                aria-label="Copy phone number"
              >
                {copiedKey === 'phone' ? <Check className="h-3.5 w-3.5 text-[var(--success)]" /> : <Copy className="h-3.5 w-3.5" />}
                Copy
              </button>
            </div>

            <div className="glass-card flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--success-soft)] text-[var(--success)]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-dim)]">Location</div>
                <div className="text-sm font-medium text-[var(--text-primary)]">{profile.location}</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { href: profile.socials.github, label: 'GitHub', icon: Github },
                { href: profile.socials.linkedin, label: 'LinkedIn', icon: Linkedin },
                { href: profile.socials.leetcode, label: 'LeetCode', icon: Code2 },
              ].map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card flex flex-col items-center justify-center gap-1.5 p-4 text-xs font-semibold text-[var(--text-secondary)] transition hover:!border-[var(--accent-primary)]/50 hover:text-[var(--accent-secondary)]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Validated Form */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="glass-card p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Rivera"
                  aria-invalid={Boolean(errors.name)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-dim)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-dim)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role, project, or opportunity..."
                aria-invalid={Boolean(errors.message)}
                className="w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder-[var(--text-dim)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
              {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-gradient mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </>
              )}
            </button>

            <p className="mt-3 text-center font-mono text-[11px] text-[var(--text-dim)]">
              Placeholder endpoint: update <code className="text-[var(--accent-secondary)]">formspreeEndpoint</code> in <code>src/data/profile.js</code> for live submissions.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
