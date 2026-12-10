import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };

interface MotionContextValue {
  scrollToTop: (immediate?: boolean) => void;
  refreshScrollTriggers: () => void;
  scrollProgress: number;
}

const MotionContext = createContext<MotionContextValue>({
  scrollToTop: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
  refreshScrollTriggers: () => ScrollTrigger.refresh(),
  scrollProgress: 0,
});

export const useMotion = () => useContext(MotionContext);

interface SmoothScrollProviderProps {
  children: React.ReactNode;
  isDisabled?: boolean;
}

export const SmoothScrollProvider: React.FC<SmoothScrollProviderProps> = ({
  children,
  isDisabled = false,
}) => {
  const lenisRef = useRef<Lenis | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || isDisabled) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    const onScroll = ({ progress }: { progress: number }) => {
      ScrollTrigger.update();
      setScrollProgress(Math.min(1, Math.max(0, progress || 0)));
    };

    lenis.on('scroll', onScroll);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.off('scroll', onScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isDisabled]);

  useEffect(() => {
    if (isDisabled) {
      setScrollProgress(0);
    }
  }, [isDisabled]);

  const scrollToTop = (immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate });
    } else {
      window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
    }
  };

  const refreshScrollTriggers = () => {
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  };

  return (
    <MotionContext.Provider value={{ scrollToTop, refreshScrollTriggers, scrollProgress }}>
      {/* Sleek top Navy-to-Gold scroll progress bar */}
      {!isDisabled && (
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-transparent"
        >
          <div
            className="h-full bg-gradient-to-r from-[#D4AF37] via-[#F2D572] to-[#B58E24] origin-left transition-transform duration-75"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      )}
      {children}
    </MotionContext.Provider>
  );
};
