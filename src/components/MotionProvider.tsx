"use client";

import { MotionConfig } from "motion/react";

/** Honours the visitor's prefers-reduced-motion setting site-wide. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  );
}
