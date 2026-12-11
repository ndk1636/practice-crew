import React from "react";

interface AgencyIllusProps {
  className?: string;
}

export function HomeHealthAgencyIllustration({
  className = "h-auto w-full",
}: AgencyIllusProps) {
  return (
    <svg
      viewBox="0 0 360 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="360" height="150" rx="12" fill="#EAF6F4" />
      {/* Home icon with care cross */}
      <g>
        <path
          d="M36 74L84 36L132 74V118C132 121.3 129.3 124 126 124H42C38.7 124 36 121.3 36 118V74Z"
          fill="#FFFFFF"
          stroke="#102943"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <rect x="70" y="64" width="28" height="28" rx="7" fill="#EAF6F4" />
        <path
          d="M84 70V86M76 78H92"
          stroke="#007F7A"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>

      {/* Connector */}
      <path d="M132 82H164" stroke="#007F7A" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Referral Packet & Orders Card */}
      <rect
        x="166"
        y="28"
        width="166"
        height="94"
        rx="10"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
      />
      <rect x="182" y="42" width="84" height="7" rx="3.5" fill="#102943" fillOpacity="0.8" />
      <rect x="182" y="60" width="134" height="18" rx="5" fill="#EAF6F4" />
      <circle cx="195" cy="69" r="4" fill="#007F7A" />
      <rect x="206" y="66.5" width="76" height="5" rx="2.5" fill="#102943" fillOpacity="0.65" />

      <rect x="182" y="86" width="134" height="18" rx="5" fill="#F5FAF9" stroke="#D6E3E6" strokeWidth="1" />
      <circle cx="195" cy="95" r="4" fill="#102943" fillOpacity="0.3" />
      <rect x="206" y="92.5" width="90" height="5" rx="2.5" fill="#40566A" fillOpacity="0.55" />
    </svg>
  );
}

export function HomeCareAgencyIllustration({
  className = "h-auto w-full",
}: AgencyIllusProps) {
  return (
    <svg
      viewBox="0 0 360 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="360" height="150" rx="12" fill="#EAF6F4" />
      {/* Caregiver Calendar */}
      <rect
        x="34"
        y="26"
        width="160"
        height="98"
        rx="10"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
      />
      <rect x="34" y="26" width="160" height="24" rx="10" fill="#102943" />
      <rect x="34" y="40" width="160" height="10" fill="#102943" />
      <text
        x="50"
        y="42"
        fill="#FFFFFF"
        fontSize="9"
        fontFamily="sans-serif"
        fontWeight="600"
      >
        CAREGIVER SCHEDULE
      </text>
      <rect x="48" y="64" width="38" height="20" rx="4" fill="#EAF6F4" stroke="#007F7A" strokeWidth="1" />
      <rect x="95" y="64" width="38" height="20" rx="4" fill="#EAF6F4" />
      <rect x="142" y="64" width="38" height="20" rx="4" fill="#007F7A" />
      <path d="M155 74L159 78L167 70" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />

      <rect x="48" y="92" width="132" height="18" rx="4" fill="#F5FAF9" stroke="#D6E3E6" strokeWidth="1" />
      <rect x="58" y="98.5" width="76" height="5" rx="2.5" fill="#40566A" fillOpacity="0.55" />

      {/* Phone Card for Family Follow-Up */}
      <rect
        x="222"
        y="24"
        width="104"
        height="102"
        rx="14"
        fill="#FFFFFF"
        stroke="#102943"
        strokeWidth="1.5"
      />
      <rect x="256" y="33" width="36" height="4" rx="2" fill="#D6E3E6" />
      <rect x="236" y="50" width="76" height="24" rx="6" fill="#EAF6F4" />
      <circle cx="250" cy="62" r="5" fill="#007F7A" />
      <rect x="261" y="59.5" width="40" height="5" rx="2.5" fill="#102943" fillOpacity="0.7" />
      <rect x="236" y="84" width="76" height="24" rx="6" fill="#007F7A" />
      <text
        x="274"
        y="99.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8.5"
        fontFamily="sans-serif"
        fontWeight="600"
      >
        Shift Covered
      </text>
    </svg>
  );
}

export function TeamCollaborationIllustration({
  className = "h-auto w-full",
}: AgencyIllusProps) {
  return (
    <svg
      viewBox="0 0 280 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="280" height="120" rx="12" fill="#FFFFFF" fillOpacity="0.06" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.5" />
      {/* Left Teammate (Practice) */}
      <circle cx="76" cy="48" r="16" fill="#FFFFFF" fillOpacity="0.14" stroke="#7CE0DB" strokeWidth="1.5" />
      <path d="M48 92C48 76 60 66 76 66C92 66 104 76 104 92" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />

      {/* Connecting Cross */}
      <path d="M104 54H176" stroke="#7CE0DB" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="140" cy="54" r="14" fill="#007F7A" />
      <path d="M140 48V60M134 54H146" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

      {/* Right Teammate (VA) */}
      <circle cx="204" cy="48" r="16" fill="#007F7A" fillOpacity="0.35" stroke="#FFFFFF" strokeWidth="1.5" />
      <path d="M176 92C176 76 188 66 204 66C220 66 232 76 232 92" stroke="#7CE0DB" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
