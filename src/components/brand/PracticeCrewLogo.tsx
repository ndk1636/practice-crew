import React from "react";

interface LogoProps {
  variant?: "horizontal" | "reversed" | "mark";
  showTagline?: boolean;
  className?: string;
}

/**
 * PracticeCrew brand mark: two teammate figures (Navy + Teal) with a centered
 * healthcare cross above, matching the official PracticeCrew logo lockup.
 */
export function PracticeCrewMark({
  reversed = false,
  className = "h-10 w-11",
}: {
  reversed?: boolean;
  className?: string;
}) {
  const navyFill = reversed ? "#FFFFFF" : "#102943";
  const tealFill = reversed ? "#7CE0DB" : "#007F7A";

  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Healthcare Cross */}
      <path
        d="M29.5 4H34.5V10.5H41V15.5H34.5V22H29.5V15.5H23V10.5H29.5V4Z"
        fill={tealFill}
      />
      {/* Left Teammate (Navy) */}
      <circle cx="18.5" cy="26.5" r="6.5" fill={navyFill} />
      <path
        d="M5 49.5C5 41.768 11.044 35.5 18.5 35.5C25.956 35.5 32 41.768 32 49.5V51H5V49.5Z"
        fill={navyFill}
      />
      {/* Right Teammate (Teal) */}
      <circle cx="45.5" cy="26.5" r="6.5" fill={tealFill} />
      <path
        d="M32 49.5C32 41.768 38.044 35.5 45.5 35.5C52.956 35.5 59 41.768 59 49.5V51H32V49.5Z"
        fill={tealFill}
      />
    </svg>
  );
}

export function PracticeCrewLogo({
  variant = "horizontal",
  showTagline = true,
  className = "",
}: LogoProps) {
  if (variant === "mark") {
    return <PracticeCrewMark className={className || "h-10 w-11"} />;
  }

  const isReversed = variant === "reversed";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <PracticeCrewMark
        reversed={isReversed}
        className="h-9 w-10 shrink-0 sm:h-10 sm:w-11"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-extrabold tracking-tight sm:text-[1.5rem]">
          <span className={isReversed ? "text-white" : "text-navy"}>
            Practice
          </span>
          <span className={isReversed ? "text-[#7CE0DB]" : "text-teal"}>
            Crew
          </span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 font-sans text-[0.7rem] font-medium tracking-[0.01em] sm:text-[0.74rem] ${
              isReversed ? "text-white/80" : "text-navy/85"
            }`}
          >
            Healthcare Virtual Assistants
          </span>
        )}
      </span>
    </span>
  );
}
