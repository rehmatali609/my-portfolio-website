'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

/**
 * The original portrait inside a window-style frame. The frame floats gently, and on devices with a fine
 * pointer it tilts a few degrees while the photo shifts slightly the other way (parallax). The photo itself
 * is never altered: it is only translated a few pixels inside an oversized crop.
 */
export default function PortraitWindow() {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reduce || !finePointer) return;

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = frame.getBoundingClientRect();
        // -1..1 relative to the frame centre, clamped so far-away pointers do not over-rotate.
        const x = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2)));
        const y = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (window.innerHeight / 2)));
        frame.style.setProperty('--tilt-x', `${(-y * 4).toFixed(2)}deg`);
        frame.style.setProperty('--tilt-y', `${(x * 5).toFixed(2)}deg`);
        frame.style.setProperty('--shift-x', `${(-x * 8).toFixed(1)}px`);
        frame.style.setProperty('--shift-y', `${(-y * 6).toFixed(1)}px`);
      });
    };
    const reset = () => {
      ['--tilt-x', '--tilt-y', '--shift-x', '--shift-y'].forEach((v) => frame.style.removeProperty(v));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', reset);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', reset);
    };
  }, []);

  return (
    <div className="portrait-enter relative mx-auto w-full max-w-[16rem] [perspective:1200px] sm:max-w-[18rem] md:max-w-none">
      {/* Offset outline behind the window gives a sense of depth */}
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-accent/40" />
      <div className="portrait-float">
        <div
          ref={frameRef}
          className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_60px_-30px_rgb(0_0_0/0.55)] transition-transform duration-300 ease-out [transform:rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] [transform-style:preserve-3d]"
        >
          {/* Window title bar */}
          <div className="flex items-center gap-1.5 border-b border-line bg-raised px-3 py-2.5">
            <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-faint/50" />
            <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-faint/50" />
            <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-accent" />
            <span className="ml-2 truncate font-mono text-[11px] text-faint">rehmat_ali · GIK Institute</span>
          </div>
          {/* Window pane: the photo sits in a slightly larger box so the parallax never shows an edge */}
          <div className="relative aspect-[4/5] overflow-hidden bg-raised">
            <div className="absolute -inset-3 transition-transform duration-300 ease-out [transform:translate3d(var(--shift-x,0px),var(--shift-y,0px),0)]">
              <Image
                src="/profile.png"
                alt="Portrait of Rehmat Ali"
                fill
                priority
                sizes="(max-width: 768px) 18rem, 22rem"
                className="object-cover object-top"
              />
            </div>
            {/* Soft glass reflection across the pane */}
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent" />
          </div>
          {/* Status strip */}
          <div className="flex items-center justify-between border-t border-line bg-raised px-3 py-2 font-mono text-[11px] text-faint">
            <span>Computer Engineering</span>
            <span className="text-accent">2023 – 2027</span>
          </div>
        </div>
      </div>
    </div>
  );
}
