'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CERTIFICATIONS } from '@/lib/data';
import { Award, CheckCircle2, ShieldCheck, Sparkles, Code2, Cpu, Users } from 'lucide-react';

const CATEGORIES = [
  'All',
  'AI & Machine Learning',
  'Software & Web Engineering',
  'Leadership & Workshops',
] as const;

export default function Certificates() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredCertifications = selectedCategory === 'All'
    ? CERTIFICATIONS
    : CERTIFICATIONS.filter(c => c.category === selectedCategory);

  const getIssuerBadgeStyle = (issuer: string) => {
    if (issuer.includes('Google')) {
      return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    }
    if (issuer.includes('IBM')) {
      return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
    }
    if (issuer.includes('GIKI') || issuer.includes('Techno') || issuer.includes('ACM')) {
      return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    }
    return 'bg-neutral-800 text-neutral-300 border-neutral-700';
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI & Machine Learning':
        return <Sparkles className="w-3.5 h-3.5" />;
      case 'Software & Web Engineering':
        return <Code2 className="w-3.5 h-3.5" />;
      case 'Hardware & Embedded':
        return <Cpu className="w-3.5 h-3.5" />;
      case 'Leadership & Workshops':
        return <Users className="w-3.5 h-3.5" />;
      default:
        return <ShieldCheck className="w-3.5 h-3.5" />;
    }
  };

  return (
    <section id="certifications" className="py-20 border-t border-neutral-200 dark:border-neutral-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs uppercase tracking-wider mb-2">
              <Award className="w-4 h-4" />
              <span>07 // Professional Qualifications</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
              Certifications & Workshops
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 max-w-xl">
              Verified certifications, technical specializations, and leadership workshops completed across AI, Full-Stack Software Engineering, and Embedded Systems.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-black font-semibold shadow-md shadow-amber-500/20'
                    : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200 border border-neutral-200 dark:border-neutral-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Certifications Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredCertifications.map((cert) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className={`group relative p-5 rounded-xl border flex flex-col justify-between transition-all duration-300 ${
                  cert.highlight
                    ? 'border-amber-500/40 bg-gradient-to-b from-amber-500/5 to-transparent dark:from-amber-500/10 dark:to-neutral-900/40'
                    : 'border-neutral-200 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/50 hover:border-neutral-400 dark:hover:border-neutral-700'
                }`}
              >
                <div className="space-y-3">
                  {/* Top Badges */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${getIssuerBadgeStyle(
                        cert.issuer
                      )}`}
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span>{cert.issuer}</span>
                    </span>

                    {cert.highlight && (
                      <span className="flex items-center space-x-1 text-[10px] font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                        <Sparkles className="w-3 h-3" />
                        <span>Featured</span>
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-base text-neutral-900 dark:text-neutral-100 group-hover:text-amber-500 transition-colors leading-snug">
                    {cert.title}
                  </h3>
                </div>

                {/* Category & Skill tags */}
                <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/60 space-y-2">
                  <div className="flex items-center space-x-1.5 text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                    {getCategoryIcon(cert.category)}
                    <span>{cert.category}</span>
                  </div>

                  {cert.skills && cert.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
