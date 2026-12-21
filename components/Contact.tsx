'use client';

import { useState } from 'react';
import Section from './Section';
import { PERSONAL_INFO } from '@/lib/data';

type Status = 'idle' | 'sending' | 'sent' | 'mailto';

const inputClass =
  'w-full rounded-md border border-line bg-card px-3 py-2 text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent';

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
    <Section id="contact" title="Contact">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="leading-relaxed text-muted">
          <p>
            I&apos;m open to research collaborations and internships in embedded systems, hardware verification and
            applied ML. Email is the quickest way to reach me.
          </p>
          <p className="mt-4">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="font-medium text-accent hover:underline">
              {PERSONAL_INFO.email}
            </a>
          </p>
          <p className="mt-1">
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
              LinkedIn ↗
            </a>
            <span className="mx-2">·</span>
            <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
              GitHub ↗
            </a>
          </p>
        </div>

        {status === 'sent' || status === 'mailto' ? (
          <div className="rounded-md border border-line bg-card p-5 text-muted">
            <p className="font-medium text-ink">{status === 'sent' ? 'Thanks, your message was sent.' : 'Your email app should now be open with the message.'}</p>
            <button onClick={() => setStatus('idle')} className="mt-3 text-sm text-accent hover:underline">
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-muted">
                Name
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={`mt-1 ${inputClass}`}
                />
              </label>
              <label className="block text-sm text-muted">
                Email
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={`mt-1 ${inputClass}`}
                />
              </label>
            </div>
            <label className="block text-sm text-muted">
              Message
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`mt-1 resize-y ${inputClass}`}
              />
            </label>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="rounded-md bg-ink px-5 py-2 text-sm font-medium text-paper hover:opacity-90 disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
        )}
      </div>
    </Section>
  );
}
