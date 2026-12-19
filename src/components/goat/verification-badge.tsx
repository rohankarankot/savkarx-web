import { CheckCircle2, ShieldCheck } from "lucide-react";
import type { VerificationTier } from "@/lib/mock/types";
import { cn } from "@/lib/utils";

interface VerificationBadgeProps {
  tier: VerificationTier;
  size?: "sm" | "md";
  className?: string;
}

const TIER_CONFIG: Record<
  VerificationTier,
  { label: string; classes: string; doubleCheck?: boolean }
> = {
  google: {
    label: "Google ✓",
    classes: "bg-stone-100 text-stone-700 border-stone-200",
  },
  farm: {
    label: "Farm ✓",
    classes: "bg-green-100 text-green-800 border-green-200",
  },
  vet: {
    label: "Vet ✓✓",
    classes: "bg-amber-100 text-amber-900 border-amber-300",
    doubleCheck: true,
  },
};

export function VerificationBadge({
  tier,
  size = "sm",
  className,
}: VerificationBadgeProps) {
  const config = TIER_CONFIG[tier];
  const Icon = config.doubleCheck ? ShieldCheck : CheckCircle2;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border font-semibold whitespace-nowrap",
        size === "sm" ? "px-2 py-0.5 text-xs" : "px-3 py-1 text-sm",
        config.classes,
        className
      )}
    >
      <Icon
        className={cn(
          "shrink-0 text-green-700",
          size === "sm" ? "size-3.5" : "size-4"
        )}
      />
      <span>{config.label}</span>
    </span>
  );
}
