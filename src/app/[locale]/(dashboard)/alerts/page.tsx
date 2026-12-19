"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell, Plus, Trash2, Pencil } from "lucide-react";
import { toast } from "sonner";
import {
  createAlert,
  deleteAlertById,
  getAlerts,
  updateAlertById,
} from "@/lib/mock/api";
import { useMockAuth } from "@/lib/mock/auth";
import { BREEDS, DISTRICTS } from "@/lib/mock/data";
import type { SavedAlert } from "@/lib/mock/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EmptyState } from "@/components/shared/empty-state";
import { Skeleton } from "@/components/ui/skeleton";

export default function AlertsPage() {
  const { user } = useMockAuth();
  const queryClient = useQueryClient();
  const { data: alerts = [], isLoading } = useQuery({
    queryKey: ["alerts"],
    queryFn: getAlerts,
  });

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingAlert, setEditingAlert] = useState<SavedAlert | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SavedAlert | null>(null);

  const [breed, setBreed] = useState("Osmanabadi");
  const [district, setDistrict] = useState("Pune");
  const [minWeightKg, setMinWeightKg] = useState(15);
  const [maxWeightKg, setMaxWeightKg] = useState(35);
  const [minPrice, setMinPrice] = useState(5000);
  const [maxPrice, setMaxPrice] = useState(15000);
  const [saving, setSaving] = useState(false);

  function openCreate() {
    setEditingAlert(null);
    setBreed("Osmanabadi");
    setDistrict("Pune");
    setMinWeightKg(15);
    setMaxWeightKg(35);
    setMinPrice(5000);
    setMaxPrice(15000);
    setDialogOpen(true);
  }

  function openEdit(alert: SavedAlert) {
    setEditingAlert(alert);
    setBreed(alert.breed);
    setDistrict(alert.district);
    setMinWeightKg(alert.minWeightKg);
    setMaxWeightKg(alert.maxWeightKg);
    setMinPrice(alert.minPrice);
    setMaxPrice(alert.maxPrice);
    setDialogOpen(true);
  }

  async function handleSaveAlert() {
    setSaving(true);
    if (editingAlert) {
      await updateAlertById(editingAlert.id, {
        breed,
        district,
        minWeightKg,
        maxWeightKg,
        minPrice,
        maxPrice,
      });
      toast.success("Alert updated");
    } else {
      await createAlert({
        userId: user?.id ?? "user-ramesh",
        breed,
        district,
        minWeightKg,
        maxWeightKg,
        minPrice,
        maxPrice,
        isActive: true,
      });
      toast.success("Alert created");
    }
    setSaving(false);
    setDialogOpen(false);
    queryClient.invalidateQueries({ queryKey: ["alerts"] });
  }

  async function handleToggle(alert: SavedAlert, checked: boolean) {
    await updateAlertById(alert.id, { isActive: checked });
    queryClient.invalidateQueries({ queryKey: ["alerts"] });
    toast.success(checked ? "Alert enabled" : "Alert paused");
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    await deleteAlertById(deleteTarget.id);
    setDeleteTarget(null);
    queryClient.invalidateQueries({ queryKey: ["alerts"] });
    toast.success("Alert deleted");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-stone-900 sm:text-3xl">
            Notify-Me Alerts
          </h1>
          <p className="text-base text-stone-600">
            Get notified when matching goats are listed in your district.
          </p>
        </div>
        <Button
          onClick={openCreate}
          className="min-h-11 gap-2 rounded-xl px-5 text-sm font-semibold normal-case tracking-normal"
        >
          <Plus className="size-4" />
          Create Alert
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      ) : alerts.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No alerts set"
          description="Create an alert to be notified when your preferred breed is listed."
          action={{ label: "Create Alert", onClick: openCreate }}
        />
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <p className="text-base font-bold text-stone-900">
                  {alert.breed} · {alert.minWeightKg}–{alert.maxWeightKg} kg · ₹
                  {alert.minPrice.toLocaleString("en-IN")}–₹
                  {alert.maxPrice.toLocaleString("en-IN")} · {alert.district}
                </p>
                <p className="text-xs text-stone-500">
                  Created {alert.createdAt.slice(0, 10)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={alert.isActive}
                  onCheckedChange={(checked) => handleToggle(alert, checked)}
                  aria-label="Toggle alert"
                />
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => openEdit(alert)}
                  aria-label="Edit alert"
                  className="min-h-11 min-w-11 rounded-xl"
                >
                  <Pencil className="size-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => setDeleteTarget(alert)}
                  aria-label="Delete alert"
                  className="min-h-11 min-w-11 rounded-xl text-destructive hover:bg-red-50"
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="rounded-2xl bg-white">
          <DialogHeader>
            <DialogTitle>
              {editingAlert ? "Edit Alert" : "Create Notify-Me Alert"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Breed</Label>
                <Select value={breed} onValueChange={(v) => setBreed(v ?? "Osmanabadi")}>
                  <SelectTrigger className="min-h-11 w-full rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {BREEDS.map((b) => (
                      <SelectItem key={b.slug} value={b.name}>
                        {b.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>District</Label>
                <Select value={district} onValueChange={(v) => setDistrict(v ?? "Pune")}>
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

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Min Weight (kg)</Label>
                <Input
                  type="number"
                  value={minWeightKg}
                  onChange={(e) => setMinWeightKg(Number(e.target.value) || 0)}
                  className="min-h-11 rounded-xl"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Max Weight (kg)</Label>
                <Input
                  type="number"
                  value={maxWeightKg}
                  onChange={(e) => setMaxWeightKg(Number(e.target.value) || 0)}
                  className="min-h-11 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Min Price (₹)</Label>
                <Input
                  type="number"
                  step={500}
                  value={minPrice}
                  onChange={(e) => setMinPrice(Number(e.target.value) || 0)}
                  className="min-h-11 rounded-xl"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Max Price (₹)</Label>
                <Input
                  type="number"
                  step={500}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value) || 0)}
                  className="min-h-11 rounded-xl"
                />
              </div>
            </div>

            <Button
              onClick={handleSaveAlert}
              disabled={saving}
              className="min-h-11 w-full rounded-xl text-base font-semibold normal-case tracking-normal"
            >
              {saving ? "Saving..." : editingAlert ? "Save Changes" : "Create Alert"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <DialogContent className="rounded-2xl bg-white">
          <DialogHeader>
            <DialogTitle>Delete this alert?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-stone-600">
            You will stop receiving notifications for {deleteTarget?.breed} in{" "}
            {deleteTarget?.district}.
          </p>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              className="min-h-11 rounded-xl normal-case tracking-normal"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
              className="min-h-11 rounded-xl normal-case tracking-normal"
            >
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
