"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface PriceCalculatorProps {
  weightKg: number;
  mode: "perKg" | "total";
  value: number;
  onModeChange: (mode: "perKg" | "total") => void;
  onValueChange: (value: number) => void;
  districtAvgPerKg?: number;
}

export function PriceCalculator({
  weightKg,
  mode,
  value,
  onModeChange,
  onValueChange,
  districtAvgPerKg = 420,
}: PriceCalculatorProps) {
  const safeWeight = weightKg > 0 ? weightKg : 1;
  const pricePerKg =
    mode === "perKg" ? value : Math.round(value / safeWeight);
  const totalPrice =
    mode === "total" ? value : Math.round(value * safeWeight);

  return (
    <div className="space-y-4 rounded-xl border border-stone-200 bg-stone-50 p-4">
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-stone-200/70 p-1">
        <button
          type="button"
          onClick={() => onModeChange("perKg")}
          className={cn(
            "min-h-11 rounded-lg px-3 text-sm font-semibold transition-colors",
            mode === "perKg"
              ? "bg-white text-primary shadow-sm"
              : "text-stone-700 hover:text-stone-900"
          )}
        >
          Enter price per kg
        </button>
        <button
          type="button"
          onClick={() => onModeChange("total")}
          className={cn(
            "min-h-11 rounded-lg px-3 text-sm font-semibold transition-colors",
            mode === "total"
              ? "bg-white text-primary shadow-sm"
              : "text-stone-700 hover:text-stone-900"
          )}
        >
          Enter total price
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="price-input" className="text-base font-semibold">
            {mode === "perKg" ? "Rate per kg (₹)" : "Total Price (₹)"} *
          </Label>
          <button
            type="button"
            onClick={() => {
              onModeChange("perKg");
              onValueChange(districtAvgPerKg);
            }}
            className="text-xs font-semibold text-primary underline underline-offset-2"
          >
            Use district avg: ₹{districtAvgPerKg}/kg
          </button>
        </div>
        <Input
          id="price-input"
          type="number"
          min={mode === "perKg" ? 100 : 1000}
          step={mode === "perKg" ? 10 : 100}
          value={value || ""}
          onChange={(e) => onValueChange(Number(e.target.value) || 0)}
          className="min-h-11 rounded-xl bg-white text-lg font-bold"
          placeholder={mode === "perKg" ? "400" : "10000"}
        />
      </div>

      <div className="rounded-xl border border-green-200 bg-green-50 p-3.5 text-sm">
        <p className="font-medium text-green-900">
          {safeWeight} kg × ₹{pricePerKg.toLocaleString("en-IN")}/kg ={" "}
          <span className="text-lg font-extrabold text-primary">
            ₹{totalPrice.toLocaleString("en-IN")}
          </span>
        </p>
      </div>
    </div>
  );
}
