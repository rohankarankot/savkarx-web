import type { LucideIcon } from "lucide-react";
import { Link } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
      <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-stone-100 text-stone-500">
        <Icon className="size-7" />
      </div>
      <h3 className="text-lg font-bold text-stone-900">{title}</h3>
      <p className="mt-1.5 max-w-md text-base text-stone-600">{description}</p>
      {action && (
        <div className="mt-6">
          {action.href ? (
            <Link
              href={action.href}
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
            >
              {action.label}
            </Link>
          ) : (
            <Button
              onClick={action.onClick}
              className="min-h-11 rounded-xl px-6 text-sm font-semibold normal-case tracking-normal"
            >
              {action.label}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
