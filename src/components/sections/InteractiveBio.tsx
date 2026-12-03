import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from '../motion/MotionPrimitives';

export interface BioToken {
  text: string;
  interactive?: boolean;
  code?: string;
  detail?: string;
  accent?: boolean;
}

export interface BioParagraph {
  id: string;
  segments: BioToken[];
}

interface InteractiveBioProps {
  paragraphs: BioParagraph[];
  size?: 'hero' | 'editorial';
  showControls?: boolean;
}

/**
 * Clean editorial biography component styled to match Nova's calm, refined typography.
 */
export const InteractiveBio: React.FC<InteractiveBioProps> = ({
  paragraphs,
  size = 'editorial',
}) => {
  const prefersReduced = useReducedMotion();

  const textSizeClasses =
    size === 'hero'
      ? 'text-lg sm:text-xl lg:text-[1.22rem] leading-[1.65]'
      : 'text-base sm:text-lg lg:text-[1.125rem] leading-[1.7]';

  return (
    <div className="space-y-4">
      {paragraphs.map((paragraph, pIdx) => (
        <motion.p
          key={paragraph.id}
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, delay: pIdx * 0.08, ease: EASE_EDITORIAL }}
          className={`font-sans font-normal tracking-[-0.01em] text-[#161616]/75 ${textSizeClasses}`}
        >
          {paragraph.segments.map((seg, sIdx) => {
            if (seg.accent) {
              return (
                <span key={sIdx} className="font-semibold text-[#b98b6e]">
                  {seg.text}
                </span>
              );
            }
            if (seg.interactive) {
              return (
                <span key={sIdx} className="font-semibold text-[#161616]">
                  {seg.text}
                </span>
              );
            }
            return <span key={sIdx}>{seg.text}</span>;
          })}
        </motion.p>
      ))}
    </div>
  );
};
