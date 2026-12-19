"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { LogOut, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "@/lib/i18n";
import { useMockAuth } from "@/lib/mock/auth";
import { DISTRICTS } from "@/lib/mock/data";
import { VerificationBadge } from "@/components/goat/verification-badge";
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

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().optional(),
  district: z.string().min(1, "District is required"),
  preferredLanguage: z.enum(["en", "hi", "mr"]),
});

type ProfileFormValues = z.infer<typeof schema>;

export function ProfileForm() {
  const { user, updateUser, signOut } = useMockAuth();
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: user?.name ?? "",
      phone: user?.phone ?? "",
      district: user?.district ?? "Pune",
      preferredLanguage: user?.preferredLanguage ?? "en",
    },
  });

  const district = watch("district");
  const preferredLanguage = watch("preferredLanguage");

  async function onSubmit(values: ProfileFormValues) {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 350));
    updateUser({
      name: values.name,
      phone: values.phone?.trim() ? values.phone.trim() : null,
      district: values.district,
      preferredLanguage: values.preferredLanguage,
    });
    setSaving(false);
    toast.success("Profile updated");
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
            Profile Settings
          </h1>
          <p className="text-base text-stone-600">
            Manage your contact details and preferred language.
          </p>
        </div>

        {/* Desktop Logout */}
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            signOut();
            router.push("/");
          }}
          className="hidden min-h-11 gap-2 rounded-xl border-red-200 bg-red-50/50 px-4 text-sm font-semibold text-destructive hover:bg-red-50 sm:inline-flex"
        >
          <LogOut className="size-4" />
          Sign out
        </Button>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6"
      >
        <div className="space-y-1.5">
          <Label htmlFor="prof-name">Full Name</Label>
          <Input
            id="prof-name"
            className="min-h-11 rounded-xl"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="prof-phone">Phone Number</Label>
            <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">
              {user?.phoneVerified ? "Verified ✓" : "Unverified"}
            </span>
          </div>
          <Input
            id="prof-phone"
            type="tel"
            placeholder="+91 98220 11223"
            className="min-h-11 rounded-xl"
            {...register("phone")}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label>District</Label>
            <Select
              value={district}
              onValueChange={(v) => setValue("district", v ?? "Pune")}
            >
              <SelectTrigger className="min-h-11 w-full rounded-xl">
                <SelectValue />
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
            <Label>Language</Label>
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
          disabled={saving}
          className="min-h-11 rounded-xl px-6 text-base font-semibold normal-case tracking-normal"
        >
          {saving ? "Saving..." : "Save Changes"}
        </Button>
      </form>

      {/* Verification Card */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-5 text-primary" />
            <span className="text-base font-bold text-stone-900">
              Your verification tier
            </span>
          </div>
          <VerificationBadge
            tier={user?.verificationTier ?? "google"}
            size="md"
          />
        </div>
        <Button
          type="button"
          variant="outline"
          disabled
          className="min-h-11 rounded-xl normal-case tracking-normal"
        >
          Verify farm (coming soon)
        </Button>
      </div>

      {/* Mobile Logout Card */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:hidden">
        <Button
          type="button"
          variant="destructive"
          onClick={() => {
            signOut();
            router.push("/");
          }}
          className="min-h-12 w-full gap-2 rounded-xl text-base font-semibold"
        >
          <LogOut className="size-4" />
          Sign out
        </Button>
      </div>
    </div>
  );
}
