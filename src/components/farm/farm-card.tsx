import { MapPin } from "lucide-react";
import { Link } from "@/lib/i18n";
import type { Farm } from "@/lib/mock/types";
import { VerificationBadge } from "@/components/goat/verification-badge";
import { StarRating } from "@/components/review/star-rating";

export function FarmCard({ farm }: { farm: Farm }) {
  return (
    <Link
      href={`/farms/${farm.id}`}
      className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4 transition-all hover:border-primary/40 hover:shadow-sm"
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-bold text-stone-900">{farm.name}</h3>
          <VerificationBadge tier={farm.verificationTier} size="sm" />
        </div>
        <p className="inline-flex items-center gap-1 text-sm text-stone-600">
          <MapPin className="size-4 text-stone-400" />
          {farm.village}, {farm.district}
        </p>
        <p className="line-clamp-2 text-sm text-stone-600">
          {farm.description}
        </p>
      </div>
      <div className="flex items-center justify-between border-t border-stone-100 pt-2.5 text-xs text-stone-500">
        <StarRating rating={farm.rating} count={farm.reviewCount} />
        <span>Since {farm.memberSince.slice(0, 4)}</span>
      </div>
    </Link>
  );
}
