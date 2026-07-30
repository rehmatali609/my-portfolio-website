'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS, PERSONAL_INFO } from '@/lib/data';
import { FolderGit2, ExternalLink, Code2, Trophy, Camera, X } from 'lucide-react';

export default function Projects() {
  const [activeProof, setActiveProof] = useState<{
    image: string;
    title: string;
    caption?: string;
  } | null>(null);

  return (
    <section id="projects" className="py-20 border-t border-neutral-200 dark:border-neutral-800/60 bg-neutral-50/50 dark:bg-neutral-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400 font-mono text-xs uppercase tracking-wider mb-2">
              <FolderGit2 className="w-4 h-4" />
              <span>03 // Selected Projects</span>
            </div>
            <a
              href={PERSONAL_INFO.linkedinProjectsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center space-x-3 text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 hover:text-amber-500 transition-colors"
            >
              <h2>Systems, Web & AI Implementations</h2>
              <ExternalLink className="w-6 h-6 text-amber-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm mt-1 max-w-xl">
              Real software, embedded firmwares, and DSP algorithms built for hackathons, research, and campus infrastructure.
            </p>
          </div>

          <a
            href={PERSONAL_INFO.linkedinProjectsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs font-mono text-neutral-600 dark:text-neutral-300 hover:text-amber-500 dark:hover:text-amber-400 hover:border-amber-500/40 transition-all duration-300 w-fit"
          >
            <span>View Projects on LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5 text-amber-500" />
          </a>
        </div>


        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group flex flex-col justify-between p-6 rounded-xl border border-neutral-200 dark:border-neutral-800/80 bg-white dark:bg-neutral-900/60 hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-500/5 transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Top Badge & Links */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  {project.award ? (
                    <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                      <Trophy className="w-3.5 h-3.5" />
                      <span>{project.award}</span>
                    </span>
                  ) : (
                    <span className="text-xs font-mono text-neutral-400 dark:text-neutral-600">
                      SYSTEM MODULE #{idx + 1}
                    </span>
                  )}

                  <div className="flex items-center space-x-3 text-neutral-400 dark:text-neutral-500">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
                        aria-label={`GitHub repository for ${project.title}`}
                      >
                        <Code2 className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
                        aria-label={`Live URL for ${project.title}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Tagline */}
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-amber-600 dark:text-amber-400 font-medium mt-0.5">
                    {project.tagline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Visual Proof Trigger if present */}
                {project.proofImage && (
                  <div className="pt-2">
                    <button
                      onClick={() =>
                        setActiveProof({
                          image: project.proofImage!,
                          title: project.title,
                          caption: project.proofCaption,
                        })
                      }
                      className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 hover:bg-amber-500 hover:text-black transition-all"
                    >
                      <Camera className="w-3.5 h-3.5" />
                      <span>View Hackathon Award Proof</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-2 pt-6 mt-4 border-t border-neutral-100 dark:border-neutral-800/60">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded text-xs font-mono bg-neutral-100 dark:bg-neutral-800/80 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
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
              <button
                onClick={() => setActiveProof(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-neutral-800/80 text-neutral-300 hover:text-white hover:bg-neutral-700 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full max-h-[70vh] min-h-[320px] bg-neutral-950 flex items-center justify-center">
                <Image
                  src={activeProof.image}
                  alt={activeProof.title}
                  width={1200}
                  height={800}
                  className="w-full max-h-[70vh] object-contain"
                />
              </div>

              <div className="p-6 bg-neutral-900 border-t border-neutral-800 flex items-start justify-between flex-wrap gap-4">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-amber-500/20 text-amber-400 border border-amber-500/30">
                      Project Winner Certificate & Ceremony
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
