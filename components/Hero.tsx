'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { MapPin, ArrowRight, Mail, Terminal, Trophy, FileText, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '@/lib/data';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-28 pb-16 overflow-hidden">
      {/* Background Subtle Grid & Light Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:24px_24px] opacity-25 dark:opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-500/10 dark:bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Hero Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Badges */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-mono bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span>Available for R&D & Engineering Roles</span>
              </span>

              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
            </div>

            {/* Main Name & Headline */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                {PERSONAL_INFO.name}
              </h1>
              <p className="mt-3 text-sm sm:text-base font-mono text-amber-600 dark:text-amber-400 font-medium leading-normal">
                {PERSONAL_INFO.roleLine}
              </p>
            </div>

            {/* One-Line Engineering Summary */}
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl leading-relaxed">
              {PERSONAL_INFO.summary}
            </p>

            {/* Quick Metrics / Tag Pill Highlights */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-500 dark:text-neutral-400 pt-1">
              <span className="flex items-center space-x-1.5">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>3× Hackathon Winner</span>
              </span>
              <span className="text-neutral-300 dark:text-neutral-700">•</span>
              <span className="flex items-center space-x-1.5">
                <Terminal className="w-4 h-4 text-amber-500" />
                <span>RISC-V & Formal Verification</span>
              </span>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href="#projects"
                className="group flex items-center space-x-2 px-5 py-3 rounded-lg bg-neutral-900 dark:bg-amber-500 text-white dark:text-black font-mono text-sm font-semibold hover:bg-neutral-800 dark:hover:bg-amber-400 transition-all duration-300 shadow-md hover:shadow-amber-500/20"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-white/50 dark:bg-neutral-900/50 text-neutral-800 dark:text-neutral-200 font-mono text-sm hover:border-amber-500/50 hover:text-amber-500 dark:hover:text-amber-400 transition-all duration-300"
              >
                <Linkedin className="w-4 h-4 text-amber-500" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-5 py-3 rounded-lg border border-amber-500/50 bg-amber-500/10 text-amber-600 dark:text-amber-400 font-mono text-sm font-semibold hover:bg-amber-500 hover:text-black dark:hover:text-black transition-all duration-300 shadow-sm"
              >
                <FileText className="w-4 h-4" />
                <span>Resume & CV</span>
              </a>

              <a
                href="#contact"
                className="flex items-center space-x-2 px-5 py-3 rounded-lg border border-neutral-300 dark:border-neutral-800 bg-white/50 dark:bg-neutral-900/50 text-neutral-800 dark:text-neutral-200 font-mono text-sm hover:border-amber-500/50 hover:text-amber-500 dark:hover:text-amber-400 transition-all duration-300"
              >
                <Mail className="w-4 h-4" />
                <span>Get in Touch</span>
              </a>
            </div>

          </motion.div>

          {/* Right Profile Picture & Graphic Framing */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative group max-w-sm w-full">
              {/* Decorative Accent Frame */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-amber-500/30 to-amber-600/10 blur-xl group-hover:opacity-100 opacity-60 transition duration-500" />
              
              <div className="relative rounded-2xl bg-neutral-900 border border-neutral-800 p-2 overflow-hidden shadow-2xl">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-neutral-950">
                  <Image
                    src="/profile.png"
                    alt="Rehmat Ali - Computer Engineer GIKI"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover object-top filter grayscale contrast-105 group-hover:grayscale-0 transition duration-700 ease-in-out"
                  />
                  
                  {/* Overlay Terminal Badge */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-lg bg-black/80 backdrop-blur-md border border-neutral-800 text-xs font-mono text-neutral-300 flex items-center justify-between">
                    <span className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-amber-400 font-bold">GIKI Engineering</span>
                    </span>
                    <span className="text-neutral-500">2023–Present</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
