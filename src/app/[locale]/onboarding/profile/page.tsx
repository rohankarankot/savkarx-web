"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useRouter } from "@/lib/i18n";
import { useMockAuth } from "@/lib/mock/auth";
import { DISTRICTS } from "@/lib/mock/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const profileSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().optional(),
  district: z.string().min(1, "Please select your district"),
  preferredLanguage: z.enum(["en", "hi", "mr"]),
});

type ProfileValues = z.infer<typeof profileSchema>;

export default function OnboardingProfilePage() {
  const { user, isAuthenticated, updateUser, completeOnboarding } =
    useMockAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace("/auth/signin");
    }
  }, [isAuthenticated, router]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name ?? "Ramesh Patil",
      phone: user?.phone ?? "",
      district: user?.district ?? "Pune",
      preferredLanguage: user?.preferredLanguage ?? "en",
    },
  });

  const district = watch("district");
  const preferredLanguage = watch("preferredLanguage");

  function onSubmit(values: ProfileValues) {
    updateUser({
      name: values.name,
      phone: values.phone?.trim() ? values.phone.trim() : null,
      district: values.district,
      preferredLanguage: values.preferredLanguage,
    });
    completeOnboarding();
    toast.success("Profile setup complete!");

    if (user?.role === "seller" || user?.role === "both") {
      router.push("/sell/farm");
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4 py-10">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-xl space-y-5 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="space-y-1.5 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Step 2 of 2
          </p>
          <h1 className="text-2xl font-extrabold text-stone-900">
            Complete your profile
          </h1>
          <p className="text-base text-stone-600">
            Help local farmers and buyers connect with you.
          </p>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="ob-name">Full Name *</Label>
          <Input
            id="ob-name"
            className="min-h-11 rounded-xl"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="ob-phone">Phone / WhatsApp (optional)</Label>
            <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">
              Unverified — will verify later
            </span>
          </div>
          <Input
            id="ob-phone"
            type="tel"
            placeholder="+91 98220 11223"
            className="min-h-11 rounded-xl"
            {...register("phone")}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>District *</Label>
            <Select
              value={district}
              onValueChange={(v) => setValue("district", v ?? "Pune")}
            >
              <SelectTrigger className="min-h-11 w-full rounded-xl">
                <SelectValue placeholder="Select district" />
              </SelectTrigger>
              <SelectContent>
                {DISTRICTS.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label>Preferred Language</Label>
            <Select
              value={preferredLanguage}
              onValueChange={(v) =>
                setValue("preferredLanguage", (v as "en" | "hi" | "mr") ?? "en")
              }
            >
              <SelectTrigger className="min-h-11 w-full rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
                <SelectItem value="mr">मराठी (Marathi)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          type="submit"
          className="min-h-12 w-full rounded-xl text-base font-bold normal-case tracking-normal"
        >
          Complete Setup
        </Button>
      </form>
    </main>
  );
}
