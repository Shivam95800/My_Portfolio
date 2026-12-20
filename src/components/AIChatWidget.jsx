import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Send, X } from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { experience, education } from '../data/experience';
import { certificates } from '../data/certificates';
import { skillGroups } from '../data/skills';

const quickPrompts = [
  'Who is Shivam?',
  'Top projects',
  'Internships',
  'Certificates',
  'Skills',
  'Contact',
];

function replyTo(raw) {
  const q = raw.toLowerCase();

  if (q.includes('cert') || q.includes('award') || q.includes('oracle') || q.includes('nptel') || q.includes('wipro') || q.includes('infosys')) {
    return `Shivam holds ${certificates.length} verified credentials:\n${certificates
      .map((c) => `• ${c.title} — ${c.issuer} (${c.date})`)
      .join('\n')}`;
  }

  if (q.includes('intern') || q.includes('experience') || q.includes('edunet') || q.includes('ibm') || q.includes('wafi') || q.includes('codsoft')) {
    return `Completed ${experience.length} internships:\n${experience
      .map((e) => `• ${e.role} at ${e.org} (${e.period})`)
      .join('\n')}`;
  }

  if (q.includes('project') || q.includes('repo') || q.includes('kestrel') || q.includes('ats') || q.includes('snapclass')) {
    const featured = projects.slice(0, 5);
    return `Shivam has ${projects.length} deployed projects. Highlights:\n${featured
      .map((p) => `• ${p.title} (${p.tech.slice(0, 3).join(', ')})`)
      .join('\n')}\nScroll to Projects to filter or inspect any project.`;
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech')) {
    return skillGroups
      .map((g) => `${g.label}: ${g.items.slice(0, 4).map((i) => i.name).join(', ')}`)
      .join('\n');
  }

  if (q.includes('college') || q.includes('education') || q.includes('cgpa') || q.includes('degree')) {
    const btech = education[0];
    return `${btech.role} at ${btech.org} (${btech.period}). ${btech.meta}.`;
  }

  if (q.includes('resume') || q.includes('cv')) {
    return `Click "Download Resume" in the Hero section to download ${profile.resumeFilename}.`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('phone')) {
    return `Email: ${profile.email}\nPhone: ${profile.phone}\nGitHub: ${profile.socials.github}\nLinkedIn: ${profile.socials.linkedin}`;
  }

  if (q.includes('who') || q.includes('about') || q.includes('shivam')) {
    return `${profile.name} is a final-year ${profile.degree} student at ${profile.institute} (${profile.gradYear} grad) building ML pipelines, APIs, and modern full-stack web applications.`;
  }

  return `I can answer questions about Shivam's projects (${projects.length}), internships (${experience.length}), certificates (${certificates.length}), skills, education, resume, or contact info. Try one of the quick prompts below!`;
}

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 0,
      role: 'bot',
      text: `Hi! I'm ${profile.name}'s portfolio assistant powered by the site's shared data. Ask me about projects, internships, certifications, skills, or contact details.`,
    },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const send = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg = { id: Date.now(), role: 'user', text: trimmed };
    const botMsg = { id: Date.now() + 1, role: 'bot', text: replyTo(trimmed) };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTimeout(() => setMessages((prev) => [...prev, botMsg]), 260);
  };

  return (
    <div className="fixed bottom-5 right-5 z-[900]">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Ask Shivam AI assistant"
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-3 flex h-[440px] w-[350px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card-solid)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg btn-gradient text-white">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-display text-sm font-bold text-[var(--text-primary)]">
                    Ask Shivam AI
                  </div>
                  <div className="font-mono text-[10px] text-[var(--success)]">● Online</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close AI chat"
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                      m.role === 'user'
                        ? 'btn-gradient rounded-br-sm text-white'
                        : 'rounded-bl-sm border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              <div className="flex flex-wrap gap-1.5 pt-1">
                {quickPrompts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => send(p)}
                    className="rounded-full border border-[var(--accent-primary)]/30 bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--accent-primary)] transition hover:bg-[var(--accent-primary)] hover:text-white"
                  >
                    {p}
                  </button>
                ))}
              </div>
              <div ref={endRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-[var(--border-subtle)] p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                aria-label="Ask Shivam AI"
                className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs text-[var(--text-primary)] placeholder-[var(--text-dim)] focus:border-[var(--accent-primary)] focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl btn-gradient text-white"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle Ask Shivam AI assistant"
          className="btn-gradient inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white shadow-xl transition hover:scale-[1.03]"
        >
          {open ? <X className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
          <span className="hidden sm:inline">Ask AI</span>
        </button>
      </div>
    </div>
  );
}
