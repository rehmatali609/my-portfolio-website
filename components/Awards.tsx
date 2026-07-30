'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { AWARDS } from '@/lib/data';
import { Award as AwardIcon, CheckCircle2, Camera, X, ExternalLink } from 'lucide-react';

export default function Awards() {
  const [activeProof, setActiveProof] = useState<{
    image: string;
    title: string;
    caption?: string;
  } | null>(null);

  return (
    <section id="awards" className="py-20 border-t border-neutral-200 dark:border-neutral-800/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs uppercase tracking-wider mb-2">
            <AwardIcon className="w-4 h-4" />
            <span>06 // Recognition & Proof</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            Honors & Achievements
          </h2>
          <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
            Verified awards, competition trophies, and stage ceremony honors backed by photographic evidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {AWARDS.map((award, idx) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className={`p-5 rounded-2xl border flex flex-col justify-between transition-all duration-300 ${
                award.highlight
                  ? 'border-amber-500/40 bg-amber-500/5 dark:bg-amber-500/10'
                  : 'border-neutral-200 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/50'
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 shrink-0 mt-0.5">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <h3 className="font-bold text-base text-neutral-900 dark:text-neutral-100">
                      {award.title}
                    </h3>
                    {award.proofImage && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono tracking-wide uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        Verified Proof
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-mono">
                    {award.subtitle}
                  </p>
                </div>
              </div>

              {award.proofImage && (
                <div className="mt-4 pt-3 border-t border-neutral-200/60 dark:border-neutral-800/60 flex items-center justify-between">
                  <button
                    onClick={() =>
                      setActiveProof({
                        image: award.proofImage!,
                        title: award.title,
                        caption: award.proofCaption,
                      })
                    }
                    className="group inline-flex items-center space-x-2 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:text-amber-500 transition-colors"
                  >
                    <div className="relative w-8 h-8 rounded-lg overflow-hidden border border-amber-500/30 group-hover:scale-105 transition-transform shrink-0">
                      <Image
                        src={award.proofImage}
                        alt={award.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="flex items-center space-x-1">
                      <Camera className="w-3.5 h-3.5" />
                      <span>View Ceremony & Award Proof</span>
                    </span>
                  </button>
                  <span className="text-[11px] text-neutral-400 dark:text-neutral-500 font-mono">
                    Click to view
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Award Proof */}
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
                      Visual Evidence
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
