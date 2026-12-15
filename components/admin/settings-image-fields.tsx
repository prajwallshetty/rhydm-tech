"use client";

import { useState } from "react";

import { MediaPicker } from "@/components/admin/media-picker";

/**
 * Logo/favicon fields for the Site Settings form. The field itself is still a
 * plain `name="logoUrl"` / `name="faviconUrl"` text input — so the existing
 * server action keeps reading it from FormData unchanged — but it is now also
 * fillable by picking or uploading an image through the same media library
 * every product/category/brand image field already uses, instead of the admin
 * having to go find a hosted URL by hand.
 */
export function SettingsImageField({
  name,
  label,
  defaultValue,
  folder,
}: {
  name: string;
  label: string;
  defaultValue: string;
  folder: "logos" | "icons";
}) {
  const [value, setValue] = useState(defaultValue);

  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-muted-foreground">{label}</label>
      <div className="flex flex-wrap items-center gap-2">
        {value && (
          // eslint-disable-next-line @next/next/no-img-element -- admin preview thumbnail
          <img
            src={value}
            alt=""
            className="size-9 shrink-0 rounded-md border border-border object-contain bg-background"
          />
        )}
        <input
          type="text"
          name={name}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Paste a URL, or upload one below"
          className="min-w-0 flex-1 rounded-lg border border-input bg-background/50 px-3.5 py-2 text-xs font-mono outline-none focus:border-primary"
        />
        <MediaPicker
          folder={folder}
          triggerLabel="Upload / choose"
          onSelect={(asset) => setValue(asset.url)}
        />
      </div>
    </div>
  );
}
