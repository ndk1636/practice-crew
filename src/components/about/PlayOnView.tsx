"use client";

import React from "react";
import { useInView } from "@/components/services/useMotion";
import motion from "@/components/services/services.module.css";
import { cn } from "@/lib/cn";

/** Starts the child animations the first time this block is scrolled into view. */
export function PlayOnView({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLDivElement>(true);

  return (
    <div ref={ref} className={cn(className, inView && motion.play)}>
      {children}
    </div>
  );
}
