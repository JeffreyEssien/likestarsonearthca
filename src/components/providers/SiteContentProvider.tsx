"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_SITE_CONTENT, mergeSiteContent } from "@/lib/siteContentDefaults";
import type { SiteContent } from "@/lib/siteContentTypes";

interface SiteContentContextValue {
  content: SiteContent;
  refresh: () => Promise<void>;
}

const SiteContentContext = createContext<SiteContentContextValue>({
  content: DEFAULT_SITE_CONTENT,
  refresh: async () => {},
});

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/content", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { content?: Partial<SiteContent> };
      if (data.content) {
        setContent(mergeSiteContent(data.content));
      }
    } catch {
      // Keep current content on transient offline errors
    }
  }, []);

  useEffect(() => {
    let active = true;
    const sync = () => {
      if (active) void refresh();
    };
    sync();
    window.addEventListener("focus", sync);
    window.addEventListener("lsoe:content-updated", sync);
    return () => {
      active = false;
      window.removeEventListener("focus", sync);
      window.removeEventListener("lsoe:content-updated", sync);
    };
  }, [refresh]);

  return (
    <SiteContentContext.Provider value={{ content, refresh }}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
