import React from "react";

interface IllustrationProps {
  className?: string;
  decorative?: boolean;
  title?: string;
}

/**
 * Flat-vector Hero illustration: dedicated healthcare virtual assistant at a desk
 * with headset and dual monitors (schedule + referral checklist), healthcare cross
 * badge, and strictly fake placeholder lines ("Patient A", masked items).
 */
export function HeroAssistantIllustration({
  className = "h-auto w-full",
  decorative = false,
  title = "Dedicated healthcare virtual assistant answering patient calls and scheduling visits",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 560 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={decorative || undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
    >
      {!decorative && <title>{title}</title>}

      {/* Soft mint architectural backdrop */}
      <rect x="20" y="20" width="520" height="320" rx="20" fill="#EAF6F4" />
      <circle cx="468" cy="74" r="36" fill="#FFFFFF" fillOpacity="0.65" />
      <circle cx="78" cy="284" r="44" fill="#FFFFFF" fillOpacity="0.55" />

      {/* Healthcare cross badge */}
      <g>
        <rect
          x="456"
          y="46"
          width="48"
          height="48"
          rx="12"
          fill="#FFFFFF"
          stroke="#D6E3E6"
          strokeWidth="1.5"
        />
        <path
          d="M476 58H484V66H492V74H484V82H476V74H468V66H476V58Z"
          fill="#007F7A"
        />
      </g>

      {/* Left Monitor: Schedule */}
      <g>
        <rect
          x="52"
          y="88"
          width="172"
          height="122"
          rx="10"
          fill="#FFFFFF"
          stroke="#102943"
          strokeWidth="1.5"
        />
        <rect x="52" y="88" width="172" height="22" rx="10" fill="#102943" />
        <rect x="52" y="100" width="172" height="10" fill="#102943" />
        <circle cx="66" cy="99" r="3" fill="#7CE0DB" />
        <text
          x="76"
          y="102.5"
          fill="#FFFFFF"
          fontSize="8.5"
          fontFamily="sans-serif"
          fontWeight="600"
        >
          SCHEDULE
        </text>
        {/* Fake schedule slots */}
        <rect x="64" y="122" width="148" height="20" rx="5" fill="#EAF6F4" />
        <rect x="72" y="129" width="52" height="6" rx="3" fill="#102943" fillOpacity="0.7" />
        <rect x="166" y="128" width="36" height="8" rx="4" fill="#007F7A" />

        <rect x="64" y="148" width="148" height="20" rx="5" fill="#F5FAF9" stroke="#D6E3E6" strokeWidth="1" />
        <rect x="72" y="155" width="64" height="6" rx="3" fill="#40566A" fillOpacity="0.6" />
        <rect x="166" y="154" width="36" height="8" rx="4" fill="#007F7A" fillOpacity="0.25" />

        <rect x="64" y="174" width="148" height="20" rx="5" fill="#F5FAF9" stroke="#D6E3E6" strokeWidth="1" />
        <rect x="72" y="181" width="44" height="6" rx="3" fill="#40566A" fillOpacity="0.5" />
        <rect x="166" y="180" width="36" height="8" rx="4" fill="#102943" fillOpacity="0.15" />

        {/* Monitor stand */}
        <path d="M138 210V236M116 236H160" stroke="#102943" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Right Monitor: Referral Checklist */}
      <g>
        <rect
          x="336"
          y="104"
          width="172"
          height="118"
          rx="10"
          fill="#FFFFFF"
          stroke="#102943"
          strokeWidth="1.5"
        />
        <rect x="336" y="104" width="172" height="22" rx="10" fill="#007F7A" />
        <rect x="336" y="116" width="172" height="10" fill="#007F7A" />
        <text
          x="350"
          y="118.5"
          fill="#FFFFFF"
          fontSize="8.5"
          fontFamily="sans-serif"
          fontWeight="600"
        >
          REFERRAL CHECKLIST
        </text>
        {/* Fake rows */}
        <circle cx="356" cy="144" r="6" fill="#EAF6F4" stroke="#007F7A" strokeWidth="1.5" />
        <path d="M353.5 144L355.5 146L359 142" stroke="#007F7A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="370" y="141" width="90" height="6" rx="3" fill="#102943" fillOpacity="0.7" />

        <circle cx="356" cy="168" r="6" fill="#EAF6F4" stroke="#007F7A" strokeWidth="1.5" />
        <path d="M353.5 168L355.5 170L359 166" stroke="#007F7A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="370" y="165" width="76" height="6" rx="3" fill="#102943" fillOpacity="0.55" />

        <circle cx="356" cy="192" r="6" fill="#FFFFFF" stroke="#40566A" strokeWidth="1.5" />
        <rect x="370" y="189" width="104" height="6" rx="3" fill="#40566A" fillOpacity="0.45" />

        {/* Progress bar */}
        <rect x="350" y="207" width="144" height="5" rx="2.5" fill="#EAF6F4" />
        <rect x="350" y="207" width="96" height="5" rx="2.5" fill="#007F7A" />

        {/* Monitor stand */}
        <path d="M422 222V236M400 236H444" stroke="#102943" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Center Desk Surface */}
      <rect x="38" y="236" width="484" height="14" rx="7" fill="#102943" />
      <rect x="68" y="250" width="14" height="68" rx="4" fill="#102943" fillOpacity="0.16" />
      <rect x="478" y="250" width="14" height="68" rx="4" fill="#102943" fillOpacity="0.16" />

      {/* Virtual Assistant Figure with Headset */}
      <g>
        {/* Shoulders / Torso */}
        <path
          d="M214 236C214 198 242 178 280 178C318 178 346 198 346 236H214Z"
          fill="#007F7A"
          stroke="#102943"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Collar accent */}
        <path
          d="M262 178L280 202L298 178"
          fill="#FFFFFF"
          stroke="#102943"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Head */}
        <circle
          cx="280"
          cy="140"
          r="28"
          fill="#FFFFFF"
          stroke="#102943"
          strokeWidth="1.5"
        />
        {/* Hair arc */}
        <path
          d="M252 138C252 120 264 110 280 110C296 110 308 120 308 138C300 129 290 126 280 126C270 126 260 129 252 138Z"
          fill="#102943"
        />
        {/* Calm smile */}
        <path
          d="M273 149C276 152 284 152 287 149"
          stroke="#102943"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Eyes */}
        <circle cx="271" cy="140" r="2" fill="#102943" />
        <circle cx="289" cy="140" r="2" fill="#102943" />

        {/* Headset Band & Earcup + Mic */}
        <path
          d="M249 140C249 121 262.8 107 280 107C297.2 107 311 121 311 140"
          stroke="#007F7A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <rect
          x="244"
          y="133"
          width="9"
          height="16"
          rx="4.5"
          fill="#007F7A"
          stroke="#102943"
          strokeWidth="1.5"
        />
        <path
          d="M248 149C248 156 260 158 271 157"
          stroke="#102943"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="272" cy="157" r="2.5" fill="#007F7A" />
      </g>

      {/* Subtle Laptop Keyboard on center desk */}
      <path
        d="M248 236L256 226H304L312 236H248Z"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Coffee Mug */}
      <rect
        x="192"
        y="218"
        width="18"
        height="18"
        rx="4"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
      />
      <path
        d="M210 222H214C216 222 216 230 214 230H210"
        stroke="#102943"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Plant on left */}
      <path
        d="M84 220H104L101 236H87L84 220Z"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M94 220C94 210 86 206 82 206C82 212 87 216 94 220Z"
        fill="#007F7A"
      />
      <path
        d="M94 220C94 208 102 204 108 204C108 212 102 216 94 220Z"
        fill="#007F7A"
        fillOpacity="0.7"
      />

      {/* Bottom caption badge inside SVG */}
      <rect
        x="196"
        y="272"
        width="168"
        height="34"
        rx="8"
        fill="#FFFFFF"
        stroke="#D6E3E6"
        strokeWidth="1.5"
      />
      <circle cx="214" cy="289" r="5" fill="#007F7A" />
      <rect x="226" y="285" width="76" height="8" rx="4" fill="#102943" fillOpacity="0.8" />
      <rect x="310" y="285" width="40" height="8" rx="4" fill="#EAF6F4" stroke="#007F7A" strokeWidth="1" />
    </svg>
  );
}
