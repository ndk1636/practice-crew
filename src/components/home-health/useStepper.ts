"use client";

import { useEffect, useState } from "react";
import { useInView, usePrefersReducedMotion } from "@/components/services/useMotion";

/**
 * Auto-advancing step index. Runs only while on screen, stops for good once the
 * visitor chooses a step (until they press play), and never runs with reduced motion.
 */
export function useStepper(count: number, intervalMs: number, restingStep = 0) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touched, setTouched] = useState(false);
  const [ref, inView] = useInView<HTMLDivElement>();
  const reducedMotion = usePrefersReducedMotion();
  const running = inView && !paused && !reducedMotion;
  const shown = reducedMotion && !touched ? restingStep : step;

  useEffect(() => {
    if (!running) return;
    // The last step lingers so the finished state can be read
    const wait = step === count - 1 ? intervalMs * 1.6 : intervalMs;
    const timer = window.setTimeout(() => setStep((s) => (s + 1) % count), wait);
    return () => window.clearTimeout(timer);
  }, [running, step, count, intervalMs]);

  const select = (next: number) => {
    setStep(next);
    setTouched(true);
    setPaused(true);
  };

  return {
    ref,
    step: shown,
    paused,
    reducedMotion,
    select,
    toggle: () => setPaused((p) => !p),
  };
}
