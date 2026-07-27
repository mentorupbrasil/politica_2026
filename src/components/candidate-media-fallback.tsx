import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

type FallbackVariant = "portrait" | "square" | "wide" | "card";

type Props = {
  className?: string;
  variant?: FallbackVariant;
  /** Texto decorativo opcional (ex.: cidade). */
  caption?: string;
  decorative?: boolean;
};

/**
 * Placeholder premium neutro — gradiente, formas abstratas e iniciais.
 * Sem rosto, sem ícone de imagem quebrada, sem “sem foto”.
 */
export function CandidateMediaFallback({
  className,
  variant = "portrait",
  caption,
  decorative = true,
}: Props) {
  const initials = siteConfig.candidate.initials;

  return (
    <div
      className={cn("candidate-media-fallback", `candidate-media-fallback--${variant}`, className)}
      role={decorative ? "presentation" : "img"}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : caption || siteConfig.candidate.ballotName}
    >
      <span className="candidate-media-fallback-glow candidate-media-fallback-glow--a" aria-hidden />
      <span className="candidate-media-fallback-glow candidate-media-fallback-glow--b" aria-hidden />
      <span className="candidate-media-fallback-arc candidate-media-fallback-arc--yellow" aria-hidden />
      <span className="candidate-media-fallback-arc candidate-media-fallback-arc--green" aria-hidden />
      <span className="candidate-media-fallback-grid" aria-hidden />
      <span className="candidate-media-fallback-mark" aria-hidden>
        {initials}
      </span>
      {caption ? <span className="candidate-media-fallback-caption">{caption}</span> : null}
    </div>
  );
}
