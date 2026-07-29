'use client';

import { motion } from 'framer-motion';
import { RECOMMENDATIONS, PERSONAL_INFO } from '@/lib/data';
import { Quote, CheckCircle2, ExternalLink, MessageSquareQuote } from 'lucide-react';

export default function Recommendations() {
  return (
    <section id="recommendations" className="py-20 border-t border-neutral-200 dark:border-neutral-800/60 bg-neutral-50/50 dark:bg-neutral-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs uppercase tracking-wider mb-2">
              <MessageSquareQuote className="w-4 h-4" />
              <span>07 // Recommendations</span>
            </div>

            <div className="flex items-center space-x-3">
              <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                LinkedIn Recommendations
              </h2>
              {/* LinkedIn Received Badge */}
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-medium">
                Received (2)
              </span>
            </div>
          </div>

          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs font-mono text-neutral-700 dark:text-neutral-300 hover:text-amber-500 hover:border-amber-500/40 transition-all duration-300 w-fit shadow-sm"
          >
            <span>View on LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5 text-amber-500" />
          </a>
        </div>

        {/* Recommendations Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {RECOMMENDATIONS.map((rec, idx) => (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              className="relative p-6 sm:p-7 rounded-2xl border border-neutral-200 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/70 hover:border-amber-500/40 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              {/* Decorative Quote Icon Background */}
              <div className="absolute top-4 right-4 text-neutral-100 dark:text-neutral-800/50 pointer-events-none">
                <Quote className="w-12 h-12 rotate-180" />
              </div>

              {/* Top User Info Row */}
              <div className="relative z-10 space-y-3">
                <div className="flex items-start space-x-3.5">
                  {/* Styled Avatar */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 text-black font-mono font-bold text-base flex items-center justify-center shrink-0 shadow-md ring-2 ring-amber-500/20">
                    {rec.initials}
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 flex-wrap">
                      <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                        {rec.name}
                      </h3>
                      {rec.isVerified && (
                        <span title="Verified Account">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 inline-block" />
                        </span>
                      )}
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700/60">
                        • {rec.connection}
                      </span>
                    </div>

                    <p className="text-xs text-neutral-600 dark:text-neutral-300 font-medium leading-snug">
                      {rec.role}
                    </p>

                    <p className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
                      {rec.dateAndRelation}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800/80" />

                {/* Quote Text */}
                <div className="space-y-2 text-sm text-neutral-700 dark:text-neutral-200 leading-relaxed font-sans italic">
                  {rec.text.map((paragraph, pIdx) => (
                    <p key={pIdx}>“{paragraph}”</p>
                  ))}
                </div>
              </div>

              {/* Bottom Endorsement Tag */}
              <div className="relative z-10 mt-6 pt-3 border-t border-neutral-100 dark:border-neutral-800/60 flex items-center justify-between text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
                <span className="flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>Academic / Professional Teacher Recommendation</span>
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
