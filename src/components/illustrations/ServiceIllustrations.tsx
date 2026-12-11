import React from "react";

interface ServiceIllusProps {
  className?: string;
}

export function FrontDeskIllustration({
  className = "h-28 w-full",
}: ServiceIllusProps) {
  return (
    <svg
      viewBox="0 0 320 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="320" height="112" rx="10" fill="#EAF6F4" />
      {/* Headset caller badge */}
      <rect
        x="24"
        y="22"
        width="68"
        height="68"
        rx="12"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
      />
      <path
        d="M44 58C44 47 50.3 40 58 40C65.7 40 72 47 72 58"
        stroke="#007F7A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="40" y="54" width="8" height="14" rx="4" fill="#007F7A" />
      <rect x="68" y="54" width="8" height="14" rx="4" fill="#007F7A" />
      <circle cx="58" cy="58" r="7" fill="#EAF6F4" stroke="#102943" strokeWidth="1.5" />

      {/* Connecting flow line */}
      <path
        d="M92 56H122"
        stroke="#007F7A"
        strokeWidth="1.5"
        strokeDasharray="4 3"
        strokeLinecap="round"
      />
      <circle cx="122" cy="56" r="3" fill="#007F7A" />

      {/* Schedule card */}
      <rect
        x="128"
        y="18"
        width="168"
        height="76"
        rx="10"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
      />
      <rect x="142" y="30" width="60" height="7" rx="3.5" fill="#102943" fillOpacity="0.8" />
      <rect x="242" y="29" width="40" height="9" rx="4.5" fill="#007F7A" />
      <rect x="142" y="48" width="140" height="14" rx="4" fill="#EAF6F4" />
      <rect x="150" y="52.5" width="70" height="5" rx="2.5" fill="#102943" fillOpacity="0.55" />
      <rect x="242" y="51.5" width="32" height="7" rx="3.5" fill="#007F7A" />
      <rect x="142" y="68" width="140" height="14" rx="4" fill="#F5FAF9" stroke="#D6E3E6" strokeWidth="1" />
      <rect x="150" y="72.5" width="54" height="5" rx="2.5" fill="#40566A" fillOpacity="0.45" />
    </svg>
  );
}

export function IntakeReferralIllustration({
  className = "h-28 w-full",
}: ServiceIllusProps) {
  return (
    <svg
      viewBox="0 0 320 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="320" height="112" rx="10" fill="#EAF6F4" />
      {/* Referral document */}
      <rect
        x="28"
        y="16"
        width="82"
        height="80"
        rx="8"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
      />
      <path d="M44 36H94M44 50H88M44 64H74" stroke="#40566A" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="88" cy="74" r="10" fill="#007F7A" />
      <path d="M84 74L87 77L92 71" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />

      {/* Progress Ring Card */}
      <rect
        x="128"
        y="18"
        width="164"
        height="76"
        rx="10"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
      />
      <circle cx="164" cy="56" r="21" stroke="#EAF6F4" strokeWidth="5" />
      <path
        d="M164 35A21 21 0 1 1 145.8 66.5"
        stroke="#007F7A"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <text
        x="164"
        y="59.5"
        textAnchor="middle"
        fill="#102943"
        fontSize="10"
        fontFamily="sans-serif"
        fontWeight="700"
      >
        2/3
      </text>
      <rect x="200" y="38" width="74" height="6" rx="3" fill="#102943" fillOpacity="0.8" />
      <rect x="200" y="52" width="60" height="5" rx="2.5" fill="#007F7A" />
      <rect x="200" y="65" width="70" height="5" rx="2.5" fill="#D6E3E6" />
    </svg>
  );
}

export function InsuranceAuthIllustration({
  className = "h-28 w-full",
}: ServiceIllusProps) {
  return (
    <svg
      viewBox="0 0 320 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="320" height="112" rx="10" fill="#EAF6F4" />
      {/* Shield badge */}
      <path
        d="M66 20L98 32V56C98 76 84 88 66 94C48 88 34 76 34 56V32L66 20Z"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M54 57L62 65L79 47"
        stroke="#007F7A"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Masked ID card */}
      <rect
        x="118"
        y="20"
        width="174"
        height="72"
        rx="10"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
      />
      <rect x="134" y="33" width="66" height="6" rx="3" fill="#102943" fillOpacity="0.8" />
      <rect x="228" y="31" width="50" height="10" rx="5" fill="#EAF6F4" stroke="#007F7A" strokeWidth="1" />
      <rect x="134" y="51" width="144" height="24" rx="6" fill="#F5FAF9" stroke="#D6E3E6" strokeWidth="1" />
      <text
        x="146"
        y="66.5"
        fill="#40566A"
        fontSize="10"
        fontFamily="monospace"
        fontWeight="600"
      >
        ID: •••• 4821
      </text>
      <circle cx="264" cy="63" r="5" fill="#007F7A" />
    </svg>
  );
}

export function BackOfficeIllustration({
  className = "h-28 w-full",
}: ServiceIllusProps) {
  return (
    <svg
      viewBox="0 0 320 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="320" height="112" rx="10" fill="#EAF6F4" />
      {/* Three stacked queue cards */}
      <rect
        x="28"
        y="20"
        width="264"
        height="22"
        rx="6"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
      />
      <rect x="40" y="28" width="90" height="6" rx="3" fill="#102943" fillOpacity="0.7" />
      <rect x="234" y="26" width="46" height="10" rx="5" fill="#007F7A" />

      <rect
        x="28"
        y="48"
        width="264"
        height="22"
        rx="6"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
      />
      <rect x="40" y="56" width="110" height="6" rx="3" fill="#40566A" fillOpacity="0.6" />
      <rect x="234" y="54" width="46" height="10" rx="5" fill="#EAF6F4" stroke="#007F7A" strokeWidth="1" />

      <rect
        x="28"
        y="76"
        width="264"
        height="22"
        rx="6"
        fill="#FFFFFF"
        stroke="#D6E3E6"
        strokeWidth="1.5"
      />
      <rect x="40" y="84" width="76" height="6" rx="3" fill="#40566A" fillOpacity="0.45" />
      <rect x="234" y="82" width="46" height="10" rx="5" fill="#102943" fillOpacity="0.12" />
    </svg>
  );
}
