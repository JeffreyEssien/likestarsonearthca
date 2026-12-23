"use client";

import { useRef, useState } from "react";
import { Check, FolderOpen, Image as ImageIcon, Upload } from "lucide-react";
import type { CmsMediaItem } from "@/lib/siteContentTypes";
import { cn } from "@/lib/cn";

interface CmsImagePickerProps {
  label: string;
  value: string;
  media: CmsMediaItem[];
  onChange: (nextUrl: string) => void;
  onMediaUploaded: (item: CmsMediaItem) => void;
}

export function CmsImagePicker({
  label,
  value,
  media,
  onChange,
  onMediaUploaded,
}: CmsImagePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("folder", "site");
      const res = await fetch("/api/admin/uploads", { method: "POST", body: form });
      const data = (await res.json()) as { url?: string; item?: CmsMediaItem; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error || "Upload failed.");
        return;
      }
      onChange(data.url);
      if (data.item) onMediaUploaded(data.item);
      setPickerOpen(false);
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="bg-surface-alt border border-outline p-3.5 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-label text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
          {label}
        </span>
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            className="hidden"
            onChange={(e) => void handleFile(e.target.files?.[0])}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-on-primary font-label text-[11px] font-bold uppercase tracking-wider hover:bg-primary-hover disabled:opacity-50 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            {uploading ? "Uploading…" : "Upload"}
          </button>
          <button
            type="button"
            onClick={() => setPickerOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface border border-outline text-primary font-label text-[11px] font-bold uppercase tracking-wider hover:border-primary cursor-pointer"
          >
            <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
            {pickerOpen ? "Hide Library" : "Library"}
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="w-28 h-20 bg-surface border border-outline shrink-0 overflow-hidden flex items-center justify-center">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt={label} className="w-full h-full object-contain" />
          ) : (
            <span className="font-label text-[10px] text-on-surface-variant">No image</span>
          )}
        </div>
        <div className="flex-1 w-full flex flex-col gap-1">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/image_1.png or https://..."
            className="w-full bg-surface border border-outline px-3 py-2 text-xs font-body text-on-surface"
          />
          <span className="font-body text-[11px] text-on-surface-variant">
            Upload a new PNG/JPG/WebP/SVG (max 3 MB), pick from Library, or paste any image URL.
          </span>
        </div>
      </div>

      {error && <p className="font-body text-xs text-error">{error}</p>}

      {pickerOpen && (
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5 pt-2 border-t border-outline">
          {media.map((item) => {
            const active = item.url === value;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onChange(item.url);
                  setPickerOpen(false);
                }}
                className={cn(
                  "group relative bg-surface border p-1.5 text-left flex flex-col gap-1 cursor-pointer transition-colors",
                  active ? "border-primary ring-2 ring-primary/30" : "border-outline hover:border-secondary"
                )}
              >
                <div className="relative h-16 w-full bg-surface-alt overflow-hidden flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.url} alt={item.label} className="w-full h-full object-contain" />
                  {active && (
                    <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-primary text-on-primary inline-flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>
                <span className="font-body text-[11px] text-on-surface truncate w-full">{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
