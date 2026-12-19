"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { submitContactForm } from "@/lib/mock/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Please enter a valid 10-digit phone number"),
  message: z.string().min(5, "Please enter a message"),
});

type ContactValues = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(values: ContactValues) {
    setSubmitting(true);
    await submitContactForm(values);
    setSubmitting(false);
    reset();
    toast.success("Message sent! We'll get back to you soon.");
  }

  return (
    <main className="mx-auto max-w-2xl space-y-6 px-4 py-10 sm:px-6">
      <div className="space-y-1.5">
        <h1 className="text-3xl font-extrabold text-stone-900">Contact Us</h1>
        <p className="text-base text-stone-600">
          Need help listing your goats or verifying your farm? Send us a message
          or WhatsApp us directly.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6"
      >
        <div className="space-y-1.5">
          <Label htmlFor="contact-name">Your Name</Label>
          <Input
            id="contact-name"
            className="min-h-11 rounded-xl"
            placeholder="Ramesh Patil"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-phone">Phone / WhatsApp Number</Label>
          <Input
            id="contact-phone"
            className="min-h-11 rounded-xl"
            placeholder="+91 98220 11223"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-sm text-destructive">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-message">Message</Label>
          <Textarea
            id="contact-message"
            rows={4}
            className="rounded-xl"
            placeholder="How can we help you?"
            {...register("message")}
          />
          {errors.message && (
            <p className="text-sm text-destructive">{errors.message.message}</p>
          )}
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="min-h-11 w-full rounded-xl text-base font-semibold normal-case tracking-normal"
        >
          {submitting ? "Sending..." : "Send Message"}
        </Button>
      </form>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919822011223?text=Hi%20Savkar%20Team%2C%20I%20need%20help"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Savkar Support"
        className="fixed right-4 bottom-20 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-green-700 px-5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 md:bottom-6"
      >
        <MessageCircle className="size-5" />
        <span>WhatsApp Support</span>
      </a>
    </main>
  );
}
