'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '@/lib/data';
import { Mail, Globe, Code2, MapPin, Send, CheckCircle2, Loader2, Info } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionType, setSubmissionType] = useState<'api' | 'mailto'>('mailto');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (accessKey) {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: formState.name,
            email: formState.email,
            message: formState.message,
            subject: `New Portfolio Inquiry from ${formState.name}`,
            from_name: 'Rehmat Ali Portfolio Website',
          }),
        });

        const result = await response.json();
        if (result.success) {
          setSubmissionType('api');
          setSubmitted(true);
          setFormState({ name: '', email: '', message: '' });
          setIsSubmitting(false);
          return;
        }
      } catch (err) {
        console.warn('Direct web3forms submission fallback to mailto', err);
      }
    }

    // Fallback: Open mailto client directly
    const mailtoSubject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const mailtoBody = encodeURIComponent(`From: ${formState.name} (${formState.email})\n\nMessage:\n${formState.message}`);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setSubmissionType('mailto');
    setSubmitted(true);
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="py-20 border-t border-neutral-200 dark:border-neutral-800/60 bg-neutral-50/50 dark:bg-neutral-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Contacts */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs uppercase tracking-wider">
              <Mail className="w-4 h-4" />
              <span>08 // Contact</span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
              Get in Touch
            </h2>

            <p className="text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed">
              Open to research collaborations, software engineering roles, automotive AI projects, or technical inquiries. Send a direct message or reach out via email.
            </p>

            <div className="space-y-4 pt-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center space-x-3 p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:border-amber-500/40 transition-all duration-300 group"
              >
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-neutral-500">Email Address</div>
                  <div className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 group-hover:text-amber-500 transition-colors">
                    {PERSONAL_INFO.email}
                  </div>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:border-amber-500/40 transition-all duration-300 group"
              >
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 group-hover:scale-110 transition-transform">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-neutral-500">LinkedIn</div>
                  <div className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 group-hover:text-amber-500 transition-colors">
                    linkedin.com/in/rehmat-ali-49a09932b
                  </div>
                </div>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:border-amber-500/40 transition-all duration-300 group"
              >
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 group-hover:scale-110 transition-transform">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-neutral-500">GitHub</div>
                  <div className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 group-hover:text-amber-500 transition-colors">
                    github.com/rehmatali609
                  </div>
                </div>
              </a>

              <div className="flex items-center space-x-3 p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-neutral-500">Base Location</div>
                  <div className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">
                    {PERSONAL_INFO.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Explanatory badge */}
            <div className="p-3.5 rounded-xl bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-neutral-600 dark:text-neutral-300 flex items-start space-x-2.5">
              <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>
                <strong>Direct Delivery:</strong> Form messages are sent straight to <code className="text-amber-500 font-semibold">{PERSONAL_INFO.email}</code>.
              </span>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/80 shadow-xl">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-amber-500 mx-auto" />
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                    {submissionType === 'api' ? 'Message Sent Successfully!' : 'Message Draft Ready'}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
                    {submissionType === 'api'
                      ? 'Thank you! Your message has been sent directly to Rehmat Ali\'s inbox. He will reply to you shortly.'
                      : 'Your email client has opened with the draft message addressed to rehmatalisabiry202@gmail.com.'}
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-xs font-mono hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono text-neutral-600 dark:text-neutral-400 mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Ada Lovelace"
                        className="w-full px-4 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 text-sm focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-neutral-600 dark:text-neutral-400 mb-1.5">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="ada@example.com"
                        className="w-full px-4 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 text-sm focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-neutral-600 dark:text-neutral-400 mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Hi Rehmat, I'd like to discuss a project..."
                      className="w-full px-4 py-2.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 text-sm focus:outline-none focus:border-amber-500 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-6 py-3 rounded-lg bg-amber-500 text-black font-mono text-sm font-semibold hover:bg-amber-400 disabled:opacity-50 transition-colors flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
