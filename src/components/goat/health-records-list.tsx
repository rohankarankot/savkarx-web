import { Syringe, Pill, Stethoscope } from "lucide-react";
import type { HealthRecord, HealthRecordType } from "@/lib/mock/types";

const RECORD_ICON: Record<HealthRecordType, typeof Syringe> = {
  vaccination: Syringe,
  deworming: Pill,
  treatment: Stethoscope,
};

const RECORD_LABEL: Record<HealthRecordType, string> = {
  vaccination: "Vaccination",
  deworming: "Deworming",
  treatment: "Treatment",
};

export function HealthRecordsList({
  records,
}: {
  records: HealthRecord[];
}) {
  if (records.length === 0) {
    return (
      <p className="text-sm text-stone-500">
        No health records added yet.
      </p>
    );
  }

  return (
    <div className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
      {records.map((rec) => {
        const Icon = RECORD_ICON[rec.type];
        return (
          <div
            key={rec.id}
            className="flex items-start justify-between gap-3 p-3.5"
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-primary">
                <Icon className="size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-stone-900">
                  {rec.title}
                </p>
                <p className="text-xs text-stone-500">
                  {RECORD_LABEL[rec.type]}
                  {rec.vetName ? ` · ${rec.vetName}` : ""}
                </p>
                {rec.notes && (
                  <p className="mt-1 text-xs text-stone-600">{rec.notes}</p>
                )}
              </div>
            </div>
            <span className="shrink-0 text-xs font-medium text-stone-500">
              {rec.date}
            </span>
          </div>
        );
      })}
    </div>
  );
}
