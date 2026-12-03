import React from 'react';

/**
 * Warm ivory & cream Nova ambient backdrop with soft radial depth.
 */
export const TechnicalBackdrop: React.FC = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#fffdf9]">
      {/* Warm terracotta & cream ambient glow */}
      <div
        className="absolute -top-40 right-[-8%] h-[560px] w-[560px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(185,139,110,0.16) 0%, rgba(244,240,233,0.45) 55%, transparent 75%)',
        }}
      />
      <div
        className="absolute bottom-[-180px] left-[-10%] h-[520px] w-[520px] rounded-full opacity-75 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(244,240,233,0.9) 0%, rgba(255,253,249,0) 70%)',
        }}
      />

      {/* Subtle warm paper grain */}
      <div className="grain-overlay absolute inset-0" />
    </div>
  );
};
