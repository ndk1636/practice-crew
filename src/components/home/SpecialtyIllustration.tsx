import React from "react";
import type { SpecialtyIllustrationKey } from "@/lib/wp/types";

export function SpecialtyIllustration({
  type,
  className = "h-12 w-12",
}: {
  type: SpecialtyIllustrationKey;
  className?: string;
}) {
  if (type === "home-health") {
    return (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect width="48" height="48" rx="10" fill="#EAF6F4" />
        <path
          d="M12 22L24 12L36 22V35C36 35.552 35.552 36 35 36H13C12.448 36 12 35.552 12 35V22Z"
          stroke="#102943"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M24 20V29M19.5 24.5H28.5"
          stroke="#007F7A"
          strokeWidth="2.25"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="10" fill="#EAF6F4" />
      <rect
        x="12"
        y="14"
        width="24"
        height="22"
        rx="3"
        stroke="#102943"
        strokeWidth="1.75"
      />
      <path
        d="M18 11V16M30 11V16M12 21H36"
        stroke="#102943"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M19.5 28.5L22.5 31.5L29 25"
        stroke="#007F7A"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
