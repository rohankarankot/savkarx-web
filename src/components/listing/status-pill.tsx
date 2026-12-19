import type { ListingStatus } from "@/lib/mock/types";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<ListingStatus, { label: string; classes: string }> = {
  draft: {
    label: "Draft",
    classes: "bg-gray-100 text-gray-700 border-gray-200",
  },
  active: {
    label: "Active",
    classes: "bg-green-100 text-green-800 border-green-200",
  },
  reserved: {
    label: "Reserved",
    classes: "bg-amber-100 text-amber-800 border-amber-200",
  },
  sold: {
    label: "Sold",
    classes: "bg-blue-100 text-blue-800 border-blue-200",
  },
  expired: {
    label: "Expired",
    classes: "bg-stone-100 text-stone-600 border-stone-200",
  },
};

export function StatusPill({
  status,
  className,
}: {
  status: ListingStatus;
  className?: string;
}) {
  const cfg = STATUS_STYLES[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        cfg.classes,
        className
      )}
    >
      {cfg.label}
    </span>
  );
}
