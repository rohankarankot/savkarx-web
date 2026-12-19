"use client";

import type { ChangeEvent } from "react";
import { Camera, Star, Trash2, Video, ArrowUp, ArrowDown } from "lucide-react";
import type { GoatMedia } from "@/lib/mock/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MediaUploaderProps {
  media: GoatMedia[];
  onChange: (next: GoatMedia[]) => void;
}

const DEMO_PHOTOS = [
  "https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1533318087102-b3ad366ed041?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=800&q=80",
];

export function MediaUploader({ media, onChange }: MediaUploaderProps) {
  function handleFileSelect(e: ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const added: GoatMedia[] = Array.from(files).map((file, idx) => {
      const isVideo = file.type.startsWith("video/");
      const url = isVideo
        ? "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
        : URL.createObjectURL(file);
      return {
        id: `upload-${Date.now()}-${idx}`,
        type: isVideo ? "video" : "image",
        url,
        isPrimary: media.length === 0 && idx === 0 && !isVideo,
        caption: file.name,
      };
    });

    onChange([...media, ...added]);
    e.target.value = "";
  }

  function addSamplePhoto() {
    const url = DEMO_PHOTOS[media.length % DEMO_PHOTOS.length];
    onChange([
      ...media,
      {
        id: `sample-${Date.now()}`,
        type: "image",
        url,
        isPrimary: media.length === 0,
        caption: "Goat photo",
      },
    ]);
  }

  function setPrimary(id: string) {
    onChange(
      media.map((m) => ({
        ...m,
        isPrimary: m.id === id,
      }))
    );
  }

  function removeItem(id: string) {
    const remaining = media.filter((m) => m.id !== id);
    if (remaining.length > 0 && !remaining.some((m) => m.isPrimary)) {
      const firstImage = remaining.find((m) => m.type === "image");
      if (firstImage) firstImage.isPrimary = true;
    }
    onChange(remaining);
  }

  function moveItem(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= media.length) return;
    const copy = [...media];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-stone-300 bg-stone-50 p-6 text-center">
        <Camera className="size-8 text-primary" />
        <div>
          <p className="text-base font-semibold text-stone-900">
            Upload goat photos or video
          </p>
          <p className="text-sm text-stone-500">
            Clear daylight photos get 3× more buyer calls
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <label className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-white hover:bg-primary/90">
            <span>Choose files / Camera</span>
            <input
              type="file"
              accept="image/*,video/*"
              multiple
              onChange={handleFileSelect}
              className="sr-only"
            />
          </label>
          <Button
            type="button"
            variant="outline"
            onClick={addSamplePhoto}
            className="min-h-11 rounded-xl normal-case tracking-normal"
          >
            + Add sample photo
          </Button>
        </div>
      </div>

      {media.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {media.map((item, idx) => (
            <div
              key={item.id}
              className={cn(
                "overflow-hidden rounded-xl border bg-white",
                item.isPrimary ? "border-primary ring-2 ring-primary/20" : "border-stone-200"
              )}
            >
              <div className="relative aspect-square bg-stone-100">
                {item.type === "video" ? (
                  <div className="flex size-full flex-col items-center justify-center gap-1 bg-stone-900 text-white">
                    <Video className="size-7" />
                    <span className="text-xs">Video</span>
                  </div>
                ) : (
                  <img
                    src={item.url}
                    alt={item.caption ?? "Goat media"}
                    className="size-full object-cover"
                  />
                )}
                {item.isPrimary && (
                  <span className="absolute top-2 left-2 rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-white">
                    Primary
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-1 p-2">
                {item.type === "image" && !item.isPrimary ? (
                  <button
                    type="button"
                    onClick={() => setPrimary(item.id)}
                    className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-primary hover:bg-green-50"
                  >
                    <Star className="size-3.5" />
                    Primary
                  </button>
                ) : (
                  <span className="px-2 text-xs text-stone-400">#{idx + 1}</span>
                )}
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => moveItem(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Move up"
                    className="flex size-8 items-center justify-center rounded-md text-stone-600 hover:bg-stone-100 disabled:opacity-30"
                  >
                    <ArrowUp className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, 1)}
                    disabled={idx === media.length - 1}
                    aria-label="Move down"
                    className="flex size-8 items-center justify-center rounded-md text-stone-600 hover:bg-stone-100 disabled:opacity-30"
                  >
                    <ArrowDown className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove media"
                    className="flex size-8 items-center justify-center rounded-md text-destructive hover:bg-red-50"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
