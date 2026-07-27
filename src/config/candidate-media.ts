/**
 * Mídia do candidato — ponto único de troca por cliente.
 * null = usa fallback visual premium (sem foto de pessoa).
 */
export type CandidateMediaSlot =
  | "heroDesktop"
  | "heroMobile"
  | "biography"
  | "profile"
  | "about"
  | "participate"
  | "socialShare";

export const candidateMedia: Record<CandidateMediaSlot, string | null> = {
  heroDesktop: null,
  heroMobile: null,
  biography: null,
  profile: null,
  about: null,
  participate: null,
  socialShare: null,
};

/**
 * Fundo institucional (cidade / ponte / atmosfera).
 * Sem fotografia de pessoa — seguro para demo comercial.
 */
export const placeMedia = {
  heroBackground: "/hero/place.jpg",
} as const;

export function resolveCandidateMedia(slot: CandidateMediaSlot): string | null {
  const src = candidateMedia[slot];
  if (!src?.trim()) return null;
  return src.trim();
}

export function hasCandidateMedia(slot: CandidateMediaSlot): boolean {
  return Boolean(resolveCandidateMedia(slot));
}
