'use client';

import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '@/lib/data';
import { Layers } from 'lucide-react';

export default function Skills() {
  return (
    <section id="skills" className="py-20 border-t border-neutral-200 dark:border-neutral-800/60 bg-neutral-50/50 dark:bg-neutral-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs uppercase tracking-wider mb-2">
            <Layers className="w-4 h-4" />
            <span>05 // Technical Proficiency</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            Languages, Tools & Frameworks
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm mt-1">
            Categorized engineering skills across low-level firmware, web architecture, signal processing, and EDA tools.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="p-6 rounded-xl border border-neutral-200 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60 hover:border-amber-500/30 transition-all duration-300 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-sm font-bold text-neutral-900 dark:text-neutral-200 uppercase tracking-wide">
                  {cat.category}
                </h3>
                <span className="text-xs font-mono text-amber-500">
                  {cat.skills.length} Stack Items
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded text-xs font-mono bg-neutral-100 dark:bg-neutral-800/80 text-neutral-800 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700/60 hover:border-amber-500/50 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
