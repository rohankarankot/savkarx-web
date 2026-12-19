"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { submitReview } from "@/lib/mock/api";
import { useMockAuth } from "@/lib/mock/auth";
import { StarRating } from "@/components/review/star-rating";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const reviewSchema = z.object({
  comment: z
    .string()
    .min(5, "Please write at least 5 characters about your experience"),
});

type ReviewValues = z.infer<typeof reviewSchema>;

interface ReviewFormProps {
  farmId: string;
  listingId: string;
  onSuccess?: () => void;
}

export function ReviewForm({ farmId, listingId, onSuccess }: ReviewFormProps) {
  const { user } = useMockAuth();
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReviewValues>({
    resolver: zodResolver(reviewSchema),
  });

  async function onSubmit(values: ReviewValues) {
    setSubmitting(true);
    await submitReview({
      farmId,
      listingId,
      authorId: user?.id ?? "guest",
      authorName: user?.name ?? "Verified Buyer",
      rating,
      comment: values.comment,
    });
    setSubmitting(false);
    reset();
    toast.success("Review submitted! Thank you.");
    onSuccess?.();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1.5">
        <Label className="text-sm font-semibold">Your Rating</Label>
        <StarRating
          rating={rating}
          interactive
          onChange={setRating}
          size="md"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="review-comment" className="text-sm font-semibold">
          Your Review
        </Label>
        <Textarea
          id="review-comment"
          rows={3}
          placeholder="How was the goat weight, health, and seller behavior?"
          className="rounded-xl"
          {...register("comment")}
        />
        {errors.comment && (
          <p className="text-sm text-destructive">{errors.comment.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="min-h-11 w-full rounded-xl text-base font-semibold normal-case tracking-normal"
      >
        {submitting ? "Submitting..." : "Submit Review"}
      </Button>
    </form>
  );
}
