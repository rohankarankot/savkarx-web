"use client";

import { useState } from "react";
import { MessageSquare } from "lucide-react";
import type { Review } from "@/lib/mock/types";
import { StarRating } from "@/components/review/star-rating";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface ReviewListProps {
  reviews: Review[];
  canReply?: boolean;
  onReply?: (reviewId: string, reply: string) => Promise<void>;
}

export function ReviewList({
  reviews,
  canReply = false,
  onReply,
}: ReviewListProps) {
  const [replyingId, setReplyingId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (reviews.length === 0) {
    return (
      <p className="rounded-xl border border-stone-200 bg-white p-6 text-center text-sm text-stone-500">
        No reviews yet.
      </p>
    );
  }

  async function handleSubmitReply(reviewId: string) {
    if (!replyText.trim() || !onReply) return;
    setSubmitting(true);
    await onReply(reviewId, replyText.trim());
    setSubmitting(false);
    setReplyingId(null);
    setReplyText("");
  }

  return (
    <div className="space-y-3">
      {reviews.map((review) => (
        <div
          key={review.id}
          className="space-y-2.5 rounded-xl border border-stone-200 bg-white p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-base font-semibold text-stone-900">
                {review.authorName}
              </p>
              <p className="text-xs text-stone-500">
                {review.createdAt.slice(0, 10)}
              </p>
            </div>
            <StarRating rating={review.rating} />
          </div>

          <p className="text-base text-stone-700">{review.comment}</p>

          {review.sellerReply && (
            <div className="rounded-lg border-l-4 border-primary bg-green-50/70 p-3 text-sm">
              <p className="font-semibold text-primary">Seller reply</p>
              <p className="mt-0.5 text-stone-700">{review.sellerReply}</p>
            </div>
          )}

          {canReply && !review.sellerReply && onReply && (
            <div>
              {replyingId === review.id ? (
                <div className="space-y-2 pt-1">
                  <Textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Write a polite reply..."
                    rows={2}
                    className="rounded-xl"
                  />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      disabled={submitting || !replyText.trim()}
                      onClick={() => handleSubmitReply(review.id)}
                      className="min-h-10 rounded-lg normal-case tracking-normal"
                    >
                      {submitting ? "Sending..." : "Post reply"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setReplyingId(null);
                        setReplyText("");
                      }}
                      className="min-h-10 rounded-lg normal-case tracking-normal"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setReplyingId(review.id)}
                  className="min-h-10 gap-1.5 rounded-lg normal-case tracking-normal"
                >
                  <MessageSquare className="size-3.5" />
                  Reply
                </Button>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
