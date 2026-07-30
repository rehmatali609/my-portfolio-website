'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { CERTIFICATIONS, PERSONAL_INFO, FEATURED_PROOFS } from '@/lib/data';
import { Award, ExternalLink, ShieldCheck, Sparkles, Cpu, Users, Video, Camera, X, CheckCircle2 } from 'lucide-react';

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
  const [activeProof, setActiveProof] = useState<{
    image: string;
    title: string;
    caption?: string;
  } | null>(null);

  const rawCertifications = selectedCategory === 'All'
    ? CERTIFICATIONS
    : CERTIFICATIONS.filter(c => c.category === selectedCategory);

  // Bring all highlighted items to the top while preserving original order within groups
  const filteredCertifications = [...rawCertifications].sort((a, b) => {
    if (a.highlight && !b.highlight) return -1;
    if (!a.highlight && b.highlight) return 1;
    return 0;
  });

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
              <span>07 // Verified Proof & Qualifications</span>
            </div>
            
            <div className="flex items-center space-x-3 group cursor-pointer">
              <a
                href={PERSONAL_INFO.linkedinCertificationsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 hover:text-amber-500 transition-colors"
              >
                <h2>Licenses, Certifications & Photographic Evidence</h2>
                <ExternalLink className="w-6 h-6 text-amber-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-2 max-w-2xl">
              27 verified certificates of appreciation, course completion, licenses, and technical workshops. Featured below are actual stage presentation photos and award certificates providing undisputed social proof.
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

        {/* Featured Visual Proof Gallery Banner */}
        <div className="mb-14 p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 via-neutral-900/80 to-neutral-950 border border-amber-500/30 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Camera className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white tracking-wide">
                Featured Stage Ceremonies & Award Proof
              </h3>
            </div>
            <span className="text-xs font-mono text-amber-400/90 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
              5 Photographic Evidences
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {FEATURED_PROOFS.map((proof) => (
              <div
                key={proof.id}
                onClick={() =>
                  setActiveProof({
                    image: proof.image,
                    title: proof.title,
                    caption: proof.subtitle,
                  })
                }
                className="group relative rounded-xl overflow-hidden border border-neutral-800 bg-neutral-950/90 hover:border-amber-500/60 cursor-pointer transition-all duration-300 hover:scale-[1.02] shadow-md"
              >
                <div className="relative h-32 w-full bg-neutral-900">
                  <Image
                    src={proof.image}
                    alt={proof.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-80" />
                  <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-black/70 text-amber-400 backdrop-blur-sm border border-amber-500/30">
                    {proof.category}
                  </span>
                </div>
                <div className="p-3">
                  <h4 className="font-bold text-xs text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                    {proof.title}
                  </h4>
                  <p className="text-[11px] text-neutral-400 line-clamp-2 mt-0.5 font-mono">
                    {proof.subtitle}
                  </p>
                </div>
              </div>
            ))}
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

                  {/* Photo Proof Trigger Button if available */}
                  {cert.proofImage && (
                    <div className="pt-1">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setActiveProof({
                            image: cert.proofImage!,
                            title: cert.title,
                            caption: cert.proofCaption,
                          });
                        }}
                        className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors"
                      >
                        <Camera className="w-3.5 h-3.5" />
                        <span>View Photo Proof</span>
                      </button>
                    </div>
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

      {/* Lightbox Modal for Photo Proof */}
      <AnimatePresence>
        {activeProof && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setActiveProof(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-4xl w-full bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProof(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-neutral-800/80 text-neutral-300 hover:text-white hover:bg-neutral-700 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Container */}
              <div className="relative w-full max-h-[70vh] min-h-[320px] bg-neutral-950 flex items-center justify-center">
                <Image
                  src={activeProof.image}
                  alt={activeProof.title}
                  width={1200}
                  height={800}
                  className="w-full max-h-[70vh] object-contain"
                />
              </div>

              {/* Caption Footer */}
              <div className="p-6 bg-neutral-900 border-t border-neutral-800 flex items-start justify-between flex-wrap gap-4">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-amber-500/20 text-amber-400 border border-amber-500/30">
                      Verified Ceremony Photo
                    </span>
                    <h3 className="font-bold text-lg text-white">
                      {activeProof.title}
                    </h3>
                  </div>
                  {activeProof.caption && (
                    <p className="text-sm text-neutral-400 font-mono">
                      {activeProof.caption}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => setActiveProof(null)}
                  className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
