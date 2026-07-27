import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

type Props = {
  className?: string;
  size?: "sm" | "md" | "lg";
  priority?: boolean;
  /** `light` = texto claro (fundo escuro). `dark` = texto escuro (fundo claro). */
  variant?: "light" | "dark";
  /** Quando o logo está dentro de um link com aria-label. */
  decorative?: boolean;
};

const sizeMap = {
  sm: "text-base tracking-tight",
  md: "text-lg tracking-tight sm:text-xl",
  lg: "text-xl tracking-tight sm:text-2xl",
} as const;

export function BrandLogo({
  className,
  size = "md",
  priority: _priority = false,
  variant = "dark",
  decorative = false,
}: Props) {
  return (
    <span
      className={cn(
        "brand-logo inline-flex items-center font-display font-extrabold leading-none",
        variant === "light" ? "text-white" : "text-[var(--ink)]",
        sizeMap[size],
        className,
      )}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : siteConfig.candidate.ballotName}
      role={decorative ? undefined : "img"}
    >
      {siteConfig.candidate.ballotName}
    </span>
  );
}
