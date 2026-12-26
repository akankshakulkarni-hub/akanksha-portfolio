"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";

interface AppProvidersProps {
  children: React.ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
