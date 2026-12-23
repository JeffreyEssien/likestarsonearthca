"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Images, RotateCcw, Save, Search } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";
import { BUILTIN_MEDIA_ITEMS, CMS_SECTION_META, DEFAULT_SITE_CONTENT, mergeSiteContent } from "@/lib/siteContentDefaults";
import type { CmsMediaItem, SiteContent, SiteContentSectionKey } from "@/lib/siteContentTypes";
import { valueMatchesSearch } from "./cmsFieldHelpers";
import { CmsFieldRenderer } from "./CmsFieldRenderer";
import { CmsMediaLibraryPanel } from "./CmsMediaLibraryPanel";

type ActiveView = SiteContentSectionKey | "media";

export function SiteContentTab({ onSaved }: { onSaved: (msg: string) => void }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [media, setMedia] = useState<CmsMediaItem[]>(BUILTIN_MEDIA_ITEMS);
  const [activeView, setActiveView] = useState<ActiveView>("brand");
  const [search, setSearch] = useState("");
  const [dirty, setDirty] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      apiFetch<{ content: Partial<SiteContent> }>("/api/admin/content"),
      apiFetch<{ items: CmsMediaItem[] }>("/api/admin/uploads"),
    ])
      .then(([cRes, mRes]) => {
        if (!mounted) return;
        setContent(mergeSiteContent(cRes.content));
        if (Array.isArray(mRes.items)) setMedia(mRes.items);
      })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  const currentMeta = CMS_SECTION_META.find((m) => m.key === activeView);

  const updateSection = (section: SiteContentSectionKey, nextVal: unknown) => {
    setContent((prev) => ({ ...prev, [section]: nextVal as SiteContent[typeof section] }));
    setDirty(true);
  };

  const handleSave = async () => {
    if (activeView === "media") return;
    setSaving(true);
    try {
      const res = await apiFetch<{ content: SiteContent }>("/api/admin/content", {
        method: "PUT",
        body: JSON.stringify({ section: activeView, data: content[activeView] }),
      });
      setContent(mergeSiteContent(res.content));
      setDirty(false);
      window.dispatchEvent(new Event("lsoe:content-updated"));
      onSaved(`Saved "${currentMeta?.label || activeView}" text & images to the live website.`);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (activeView === "media" || !window.confirm(`Reset "${currentMeta?.label}" back to default text & images?`)) return;
    setResetting(true);
    try {
      const res = await apiFetch<{ content: SiteContent }>(`/api/admin/content?section=${activeView}`, { method: "DELETE" });
      setContent(mergeSiteContent(res.content));
      setDirty(false);
      window.dispatchEvent(new Event("lsoe:content-updated"));
      onSaved(`Reset "${currentMeta?.label}" back to defaults.`);
    } finally {
      setResetting(false);
    }
  };

  if (loading) {
    return <div className="bg-surface border border-outline p-8 font-body text-sm text-on-surface-variant">Loading Website Text &amp; Images CMS…</div>;
  }

  const sectionData = activeView !== "media" ? (content[activeView] as unknown as Record<string, unknown>) : null;
  const hasMatch = !search || !sectionData || valueMatchesSearch(sectionData, search);

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-surface border border-outline p-4 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20 shadow-xs">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter fields, text, or image names…"
            className="w-full pl-9 pr-3 py-2 border border-outline bg-surface-alt text-sm font-body text-on-surface"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {dirty && <span className="px-2.5 py-1 bg-accent-gold text-on-accent-gold font-label text-[11px] font-bold uppercase tracking-wider">Unsaved edits</span>}
          {currentMeta && (
            <a href={currentMeta.previewPath} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-outline bg-surface text-primary font-label text-xs font-bold uppercase tracking-wider hover:border-primary">
              View Page <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {activeView !== "media" && (
            <>
              <button type="button" disabled={resetting} onClick={() => void handleReset()} className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-outline bg-surface text-on-surface-variant font-label text-xs font-bold uppercase tracking-wider hover:text-error hover:border-error cursor-pointer">
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button type="button" disabled={saving} onClick={() => void handleSave()} className="inline-flex items-center gap-1.5 px-5 py-2 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest hover:bg-primary-hover disabled:opacity-50 cursor-pointer lsoe-press">
                <Save className="w-3.5 h-3.5" /> {saving ? "Saving…" : "Save to Live Site"}
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {CMS_SECTION_META.map((sec) => (
          <button
            key={sec.key}
            type="button"
            onClick={() => setActiveView(sec.key)}
            className={cn(
              "px-4 py-2.5 border font-label text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer",
              activeView === sec.key ? "bg-primary text-on-primary border-primary" : "bg-surface text-primary border-outline hover:border-primary"
            )}
          >
            {sec.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setActiveView("media")}
          className={cn(
            "inline-flex items-center gap-1.5 px-4 py-2.5 border font-label text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer",
            activeView === "media" ? "bg-secondary text-on-secondary border-secondary" : "bg-surface text-secondary border-outline hover:border-secondary"
          )}
        >
          <Images className="w-3.5 h-3.5" /> Media Library ({media.length})
        </button>
      </div>

      {activeView === "media" ? (
        <CmsMediaLibraryPanel
          media={media}
          onMediaUploaded={(item) => setMedia((prev) => [item, ...prev])}
          onMediaDeleted={(id) => setMedia((prev) => prev.filter((m) => m.id !== id))}
        />
      ) : (
        <div className="flex flex-col gap-4">
          {currentMeta && (
            <div className="bg-primary text-on-primary px-5 py-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-bold lowercase">{currentMeta.label}</h2>
                <p className="font-body text-xs text-on-primary/85">{currentMeta.description}</p>
              </div>
              <span className="font-label text-[11px] uppercase tracking-wider text-accent-gold">Test MySQL DB · Live DB untouched</span>
            </div>
          )}

          {!hasMatch ? (
            <div className="bg-surface border border-outline p-8 text-center font-body text-sm text-on-surface-variant">
              No text or image fields matched &ldquo;{search}&rdquo; in this section.
            </div>
          ) : (
            sectionData && (
              <div className="flex flex-col gap-4">
                {Object.entries(sectionData).map(([k, v]) => (
                  <CmsFieldRenderer
                    key={`${activeView}-${k}`}
                    fieldKey={k}
                    value={v}
                    search={search}
                    media={media}
                    depth={0}
                    onMediaUploaded={(item) => setMedia((prev) => [item, ...prev])}
                    onChange={(nextVal) => updateSection(activeView, { ...sectionData, [k]: nextVal })}
                  />
                ))}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
