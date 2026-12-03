import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ProjectItem } from '../../types/portfolio';
import { EASE_EDITORIAL } from '../motion/MotionPrimitives';

interface ProjectSchematicProps {
  type: ProjectItem['schematicType'];
  index: string;
  hovered?: boolean;
  compact?: boolean;
}

/**
 * Interactive vector schematic preview styled in Nova's warm cream & terracotta palette.
 */
export const ProjectSchematic: React.FC<ProjectSchematicProps> = ({
  type,
  index,
  hovered = false,
  compact = false,
}) => {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={`relative h-full w-full rounded-[1.25rem] bg-[#f4f0e9] border border-[#161616]/8 overflow-hidden flex items-center justify-center ${
        compact ? 'min-h-[144px]' : 'min-h-[240px] sm:min-h-[280px]'
      }`}
    >
      <div className="absolute inset-0 bg-tech-grid-fine opacity-70 pointer-events-none" />

      <div className="absolute top-3 left-3.5 z-10 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-[#68635d]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#b98b6e]" />
        <span>Blueprint {index}</span>
      </div>

      <motion.svg
        viewBox="0 0 400 240"
        className="relative z-10 w-[88%] h-[82%]"
        fill="none"
        animate={
          prefersReduced
            ? undefined
            : {
                scale: hovered ? 1.03 : 1,
              }
        }
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
      >
        {type === 'topology' && (
          <>
            <line x1="60" y1="120" x2="180" y2="60" stroke="#161616" strokeOpacity="0.22" />
            <line x1="60" y1="120" x2="180" y2="180" stroke="#161616" strokeOpacity="0.22" />
            <line x1="180" y1="60" x2="320" y2="120" stroke="#b98b6e" strokeOpacity="0.8" strokeWidth="1.5" />
            <line x1="180" y1="180" x2="320" y2="120" stroke="#161616" strokeOpacity="0.22" />
            <line x1="180" y1="60" x2="180" y2="180" stroke="#161616" strokeDasharray="3 4" strokeOpacity="0.25" />

            <rect x="44" y="104" width="32" height="32" rx="8" fill="#fffdf9" stroke="#161616" strokeWidth="1.2" />
            <circle cx="180" cy="60" r="16" fill="#fffdf9" stroke="#b98b6e" strokeWidth="1.75" />
            <circle cx="180" cy="180" r="14" fill="#fffdf9" stroke="#161616" strokeWidth="1.2" />
            <polygon points="320,96 344,120 320,144 296,120" fill="#fffdf9" stroke="#b98b6e" strokeWidth="1.75" />

            <motion.circle
              cx="60"
              cy="120"
              r="4"
              fill="#b98b6e"
              animate={prefersReduced ? undefined : { opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </>
        )}

        {type === 'waveform' && (
          <>
            <line x1="30" y1="120" x2="370" y2="120" stroke="#161616" strokeOpacity="0.18" strokeDasharray="4 4" />
            <motion.path
              d="M 30 120 Q 85 40 140 120 T 250 120 T 360 120"
              stroke="#b98b6e"
              strokeWidth="2.2"
              animate={
                prefersReduced
                  ? undefined
                  : {
                      d: hovered
                        ? 'M 30 120 Q 85 25 140 120 T 250 120 T 360 120'
                        : 'M 30 120 Q 85 50 140 120 T 250 120 T 360 120',
                    }
              }
              transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            />
            <path
              d="M 30 120 Q 85 180 140 120 T 250 120 T 360 120"
              stroke="#161616"
              strokeOpacity="0.3"
              strokeWidth="1.2"
            />
            {[85, 140, 195, 250, 305].map((cx, i) => (
              <circle
                key={cx}
                cx={cx}
                cy="120"
                r={i % 2 === 0 ? 4 : 2.5}
                fill={i % 2 === 0 ? '#b98b6e' : '#161616'}
              />
            ))}
          </>
        )}

        {type === 'matrix' && (
          <>
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4, 5].map((col) => {
                const x = 68 + col * 52;
                const y = 52 + row * 44;
                const isAccent = (row + col) % 5 === 0;
                return (
                  <g key={`${row}-${col}`}>
                    <rect
                      x={x - 10}
                      y={y - 10}
                      width="20"
                      height="20"
                      rx="5"
                      fill="#fffdf9"
                      stroke={isAccent ? '#b98b6e' : '#161616'}
                      strokeOpacity={isAccent ? 0.95 : 0.25}
                      strokeWidth={isAccent ? 1.6 : 1}
                    />
                    {isAccent && <circle cx={x} cy={y} r="3.5" fill="#b98b6e" />}
                  </g>
                );
              })
            )}
          </>
        )}

        {type === 'lattice' && (
          <>
            <circle cx="200" cy="120" r="76" stroke="#161616" strokeOpacity="0.18" strokeDasharray="3 5" />
            <circle cx="200" cy="120" r="46" stroke="#b98b6e" strokeOpacity="0.7" strokeWidth="1.6" />
            <polygon points="200,44 266,158 134,158" stroke="#161616" strokeOpacity="0.4" strokeWidth="1.2" />
            <polygon points="200,196 266,82 134,82" stroke="#b98b6e" strokeOpacity="0.5" strokeWidth="1.2" />
            <circle cx="200" cy="120" r="5" fill="#b98b6e" />
          </>
        )}
      </motion.svg>
    </div>
  );
};
