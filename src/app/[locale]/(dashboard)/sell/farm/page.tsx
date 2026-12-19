"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Upload } from "lucide-react";
import { toast } from "sonner";
import { getFarmById, updateFarmProfile } from "@/lib/mock/api";
import { useMockAuth } from "@/lib/mock/auth";
import { DISTRICTS } from "@/lib/mock/data";
import type { Farm } from "@/lib/mock/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

function FarmForm({ farm }: { farm: Farm }) {
  const queryClient = useQueryClient();
  const [name, setName] = useState(farm.name);
  const [village, setVillage] = useState(farm.village);
  const [district, setDistrict] = useState(farm.district);
  const [address, setAddress] = useState(farm.address);
  const [description, setDescription] = useState(farm.description);
  const [phone, setPhone] = useState(farm.phone);
  const [gallery, setGallery] = useState<string[]>(farm.gallery);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);
    await updateFarmProfile(farm.id, {
      name,
      village,
      district,
      address,
      description,
      phone,
      gallery,
    });
    setSaving(false);
    toast.success("Farm profile saved");
    queryClient.invalidateQueries({ queryKey: ["seller-farm", farm.id] });
  }

  return (
    <div className="space-y-4 rounded-2xl border border-stone-200 bg-white p-5 sm:p-6">
      <div className="space-y-1.5">
        <Label>Farm Name</Label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="min-h-11 rounded-xl"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Village / Taluka</Label>
          <Input
            value={village}
            onChange={(e) => setVillage(e.target.value)}
            className="min-h-11 rounded-xl"
          />
        </div>
        <div className="space-y-1.5">
          <Label>District</Label>
          <Select
            value={district}
            onValueChange={(v) => setDistrict(v ?? "Pune")}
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
      </div>

      <div className="space-y-1.5">
        <Label>Address</Label>
        <Input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="min-h-11 rounded-xl"
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label>Contact Phone</Label>
          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">
            Unverified
          </span>
        </div>
        <Input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="min-h-11 rounded-xl"
        />
      </div>

      <div className="space-y-1.5">
        <Label>About Your Farm</Label>
        <Textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="rounded-xl"
        />
      </div>

      <div className="space-y-2">
        <Label>Farm Gallery ({gallery.length} photos)</Label>
        <div className="grid grid-cols-3 gap-2">
          {gallery.map((url) => (
            <img
              key={url}
              src={url}
              alt="Farm"
              className="aspect-[4/3] rounded-xl object-cover bg-stone-100"
            />
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            const next = `https://picsum.photos/seed/farm-${Date.now()}/800/600`;
            setGallery((g) => [...g, next]);
            toast.success("Added farm photo (mock)");
          }}
          className="min-h-11 gap-2 rounded-xl normal-case tracking-normal"
        >
          <Upload className="size-4" />
          Upload farm photo
        </Button>
      </div>

      <Button
        type="button"
        disabled={saving}
        onClick={handleSave}
        className="min-h-12 w-full rounded-xl text-base font-bold normal-case tracking-normal"
      >
        {saving ? "Saving..." : "Save Farm Profile"}
      </Button>
    </div>
  );
}

export default function SellerFarmPage() {
  const { user } = useMockAuth();
  const farmId = user?.farmId ?? "farm-1";

  const { data: farm, isLoading } = useQuery({
    queryKey: ["seller-farm", farmId],
    queryFn: () => getFarmById(farmId),
  });

  if (isLoading || !farm) {
    return <Skeleton className="h-96 w-full rounded-xl" />;
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
          Farm Profile
        </h1>
        <p className="text-base text-stone-600">
          Keep your farm details accurate so buyers trust your listings.
        </p>
      </div>
      <FarmForm farm={farm} />
    </div>
  );
}
