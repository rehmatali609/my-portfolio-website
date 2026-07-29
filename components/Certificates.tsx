'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CERTIFICATIONS, PERSONAL_INFO } from '@/lib/data';
import { Award, ExternalLink, ShieldCheck, Sparkles, Code2, Cpu, Users, Layers, Video } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Leadership & Soft Skills',
  'Technical & Workshops',
  'AI & Data Science',
  'Hackathons & Competitions',
  'Design & Media',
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
    if (issuer.includes('DigiSkills')) {
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    }
    return 'bg-neutral-800 text-neutral-300 border-neutral-700';
  };

  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case 'AI & Data Science':
        return <Sparkles className="w-3.5 h-3.5" />;
      case 'Technical & Workshops':
        return <Cpu className="w-3.5 h-3.5" />;
      case 'Leadership & Soft Skills':
        return <Users className="w-3.5 h-3.5" />;
      case 'Hackathons & Competitions':
        return <Award className="w-3.5 h-3.5" />;
      case 'Design & Media':
        return <Video className="w-3.5 h-3.5" />;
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
              <span>07 // Qualifications</span>
            </div>
            
            <div className="flex items-center space-x-3 group cursor-pointer">
              <a
                href={PERSONAL_INFO.linkedinCertificationsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 hover:text-amber-500 transition-colors"
              >
                <h2>Licenses & certifications</h2>
                <ExternalLink className="w-6 h-6 text-amber-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 max-w-2xl">
              27 verified certificates of appreciation, course completion, licenses, and technical workshops earned during my academic journey. Click the section title or any card to view full credentials on LinkedIn.
            </p>
          </div>

          {/* Direct Link & Filter Pills */}
          <div className="space-y-3">
            <a
              href={PERSONAL_INFO.linkedinCertificationsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-500 hover:bg-amber-500 hover:text-black transition-all duration-300 font-mono text-xs font-semibold w-fit"
            >
              <span>View All 27 on LinkedIn</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <div className="flex flex-wrap gap-1.5 max-w-md">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-md text-xs font-mono transition-all duration-200 ${
                    selectedCategory === cat
                      ? 'bg-amber-500 text-black font-semibold shadow-sm'
                      : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200 border border-neutral-200 dark:border-neutral-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredCertifications.map((cert) => (
              <motion.a
                key={cert.id}
                href={PERSONAL_INFO.linkedinCertificationsUrl}
                target="_blank"
                rel="noopener noreferrer"
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className={`group relative p-5 rounded-xl border flex flex-col justify-between transition-all duration-300 ${
                  cert.highlight
                    ? 'border-amber-500/40 bg-gradient-to-b from-amber-500/5 to-transparent dark:from-amber-500/10 dark:to-neutral-900/40 shadow-sm'
                    : 'border-neutral-200 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/50 hover:border-amber-500/40 dark:hover:border-amber-500/40'
                }`}
              >
                <div className="space-y-3">
                  {/* Top Header: Badge Number & Issuer */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      #{cert.number}
                    </span>

                    <span
                      className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${getIssuerBadgeStyle(
                        cert.issuer
                      )}`}
                    >
                      <ShieldCheck className="w-3 h-3" />
                      <span className="truncate max-w-[140px]">{cert.issuer}</span>
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-base text-neutral-900 dark:text-neutral-100 group-hover:text-amber-500 transition-colors leading-snug">
                    {cert.title}
                  </h3>

                  {/* Date & Credential ID */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-500 dark:text-neutral-400">
                    {cert.date && <span>{cert.date}</span>}
                    {cert.credentialId && (
                      <span className="bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded text-[10px] text-neutral-600 dark:text-neutral-300">
                        ID: {cert.credentialId}
                      </span>
                    )}
                  </div>

                  {/* Description snippet if available */}
                  {cert.description && (
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2">
                      {cert.description}
                    </p>
                  )}
                </div>

                {/* Footer Category & Skill tags */}
                <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1.5 text-xs text-neutral-500 dark:text-neutral-400 font-mono">
                      {getCategoryIcon(cert.category)}
                      <span>{cert.category}</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-amber-500 transition-colors" />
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
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
