import React from "react";
import { Pause, Play } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

export function PauseButton({
  paused,
  onToggle,
  label,
  className,
}: {
  paused: boolean;
  onToggle: () => void;
  label: string;
  className?: string;
}) {
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-2 text-xs font-semibold",
        className
      )}
    >
      <Icon size={12} weight="fill" aria-hidden="true" />
      {paused ? "Play" : "Pause"} {label}
    </button>
  );
}
