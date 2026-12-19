"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  count?: number;
  interactive?: boolean;
  onChange?: (next: number) => void;
  size?: "sm" | "md";
}

export function StarRating({
  rating,
  count,
  interactive = false,
  onChange,
  size = "sm",
}: StarRatingProps) {
  const starClass = size === "sm" ? "size-4" : "size-5";

  return (
    <div className="inline-flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((value) => {
          const filled = value <= Math.round(rating);
          if (interactive && onChange) {
            return (
              <button
                key={value}
                type="button"
                onClick={() => onChange(value)}
                aria-label={`Rate ${value} stars`}
                className="flex min-h-11 min-w-9 items-center justify-center rounded-md hover:bg-stone-100"
              >
                <Star
                  className={cn(
                    starClass,
                    filled
                      ? "fill-amber-400 text-amber-400"
                      : "text-stone-300"
                  )}
                />
              </button>
            );
          }
          return (
            <Star
              key={value}
              className={cn(
                starClass,
                filled ? "fill-amber-400 text-amber-400" : "text-stone-300"
              )}
            />
          );
        })}
      </div>
      <span className="text-sm font-semibold text-stone-800">
        {rating.toFixed(1)}
      </span>
      {count !== undefined && (
        <span className="text-sm text-stone-500">({count})</span>
      )}
    </div>
  );
}
