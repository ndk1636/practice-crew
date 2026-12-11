import React from "react";
import type { ServiceIconKey } from "@/lib/wp/types";

export function ServiceIcon({
  iconKey,
  className = "h-7 w-7",
}: {
  iconKey: ServiceIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case "front-desk":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="4"
            y="6"
            width="24"
            height="17"
            rx="3"
            stroke="#102943"
            strokeWidth="1.75"
          />
          <path
            d="M11 26H21"
            stroke="#102943"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M16 23V26"
            stroke="#102943"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M11.5 14.5C11.5 12.015 13.515 10 16 10C18.485 10 20.5 12.015 20.5 14.5"
            stroke="#007F7A"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="16" cy="15.5" r="2" fill="#007F7A" />
        </svg>
      );
    case "intake":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M8 5H20L25 10V26C25 26.552 24.552 27 24 27H8C7.448 27 7 26.552 7 26V6C7 5.448 7.448 5 8 5Z"
            stroke="#102943"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M20 5V10H25"
            stroke="#102943"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 15.5H20.5"
            stroke="#007F7A"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M11.5 20.5H16.5"
            stroke="#007F7A"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M19 20.5L20.5 22L23 19"
            stroke="#007F7A"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "insurance":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M16 4L26 8V15.5C26 21.5 21.7 26.2 16 28C10.3 26.2 6 21.5 6 15.5V8L16 4Z"
            stroke="#102943"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M12 16L14.8 18.8L20.5 13"
            stroke="#007F7A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "back-office":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="5"
            y="6"
            width="22"
            height="7"
            rx="2"
            stroke="#102943"
            strokeWidth="1.75"
          />
          <rect
            x="5"
            y="19"
            width="22"
            height="7"
            rx="2"
            stroke="#102943"
            strokeWidth="1.75"
          />
          <path
            d="M16 13V19"
            stroke="#007F7A"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="9.5" cy="9.5" r="1.25" fill="#007F7A" />
          <circle cx="9.5" cy="22.5" r="1.25" fill="#007F7A" />
        </svg>
      );
  }
}
