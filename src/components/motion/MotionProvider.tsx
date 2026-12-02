"use client";

import React from "react";
import { LazyMotion, MotionConfig } from "motion/react";

const loadFeatures = () =>
  import("motion/react").then((mod) => mod.domAnimation);

export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures}>{children}</LazyMotion>
    </MotionConfig>
  );
};
