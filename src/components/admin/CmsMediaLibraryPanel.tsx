"use client";

import { useRef, useState } from "react";
import { Check, Copy, Trash2, Upload } from "lucide-react";
import type { CmsMediaItem } from "@/lib/siteContentTypes";

interface CmsMediaLibraryPanelProps {
  media: CmsMediaItem[];
  onMediaUploaded: (item: CmsMediaItem) => void;
  onMediaDeleted: (id: string) => void;
}

export function CmsMediaLibraryPanel({
  media,
  onMediaUploaded,
  onMediaDeleted,
}: CmsMediaLibraryPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError("");
    try {
      for (const file of Array.from(files)) {
        const form = new FormData();
        form.append("file", file);
        form.append("folder", "site");
        const res = await fetch("/api/admin/uploads", { method: "POST", body: form });
        const data = (await res.json()) as { item?: CmsMediaItem; error?: string };
        if (!res.ok || !data.item) {
          setError(data.error || `Failed to upload ${file.name}`);
          continue;
        }
        onMediaUploaded(data.item);
      }
    } catch {
      setError("Network error while uploading image.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/admin/uploads?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) onMediaDeleted(id);
  };

  const copyUrl = async (item: CmsMediaItem) => {
    await navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    window.setTimeout(() => setCopiedId((cur) => (cur === item.id ? null : cur)), 1800);
  };

  return (
    <section className="bg-surface border border-outline p-5 sm:p-6 flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline pb-4">
        <div>
          <h2 className="font-title text-lg font-bold text-primary">Site Media Library</h2>
          <p className="font-body text-xs text-on-surface-variant">
            Upload photos or logos once and reuse them anywhere across the website.
          </p>
        </div>
        <div>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            className="hidden"
            onChange={(e) => void handleUpload(e.target.files)}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-wider hover:bg-primary-hover disabled:opacity-50 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            {uploading ? "Uploading…" : "Upload Images"}
          </button>
        </div>
      </div>

      {error && <p className="font-body text-xs text-error">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {media.map((item) => (
          <article key={item.id} className="bg-surface-alt border border-outline flex flex-col overflow-hidden">
            <div className="h-36 bg-surface flex items-center justify-center p-2 border-b border-outline/60 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.url} alt={item.label} className="max-h-full max-w-full object-contain" />
            </div>
            <div className="p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-title text-xs font-bold text-primary truncate">{item.label}</span>
                <span className="px-1.5 py-0.5 text-[10px] font-label font-bold uppercase bg-surface border border-outline text-secondary shrink-0">
                  {item.source === "studio" ? "Built-in" : "Upload"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => void copyUrl(item)}
                  className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 bg-surface border border-outline text-primary font-label text-[11px] font-bold uppercase hover:border-primary cursor-pointer"
                >
                  {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedId === item.id ? "Copied" : "Copy URL"}
                </button>
                {item.source === "upload" && (
                  <button
                    type="button"
                    onClick={() => void handleDelete(item.id)}
                    aria-label={`Delete ${item.label}`}
                    className="p-1.5 bg-surface border border-outline text-error hover:bg-error/10 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
