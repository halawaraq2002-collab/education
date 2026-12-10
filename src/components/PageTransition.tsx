import React, { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsapSetup';

interface PageTransitionProps {
  viewKey: string;
  children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ viewKey, children }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const isFirstMount = useRef(true);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const curtain = curtainRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        if (!isFirstMount.current && curtain) {
          // Subtle Navy & Gold page transition sweep
          gsap.fromTo(
            curtain,
            { scaleX: 1, opacity: 0.92, transformOrigin: 'right center' },
            {
              scaleX: 0,
              opacity: 0,
              duration: 0.52,
              ease: 'power3.inOut',
              clearProps: 'transform,opacity',
            }
          );
        }

        gsap.fromTo(
          container,
          {
            opacity: 0,
            y: isFirstMount.current ? 14 : 24,
          },
          {
            opacity: 1,
            y: 0,
            duration: isFirstMount.current ? 0.5 : 0.55,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            onComplete: () => {
              ScrollTrigger.refresh();
            },
          }
        );
      }, containerRef);

      isFirstMount.current = false;
      return () => ctx.revert();
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      ScrollTrigger.refresh();
    });

    return () => {
      mm.revert();
    };
  }, [viewKey]);

  return (
    <div className="relative flex-1 flex flex-col">
      {/* Navy & Gold Transition Overlay Curtain */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="fixed inset-x-0 top-[104px] bottom-0 z-30 pointer-events-none opacity-0 bg-gradient-to-br from-[#061124] via-[#0F274A] to-[#1A3F73] border-t-2 border-[#D4AF37]"
      />
      <div ref={containerRef} className="flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
};
