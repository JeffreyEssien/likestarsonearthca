"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Plus, Trash2 } from "lucide-react";
import type { CmsMediaItem } from "@/lib/siteContentTypes";
import { CmsImagePicker } from "./CmsImagePicker";
import {
  getItemPreviewTitle,
  HIDDEN_STYLE_KEYS,
  humanizeKey,
  IMAGE_KEYS,
  makeEmptyClone,
  valueMatchesSearch,
} from "./cmsFieldHelpers";

interface CmsFieldRendererProps {
  fieldKey: string;
  value: unknown;
  search: string;
  media: CmsMediaItem[];
  depth?: number;
  onChange: (next: unknown) => void;
  onMediaUploaded: (item: CmsMediaItem) => void;
}

export function CmsFieldRenderer({
  fieldKey,
  value,
  search,
  media,
  depth = 0,
  onChange,
  onMediaUploaded,
}: CmsFieldRendererProps) {
  const [open, setOpen] = useState(depth < 1);
  if (HIDDEN_STYLE_KEYS.has(fieldKey)) return null;
  if (search && !fieldKey.toLowerCase().includes(search.toLowerCase()) && !valueMatchesSearch(value, search)) {
    return null;
  }
  const label = humanizeKey(fieldKey);

  if (typeof value === "string") {
    if (IMAGE_KEYS.has(fieldKey)) {
      return <CmsImagePicker label={label} value={value} media={media} onChange={onChange} onMediaUploaded={onMediaUploaded} />;
    }
    if (fieldKey === "tone" || fieldKey === "imageSide") {
      const opts = fieldKey === "tone"
        ? [["gold", "Warm Gold"], ["coral", "Terracotta Coral"], ["teal", "Sea Teal"]]
        : [["left", "Left"], ["right", "Right"]];
      return (
        <label className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
          {label}
          <select value={value} onChange={(e) => onChange(e.target.value)} className="border border-outline bg-surface px-3 py-2 text-sm font-body text-on-surface">
            {opts.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
          </select>
        </label>
      );
    }
    const isLong = value.length > 75 || /body|description|summary|answer|quote|subtitle|note/i.test(fieldKey);
    return (
      <label className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
        {label}
        {isLong ? (
          <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} className="border border-outline bg-surface px-3 py-2 text-sm font-body text-on-surface font-normal" />
        ) : (
          <input type="text" value={value} onChange={(e) => onChange(e.target.value)} className="border border-outline bg-surface px-3 py-2 text-sm font-body text-on-surface font-normal" />
        )}
      </label>
    );
  }

  if (typeof value === "boolean") {
    return (
      <label className="inline-flex items-center gap-2 font-label text-xs font-semibold uppercase text-primary cursor-pointer pt-1">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="w-4 h-4 accent-primary" />
        {label}
      </label>
    );
  }

  if (Array.isArray(value)) {
    const move = (from: number, to: number) => {
      if (to < 0 || to >= value.length) return;
      const copy = [...value];
      const [item] = copy.splice(from, 1);
      copy.splice(to, 0, item);
      onChange(copy);
    };
    const add = () => {
      const sample = value[value.length - 1];
      onChange([...value, sample !== undefined ? makeEmptyClone(sample) : ""]);
      setOpen(true);
    };
    const remove = (idx: number) => onChange(value.filter((_, i) => i !== idx));

    return (
      <div className="border border-outline bg-surface p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button type="button" onClick={() => setOpen((v) => !v)} className="inline-flex items-center gap-1.5 font-title text-sm font-bold text-primary cursor-pointer">
            {open || Boolean(search) ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            {label} <span className="font-label text-xs text-secondary">({value.length})</span>
          </button>
          <button type="button" onClick={add} className="inline-flex items-center gap-1 px-2.5 py-1 bg-secondary text-on-secondary font-label text-[11px] font-bold uppercase tracking-wider hover:bg-secondary-hover cursor-pointer">
            <Plus className="w-3.5 h-3.5" /> Add Item
          </button>
        </div>

        {(open || Boolean(search)) && (
          <div className="flex flex-col gap-3">
            {value.map((item, idx) => (
              <div key={idx} className="bg-surface-alt/60 border border-outline/80 p-3.5 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-outline/60">
                  <span className="font-label text-[11px] font-bold uppercase tracking-wider text-secondary">
                    #{idx + 1} {getItemPreviewTitle(item)}
                  </span>
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => move(idx, idx - 1)} disabled={idx === 0} aria-label="Move up" className="p-1 border border-outline bg-surface disabled:opacity-30 cursor-pointer"><ArrowUp className="w-3.5 h-3.5" /></button>
                    <button type="button" onClick={() => move(idx, idx + 1)} disabled={idx === value.length - 1} aria-label="Move down" className="p-1 border border-outline bg-surface disabled:opacity-30 cursor-pointer"><ArrowDown className="w-3.5 h-3.5" /></button>
                    <button type="button" onClick={() => remove(idx)} aria-label="Remove item" className="p-1 border border-outline bg-surface text-error hover:bg-error/10 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
                {typeof item === "string" ? (
                  <input type="text" value={item} onChange={(e) => { const c = [...value]; c[idx] = e.target.value; onChange(c); }} className="border border-outline bg-surface px-3 py-2 text-sm font-body text-on-surface" />
                ) : (
                  <div className="grid grid-cols-1 gap-3">
                    {Object.entries(item as Record<string, unknown>).map(([k, v]) => (
                      <CmsFieldRenderer key={k} fieldKey={k} value={v} search={search} media={media} depth={depth + 1} onMediaUploaded={onMediaUploaded} onChange={(nextVal) => { const c = [...value]; c[idx] = { ...(item as Record<string, unknown>), [k]: nextVal }; onChange(c); }} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    return (
      <section className="bg-surface border border-outline p-4 sm:p-5 flex flex-col gap-3.5">
        <button type="button" onClick={() => setOpen((v) => !v)} className="flex items-center justify-between text-left cursor-pointer">
          <span className="inline-flex items-center gap-2 font-title text-base font-bold text-primary">
            {open || Boolean(search) ? <ChevronDown className="w-4 h-4 text-secondary" /> : <ChevronRight className="w-4 h-4 text-secondary" />}
            {label}
          </span>
          <span className="font-label text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
            {Object.keys(obj).filter((k) => !HIDDEN_STYLE_KEYS.has(k)).length} fields
          </span>
        </button>

        {(open || Boolean(search)) && (
          <div className="flex flex-col gap-3.5 pt-2 border-t border-outline/70">
            {Object.entries(obj).map(([k, v]) => (
              <CmsFieldRenderer key={k} fieldKey={k} value={v} search={search} media={media} depth={depth + 1} onMediaUploaded={onMediaUploaded} onChange={(nextVal) => onChange({ ...obj, [k]: nextVal })} />
            ))}
          </div>
        )}
      </section>
    );
  }

  return null;
}
