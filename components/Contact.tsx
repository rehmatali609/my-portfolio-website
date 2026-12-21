'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { PERSONAL_INFO } from '@/lib/data';

type Status = 'idle' | 'sending' | 'sent' | 'mailto';

const inputClass =
  'w-full rounded-lg border border-line bg-bg px-3 py-2.5 text-ink focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');

    // Web3Forms key is a public, client-side key; set it in Vercel as NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY.
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (accessKey) {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: accessKey,
            name: form.name,
            email: form.email,
            message: form.message,
            subject: `Portfolio message from ${form.name}`,
            from_name: 'Rehmat Ali portfolio',
          }),
        });
        const result = await response.json();
        if (result.success) {
          setForm({ name: '', email: '', message: '' });
          setStatus('sent');
          return;
        }
      } catch (err) {
        console.warn('Web3Forms submission failed, falling back to mailto', err);
      }
    }

    // Fallback: open the visitor's email client with the message filled in.
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    setStatus('mailto');
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 border-t border-line/70 py-20 sm:py-28">
      <div className="mx-auto grid max-w-page gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Contact</p>
          <h2 id="contact-title" className="mt-3 font-display text-5xl leading-[1.05] text-ink sm:text-6xl">
            Let&apos;s work together.
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted">
            For research supervision, Master&apos;s opportunities, internships or collaboration, email is the quickest way to
            reach me.
          </p>
          <a href={`mailto:${PERSONAL_INFO.email}`} className="link-underline mt-6 inline-block text-lg text-ink">
            {PERSONAL_INFO.email}
          </a>
          <div className="mt-6 flex gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-line px-4 py-2 text-sm text-ink hover:border-faint"
            >
              GitHub <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-line px-4 py-2 text-sm text-ink hover:border-faint"
            >
              LinkedIn <ArrowUpRight aria-hidden className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={100}>
          {status === 'sent' || status === 'mailto' ? (
            <div className="rounded-2xl border border-line bg-surface p-6" role="status">
              <p className="font-medium text-ink">
                {status === 'sent' ? 'Thanks, your message was sent.' : 'Your email app should now be open with the message.'}
              </p>
              <button onClick={() => setStatus('idle')} className="mt-3 text-sm text-accent hover:underline">
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm text-muted">
                  Name
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`mt-1.5 ${inputClass}`}
                  />
                </label>
                <label className="block text-sm text-muted">
                  Email
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`mt-1.5 ${inputClass}`}
                  />
                </label>
              </div>
              <label className="block text-sm text-muted">
                Message
                <textarea
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`mt-1.5 resize-y ${inputClass}`}
                />
              </label>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
