"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CalendarPlus,
  CreditCard,
  FileText,
  Home,
  LogOut,
  Menu,
  Receipt,
  Sparkles,
  User,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { StarburstIcon } from "@/components/layout/StarburstIcon";
import type { DashboardTabId } from "@/data/dashboard";
import { cn } from "@/lib/cn";

interface DashboardSidebarProps {
  activeTab: DashboardTabId;
  userName: string;
  onSelectTab: (tab: DashboardTabId) => void;
  onLogout: () => void;
}

const NAV_ITEMS: Array<{
  id: DashboardTabId | "book";
  label: string;
  icon: typeof Home;
  href?: string;
}> = [
  { id: "overview", label: "Dashboard", icon: Home },
  { id: "bookings", label: "My Bookings", icon: Calendar },
  { id: "book", label: "Book a Session", icon: CalendarPlus, href: "/book" },
  { id: "profile", label: "My Profile", icon: User },
  { id: "family", label: "Family & Participants", icon: Users },
  { id: "clubs", label: "My Clubs", icon: Sparkles },
  { id: "membership", label: "Credits", icon: CreditCard },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "receipts", label: "My Receipts", icon: Receipt },
];

export function DashboardSidebar({
  activeTab,
  userName,
  onSelectTab,
  onLogout,
}: DashboardSidebarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const renderNavList = (closeDrawer?: boolean) => (
    <nav aria-label="Portal navigation" className="flex flex-col gap-1">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = item.id === activeTab;
        const baseClasses = cn(
          "w-full flex items-center gap-3 px-3.5 py-2.5 rounded-sm font-label text-sm font-semibold transition-colors text-left cursor-pointer",
          active
            ? "bg-surface text-primary"
            : "text-on-primary/90 hover:bg-white/12 hover:text-on-primary"
        );

        if (item.href) {
          return (
            <Link key={item.id} href={item.href} className={baseClasses}>
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => {
              onSelectTab(item.id as DashboardTabId);
              if (closeDrawer) setDrawerOpen(false);
            }}
            className={baseClasses}
          >
            <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 shrink-0 bg-primary text-on-primary min-h-dvh p-5 justify-between border-r border-primary-pressed">
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-2.5 px-2 py-1">
            <StarburstIcon className="w-8 h-8 text-accent-gold shrink-0" />
            <span className="font-display text-lg font-bold tracking-tight">
              Like Stars on Earth
            </span>
          </Link>
          {renderNavList(false)}
        </div>

        <div className="flex flex-col gap-2.5 pt-6 border-t border-white/15">
          <div className="bg-white/10 px-3.5 py-3 rounded-sm">
            <p className="font-label text-[10px] font-semibold uppercase tracking-widest text-accent-gold">
              Signed in as
            </p>
            <p className="font-title text-sm font-bold text-on-primary truncate mt-0.5">
              {userName}
            </p>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-label font-semibold text-on-primary/90 hover:bg-white/10 rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to website</span>
          </Link>
          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-label font-semibold text-accent-coral hover:bg-white/10 rounded-sm cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="lg:hidden sticky top-0 z-30 bg-primary text-on-primary px-4 py-3.5 flex items-center justify-between border-b-2 border-accent-gold">
        <Link href="/" className="flex items-center gap-2">
          <StarburstIcon className="w-7 h-7 text-accent-gold" />
          <span className="font-display text-base font-bold">Like Stars on Earth</span>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          aria-label="More portal menu"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-white/25 text-xs font-label font-semibold cursor-pointer"
        >
          {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          <span>More</span>
        </button>
      </header>

      {/* Mobile Slide Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            className="lg:hidden bg-primary text-on-primary px-4 py-4 border-b border-white/15 overflow-hidden"
          >
            {renderNavList(true)}
            <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs">
              <Link href="/" className="underline text-on-primary/90">Back to website</Link>
              <button type="button" onClick={onLogout} className="font-semibold text-accent-coral cursor-pointer">
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Fixed Bottom Tab Bar */}
      <nav
        aria-label="Mobile portal tabs"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-outline grid grid-cols-5 py-2 text-[11px] font-label font-semibold"
      >
        <button type="button" onClick={() => onSelectTab("overview")} className={cn("flex flex-col items-center gap-1", activeTab === "overview" ? "text-primary" : "text-on-surface-variant")}>
          <Home className="w-4 h-4" /><span>Home</span>
        </button>
        <button type="button" onClick={() => onSelectTab("bookings")} className={cn("flex flex-col items-center gap-1", activeTab === "bookings" ? "text-primary" : "text-on-surface-variant")}>
          <Calendar className="w-4 h-4" /><span>Bookings</span>
        </button>
        <Link href="/book" className="flex flex-col items-center gap-1 text-secondary">
          <CalendarPlus className="w-4 h-4" /><span>Book</span>
        </Link>
        <button type="button" onClick={() => onSelectTab("family")} className={cn("flex flex-col items-center gap-1", activeTab === "family" ? "text-primary" : "text-on-surface-variant")}>
          <Users className="w-4 h-4" /><span>Family</span>
        </button>
        <button type="button" onClick={() => setDrawerOpen((v) => !v)} className="flex flex-col items-center gap-1 text-on-surface-variant">
          <Menu className="w-4 h-4" /><span>More</span>
        </button>
      </nav>
    </>
  );
}
