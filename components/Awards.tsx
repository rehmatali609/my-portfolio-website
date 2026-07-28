'use client';

import { motion } from 'framer-motion';
import { AWARDS } from '@/lib/data';
import { Award as AwardIcon, CheckCircle2 } from 'lucide-react';

export default function Awards() {
  return (
    <section id="awards" className="py-20 border-t border-neutral-200 dark:border-neutral-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs uppercase tracking-wider mb-2">
            <AwardIcon className="w-4 h-4" />
            <span>06 // Recognition</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            Honors & Achievements
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {AWARDS.map((award, idx) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className={`p-5 rounded-xl border flex items-start space-x-4 transition-all duration-300 ${
                award.highlight
                  ? 'border-amber-500/40 bg-amber-500/5 dark:bg-amber-500/10'
                  : 'border-neutral-200 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/50'
              }`}
            >
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 shrink-0 mt-0.5">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-base text-neutral-900 dark:text-neutral-100">
                  {award.title}
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-mono">
                  {award.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
