"use client";

import Image from "next/image";
import { useState } from "react";
import {
  type CandidateMediaSlot,
  resolveCandidateMedia,
} from "@/config/candidate-media";
import { CandidateMediaFallback } from "@/components/candidate-media-fallback";
import { cn } from "@/lib/utils";

type FallbackVariant = "portrait" | "square" | "wide" | "card";

type Props = {
  slot: CandidateMediaSlot;
  alt: string;
  className?: string;
  imageClassName?: string;
  fallbackVariant?: FallbackVariant;
  fallbackCaption?: string;
  /** Proporção do frame (evita layout shift). */
  aspectRatio?: `${number} / ${number}` | string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  quality?: number;
};

/**
 * Renderiza foto do candidato quando configurada; senão, fallback premium.
 * Em erro de carregamento, troca automaticamente para o fallback.
 */
export function CandidateMedia({
  slot,
  alt,
  className,
  imageClassName,
  fallbackVariant = "portrait",
  fallbackCaption,
  aspectRatio = "4 / 5",
  fill = true,
  width,
  height,
  sizes = "(max-width: 768px) 90vw, 400px",
  priority = false,
  quality = 80,
}: Props) {
  const src = resolveCandidateMedia(slot);
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;

  return (
    <div
      className={cn("candidate-media", className)}
      style={{ aspectRatio }}
      data-slot={slot}
      data-has-image={showImage ? "true" : "false"}
    >
      {showImage && src ? (
        <Image
          src={src}
          alt={alt}
          fill={fill}
          width={fill ? undefined : width}
          height={fill ? undefined : height}
          sizes={sizes}
          priority={priority}
          quality={quality}
          className={cn("candidate-media-img", imageClassName)}
          onError={() => setFailed(true)}
        />
      ) : (
        <CandidateMediaFallback
          variant={fallbackVariant}
          caption={fallbackCaption}
          className="candidate-media-fallback-fill"
        />
      )}
    </div>
  );
}
