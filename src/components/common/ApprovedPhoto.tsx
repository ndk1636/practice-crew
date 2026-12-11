import React from "react";
import Image from "next/image";
import fs from "node:fs";
import path from "node:path";

export type ApprovedPhotoSlot =
  | "hero-team.jpg"
  | "front-desk.jpg"
  | "home-care.jpg"
  | "about-team.jpg";

interface ApprovedPhotoProps {
  slot: ApprovedPhotoSlot;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
  fallback: React.ReactNode;
}

/**
 * Server Component photo slot:
 * Renders a `next/image` asset ONLY if the approved file exists under `/public/photos/`.
 * Otherwise renders the matching crisp SVG illustration fallback with zero 404s.
 */
export function ApprovedPhoto({
  slot,
  alt,
  width,
  height,
  priority = false,
  className = "aspect-[4/3] w-full rounded-xl object-cover sm:aspect-[16/10]",
  fallback,
}: ApprovedPhotoProps) {
  const filePath = path.join(process.cwd(), "public", "photos", slot);
  const exists = fs.existsSync(filePath);

  if (!exists) {
    return <>{fallback}</>;
  }

  return (
    <Image
      src={`/photos/${slot}`}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      sizes="(max-width: 768px) 100vw, 50vw"
      className={className}
    />
  );
}
