'use client';

import { motion } from 'framer-motion';
import { STATS_LABELS } from '@/lib/data';
import { Briefcase, Award, FolderGit2, Trophy, Cpu, ArrowUpRight, BarChart3 } from 'lucide-react';

const ICON_MAP = {
  Briefcase: Briefcase,
  Award: Award,
  FolderGit2: FolderGit2,
  Trophy: Trophy,
  Cpu: Cpu,
};

export default function Stats() {
  return (
    <section id="metrics" className="py-12 border-t border-b border-neutral-200 dark:border-neutral-800/80 bg-neutral-100/50 dark:bg-neutral-900/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header line */}
        <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs uppercase tracking-wider mb-6">
          <BarChart3 className="w-4 h-4" />
          <span>Overview & Track Record</span>
        </div>

        {/* 5 Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {STATS_LABELS.map((stat, idx) => {
            const IconComponent = ICON_MAP[stat.iconName as keyof typeof ICON_MAP] || BarChart3;

            return (
              <motion.a
                key={stat.label}
                href={`#${stat.targetId}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative p-4 sm:p-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 hover:border-amber-500/50 dark:hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Top Row: Icon & Link Arrow */}
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-black transition-colors duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="text-neutral-400 dark:text-neutral-600 group-hover:text-amber-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Big Metric Value */}
                <div className="mt-1">
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-neutral-900 dark:text-neutral-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-xs font-mono font-semibold text-neutral-700 dark:text-neutral-300 mt-1 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>

                {/* Short Subtitle */}
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-2 line-clamp-2 leading-relaxed">
                  {stat.description}
                </p>

                {/* Click hint bar */}
                <div className="mt-3 pt-2 border-t border-neutral-100 dark:border-neutral-800/80 text-[10px] font-mono text-amber-600 dark:text-amber-400 font-medium flex items-center justify-between opacity-80 group-hover:opacity-100">
                  <span>Explore section</span>
                  <span>→</span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
