'use client';

import { motion } from 'framer-motion';
import { EXPERIENCES, PERSONAL_INFO } from '@/lib/data';
import { Briefcase, Calendar, UserCheck, ExternalLink } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-20 border-t border-neutral-200 dark:border-neutral-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs uppercase tracking-wider mb-2">
              <Briefcase className="w-4 h-4" />
              <span>02 // Experience</span>
            </div>
            <a
              href={PERSONAL_INFO.linkedinExperienceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center space-x-3 text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 hover:text-amber-500 transition-colors"
            >
              <h2>Research, Engineering & Leadership Track</h2>
              <ExternalLink className="w-6 h-6 text-amber-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          <a
            href={PERSONAL_INFO.linkedinExperienceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs font-mono text-neutral-600 dark:text-neutral-300 hover:text-amber-500 dark:hover:text-amber-400 hover:border-amber-500/40 transition-all duration-300 w-fit"
          >
            <span>View Experience on LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5 text-amber-500" />
          </a>
        </div>


        {/* Timeline */}
        <div className="relative border-l border-neutral-200 dark:border-neutral-800 ml-3 sm:ml-6 space-y-12">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative pl-6 sm:pl-8 group"
            >
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-neutral-400 dark:border-neutral-700 bg-white dark:bg-neutral-950 group-hover:border-amber-500 group-hover:scale-110 transition-all duration-300" />

              <div className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/50 hover:border-amber-500/30 transition-all duration-300 space-y-3">
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      {exp.role}
                    </h3>
                    <div className="text-amber-600 dark:text-amber-400 font-mono text-sm font-medium">
                      {exp.organization}
                    </div>
                    {exp.location && (
                      <div className="text-neutral-500 text-xs font-mono mt-0.5">
                        {exp.location}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-1 text-xs font-mono text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 px-3 py-1 rounded-full w-fit">
                    <Calendar className="w-3.5 h-3.5 text-amber-500" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Supervisor Callout if present */}
                {exp.supervisors && (
                  <div className="flex items-center space-x-2 text-xs font-mono text-neutral-600 dark:text-neutral-300 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20 w-fit">
                    <UserCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>Supervised by: {exp.supervisors}</span>
                  </div>
                )}

                {/* Bullet Points */}
                <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-300 pt-1">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start space-x-2">
                      <span className="text-amber-500 font-mono text-xs mt-1">▸</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2 pt-3">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded text-xs font-mono bg-neutral-100 dark:bg-neutral-800/80 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
