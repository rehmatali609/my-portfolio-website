'use client';

import { motion } from 'framer-motion';
import { PERSONAL_INFO, RELEVANT_COURSES } from '@/lib/data';
import { Terminal, Binary, Cpu, BookOpen } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 border-t border-neutral-200 dark:border-neutral-800/60 bg-neutral-50/50 dark:bg-neutral-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          {/* Section Label */}
          <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs uppercase tracking-wider mb-3">
            <Terminal className="w-4 h-4" />
            <span>01 // Background</span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-6">
            Engineering at the intersection of Hardware & Software
          </h2>

          {/* First-person Paragraph */}
          <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-4">
            {PERSONAL_INFO.about}
          </p>

          {/* Highlight Pillar Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-4">
            <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60 flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 mt-1">
                <Binary className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-mono text-sm font-semibold text-neutral-900 dark:text-neutral-200">
                  Advanced Binary Code Analysis
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                  Abstract interpretation and verification for secure & reliable embedded systems firmware target architectures.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60 flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 mt-1">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-mono text-sm font-semibold text-neutral-900 dark:text-neutral-200">
                  Full-Stack & Embedded Systems
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                  From low-level microcontrollers & C++ algorithms to WebSocket backends & React UIs.
                </p>
              </div>
            </div>
          </div>

          {/* Relevant Coursework Card */}
          <div className="mt-8 p-5 rounded-xl border border-neutral-200 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60">
            <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
              <BookOpen className="w-4 h-4" />
              <span>Relevant Coursework</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {RELEVANT_COURSES.map((course) => (
                <span
                  key={course}
                  className="px-2.5 py-1 rounded-md text-xs font-mono bg-neutral-100 dark:bg-neutral-800/90 text-neutral-800 dark:text-neutral-200 border border-neutral-200/80 dark:border-neutral-700/60 hover:border-amber-500/40 transition-colors"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
