import React, { useEffect, useRef, useState } from 'react';
import { onLenisScroll, getLenis } from '../utils/lenis';

export const ScrollProgressBar: React.FC = () => {
  const barRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [ariaProgress, setAriaProgress] = useState(0);

  useEffect(() => {
    let animationFrameId: number | null = null;
    let targetProgress = 0;

    const applyProgress = (progressValue: number) => {
      const clamped = Math.min(Math.max(progressValue, 0), 1);
      targetProgress = clamped;

      if (animationFrameId !== null) return;

      animationFrameId = requestAnimationFrame(() => {
        animationFrameId = null;

        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${targetProgress})`;
          // Show subtle glow head only when past 0.5% scroll
          if (glowRef.current) {
            glowRef.current.style.opacity = targetProgress > 0.005 ? '1' : '0';
          }
        }

        // Update ARIA value in whole percentages
        const rounded = Math.round(targetProgress * 100);
        setAriaProgress(rounded);
      });
    };

    // Calculate initial progress right away
    const calculateNativeProgress = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const current = window.scrollY || window.pageYOffset || 0;
        return current / scrollHeight;
      }
      return 0;
    };

    // Check if Lenis already has a progress value
    const lenis = getLenis();
    if (lenis && typeof lenis.progress === 'number') {
      applyProgress(lenis.progress);
    } else {
      applyProgress(calculateNativeProgress());
    }

    // Subscribe to Lenis kinetic scroll updates
    const unsubscribeLenis = onLenisScroll((lenisInstance) => {
      if (typeof lenisInstance.progress === 'number') {
        applyProgress(lenisInstance.progress);
      }
    });

    // Native scroll fallback (e.g. if Lenis is temporarily stopped or during initial paint)
    const handleNativeScroll = () => {
      // If Lenis is active, its RAF handles it; but this ensures zero latency fallback
      const lenisCurrent = getLenis();
      if (!lenisCurrent || lenisCurrent.isStopped) {
        applyProgress(calculateNativeProgress());
      }
    };

    window.addEventListener('scroll', handleNativeScroll, { passive: true });
    window.addEventListener('resize', handleNativeScroll, { passive: true });

    return () => {
      unsubscribeLenis();
      window.removeEventListener('scroll', handleNativeScroll);
      window.removeEventListener('resize', handleNativeScroll);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuenow={ariaProgress}
      aria-valuemin={0}
      aria-valuemax={100}
      className="fixed top-0 left-0 right-0 w-full h-[3px] z-[100] pointer-events-none select-none overflow-visible"
    >
      {/* Subtle track background */}
      <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-[1px]" />

      {/* Progress fill bar */}
      <div
        ref={barRef}
        style={{
          transform: 'scaleX(0)',
          transformOrigin: '0% 50%',
          willChange: 'transform',
        }}
        className="relative h-full w-full bg-gradient-to-r from-[#F0DB73] via-[#C6DF6F] to-[#87D67C] transition-transform duration-75 ease-out shadow-[0_1px_10px_rgba(198,223,111,0.45)]"
      >
        {/* Animated light shimmer traveling across the active bar */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2.5s_infinite_linear]" />

        {/* Luminous glowing leading-edge tip */}
        <div
          ref={glowRef}
          style={{ opacity: 0 }}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 flex items-center justify-center transition-opacity duration-200"
        >
          {/* Outer intense warm halo */}
          <div className="w-4 h-4 rounded-full bg-[#C6DF6F]/60 blur-[4px] animate-pulse" />
          {/* Mid glow */}
          <div className="absolute w-2.5 h-2.5 rounded-full bg-[#F0DB73] blur-[1px] shadow-[0_0_10px_#F0DB73,0_0_18px_#87D67C]" />
          {/* Core bright spark */}
          <div className="absolute w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_4px_#ffffff]" />
        </div>
      </div>
    </div>
  );
};
