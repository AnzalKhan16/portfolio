import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from './MotionPrimitives';

interface PageTransitionProps {
  children: React.ReactNode;
  routeKey: string;
  routeLabel?: string;
}

/**
 * Clean, lightweight page fade & rise transition matching Nova's smooth motion.
 */
export const PageTransition: React.FC<PageTransitionProps> = ({ children, routeKey }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div key={routeKey}>{children}</div>;
  }

  return (
    <motion.div
      key={`${routeKey}-content`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
      className="relative"
    >
      {children}
    </motion.div>
  );
};
