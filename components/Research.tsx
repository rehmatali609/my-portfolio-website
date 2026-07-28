'use client';

import { motion } from 'framer-motion';
import { RESEARCH } from '@/lib/data';
import { ShieldCheck, FileCode, CheckCircle2, ChevronRight } from 'lucide-react';

export default function Research() {
  return (
    <section id="research" className="py-20 border-t border-neutral-200 dark:border-neutral-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-2xl border border-amber-500/30 bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 text-white p-8 sm:p-10 overflow-hidden shadow-2xl"
        >
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />

          {/* Section Header Badge */}
          <div className="flex items-center space-x-2 text-amber-400 font-mono text-xs uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>04 // Research Focus</span>
          </div>

          {/* Title & Collaborators */}
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-100">
              {RESEARCH.title}
            </h2>
            <div className="flex items-center space-x-2 text-xs font-mono text-amber-400/90">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Collaborative Research: {RESEARCH.collaborators}</span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-neutral-300 mt-4 max-w-3xl leading-relaxed">
            {RESEARCH.overview}
          </p>

          {/* Research Phase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {RESEARCH.phases.map((phase, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-neutral-900/80 border border-neutral-800 space-y-2"
              >
                <div className="flex items-center space-x-2 text-amber-400 font-mono text-sm font-semibold">
                  <FileCode className="w-4 h-4" />
                  <span>{phase.phase}</span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {phase.details}
                </p>
              </div>
            ))}
          </div>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap items-center gap-2 mt-8 pt-6 border-t border-neutral-800">
            <span className="text-xs font-mono text-neutral-500 mr-2 flex items-center">
              <ChevronRight className="w-3 h-3 text-amber-400 mr-1" /> Core Domains:
            </span>
            {RESEARCH.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded text-xs font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
