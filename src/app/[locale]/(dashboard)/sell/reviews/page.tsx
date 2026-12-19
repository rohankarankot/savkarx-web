"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getReviewsByFarmId, replyToFarmReview } from "@/lib/mock/api";
import { useMockAuth } from "@/lib/mock/auth";
import { ReviewList } from "@/components/review/review-list";
import { Skeleton } from "@/components/ui/skeleton";

export default function SellerReviewsPage() {
  const { user } = useMockAuth();
  const queryClient = useQueryClient();
  const farmId = user?.farmId ?? "farm-1";

  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ["farm-reviews", farmId],
    queryFn: () => getReviewsByFarmId(farmId),
  });

  async function handleReply(reviewId: string, reply: string) {
    await replyToFarmReview(reviewId, reply);
    toast.success("Reply posted");
    queryClient.invalidateQueries({ queryKey: ["farm-reviews", farmId] });
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
          Buyer Reviews
        </h1>
        <p className="text-base text-stone-600">
          Reply to buyer feedback (one reply per review).
        </p>
      </div>

      {isLoading ? (
        <Skeleton className="h-48 w-full rounded-xl" />
      ) : (
        <ReviewList reviews={reviews} canReply onReply={handleReply} />
      )}
    </div>
  );
}
