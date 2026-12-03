import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Minimal soft-pill pointer cursor for pointer-fine desktop devices.
 */
export const CustomCursor: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.35 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.35 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia('(pointer: fine)');
    setEnabled(finePointer.matches);

    const handleChange = (e: MediaQueryListEvent) => setEnabled(e.matches);
    finePointer.addEventListener('change', handleChange);
    return () => finePointer.removeEventListener('change', handleChange);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, [data-cursor]') as HTMLElement | null;
      if (interactiveEl) {
        setIsInteractive(true);
        setCursorLabel(interactiveEl.getAttribute('data-cursor'));
      } else {
        setIsInteractive(false);
        setCursorLabel(null);
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [enabled, mouseX, mouseY]);

  if (!enabled || prefersReduced) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
      >
        <motion.div
          animate={{
            width: cursorLabel ? 80 : isInteractive ? 38 : 24,
            height: cursorLabel ? 28 : isInteractive ? 38 : 24,
            borderColor: isInteractive || cursorLabel ? '#b98b6e' : 'rgba(22, 22, 22, 0.25)',
            backgroundColor: cursorLabel ? 'rgba(255, 253, 249, 0.94)' : 'transparent',
          }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="rounded-full border flex items-center justify-center backdrop-blur-sm shadow-sm"
        >
          {cursorLabel && (
            <span className="font-sans text-[10px] font-semibold tracking-wider uppercase text-[#161616]">
              {cursorLabel}
            </span>
          )}
        </motion.div>
      </motion.div>

      {!cursorLabel && (
        <motion.div
          style={{ x: mouseX, y: mouseY }}
          animate={{
            scale: isInteractive ? 1.4 : 1,
            backgroundColor: isInteractive ? '#b98b6e' : '#161616',
          }}
          transition={{ duration: 0.15 }}
          className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full -translate-x-1/2 -translate-y-1/2"
        />
      )}
    </div>
  );
};
