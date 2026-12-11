import React from "react";

export function SectionDivider({
  fill = "#FFFFFF",
  bg = "#EAF6F4",
  flip = false,
}: {
  fill?: string;
  bg?: string;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden leading-none"
      style={{ backgroundColor: bg }}
    >
      <svg
        viewBox="0 0 1440 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`block h-6 w-full sm:h-9 ${flip ? "rotate-180" : ""}`}
        preserveAspectRatio="none"
      >
        <path
          d="M0 36L1440 36L1440 6C1140 34 300 34 0 6L0 36Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
