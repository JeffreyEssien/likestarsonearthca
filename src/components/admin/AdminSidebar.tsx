"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, BarChart3, Calendar, Clock, CreditCard, FileSearch,
  Globe, Home, Image as ImageIcon, Link2, LogOut, Mail, Megaphone, Menu, Shield, Sparkles, Tag, Users, X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import type { AdminRole, AdminTabId } from "@/lib/adminTypes";
import { cn } from "@/lib/cn";

interface AdminSidebarProps {
  activeTab: AdminTabId;
  viewRole: AdminRole;
  actorName: string;
  actorEmail: string;
  pendingCount: number;
  openLinksCount: number;
  onSelectTab: (tab: AdminTabId) => void;
  onLogout: () => void;
}

interface NavGroup {
  heading: string;
  items: Array<{ id: AdminTabId; label: string; icon: typeof Home; superOnly?: boolean; badge?: number }>;
}

export function AdminSidebar({
  activeTab,
  viewRole,
  actorName,
  actorEmail,
  pendingCount,
  openLinksCount,
  onSelectTab,
  onLogout,
}: AdminSidebarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const groups: NavGroup[] = [
    {
      heading: viewRole === "super" ? "Overview" : "Today",
      items: [
        { id: "home", label: viewRole === "super" ? "Home" : "Today's Desk", icon: Home },
        { id: "times", label: "Times", icon: Clock },
        { id: "bookings", label: "Bookings", icon: Calendar, badge: pendingCount || undefined },
        { id: "people", label: "People", icon: Users },
      ],
    },
    {
      heading: "Money",
      items: [
        { id: "credits", label: "Credits & Plans", icon: CreditCard, superOnly: true },
        { id: "paylinks", label: "Pay Links", icon: Link2, badge: openLinksCount || undefined },
        { id: "promos", label: "Promo Codes", icon: Tag, superOnly: true },
      ],
    },
    {
      heading: "Operations",
      items: [
        { id: "clubs", label: "Clubs", icon: Sparkles },
        { id: "marketing", label: "Email Marketing", icon: Megaphone },
        { id: "content", label: "Text & Images", icon: ImageIcon, superOnly: true },
        { id: "website", label: "Pricing & Tax", icon: Globe, superOnly: true },
        { id: "mail", label: "Email Log", icon: Mail },
      ],
    },
    {
      heading: "Admin",
      items: [
        { id: "access", label: "Admin Access", icon: Shield, superOnly: true },
        { id: "audit", label: "Audit Log", icon: FileSearch, superOnly: true },
        { id: "reports", label: "Reports", icon: BarChart3, superOnly: true },
      ],
    },
  ];

  const renderGroups = (closeDrawer: boolean) => (
    <nav aria-label="Admin navigation" className="flex flex-col gap-4">
      {groups.map((g) => {
        const visible = g.items.filter((i) => !i.superOnly || viewRole === "super");
        if (visible.length === 0) return null;
        return (
          <div key={g.heading} className="flex flex-col gap-1">
            <span className="px-3 font-label text-[10px] font-bold uppercase tracking-[0.2em] text-accent-gold/85">
              {g.heading}
            </span>
            {visible.map((item) => {
              const Icon = item.icon;
              const active = item.id === activeTab;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    onSelectTab(item.id);
                    if (closeDrawer) setDrawerOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center justify-between gap-2 px-3 py-2 text-left font-label text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                    active
                      ? "bg-surface text-primary"
                      : "text-on-primary/90 hover:bg-white/10 hover:text-on-primary"
                  )}
                >
                  <span className="inline-flex items-center gap-2.5 truncate">
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge ? (
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-accent-coral text-on-accent-coral rounded-full">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside className="hidden lg:flex lg:flex-col lg:w-68 shrink-0 bg-primary text-on-primary min-h-dvh p-5 justify-between border-r border-primary-pressed lsoe-grain sticky top-0 max-h-dvh overflow-y-auto">
        <div className="flex flex-col gap-5">
          <Link href="/" className="px-1">
            <BrandLogo variant="on-dark" />
          </Link>
          {renderGroups(false)}
        </div>

        <div className="flex flex-col gap-2.5 pt-5 mt-5 border-t border-white/15">
          <div className="bg-white/10 px-3.5 py-3">
            <span className={cn("inline-block px-2 py-0.5 font-label text-[10px] font-bold uppercase tracking-wider", viewRole === "super" ? "bg-accent-coral text-on-accent-coral" : "bg-accent-gold text-on-accent-gold")}>
              {viewRole === "super" ? "Super Admin" : "Staff Admin"}
            </span>
            <p className="font-title text-sm font-bold text-on-primary truncate mt-1.5">{actorName}</p>
            <p className="font-body text-[11px] text-on-primary/75 truncate">{actorEmail}</p>
          </div>
          <Link href="/" className="flex items-center gap-2 px-3 py-1.5 text-xs font-label font-semibold text-on-primary/85 hover:bg-white/10">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to website
          </Link>
          <button type="button" onClick={onLogout} className="flex items-center gap-2 px-3 py-1.5 text-xs font-label font-semibold text-accent-coral hover:bg-white/10 cursor-pointer">
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      </aside>

      <header className="lg:hidden sticky top-0 z-30 bg-primary text-on-primary px-4 py-3 flex items-center justify-between border-b-2 border-accent-gold lsoe-grain">
        <Link href="/"><BrandLogo variant="on-dark" /></Link>
        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/25 text-xs font-label font-bold uppercase cursor-pointer"
        >
          {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          Menu
        </button>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            className="lg:hidden bg-primary text-on-primary px-4 py-4 border-b border-white/15 overflow-hidden"
          >
            {renderGroups(true)}
            <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs">
              <Link href="/" className="underline">Back to website</Link>
              <button type="button" onClick={onLogout} className="font-bold text-accent-coral cursor-pointer">Sign Out</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
