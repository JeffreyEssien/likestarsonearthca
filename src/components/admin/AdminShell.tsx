"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { AdminRole, AdminTabId } from "@/lib/adminTypes";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";
import { AccessTab } from "./AccessTab";
import { AdminLoginGate } from "./AdminLoginGate";
import { AdminSidebar } from "./AdminSidebar";
import { AuditLogTab } from "./AuditLogTab";
import { BookingsTab } from "./BookingsTab";
import { ClubsAdminTab } from "./ClubsAdminTab";
import { CreditsMoneyTab } from "./CreditsMoneyTab";
import { HomeStaffView } from "./HomeStaffView";
import { HomeSuperView } from "./HomeSuperView";
import { MailLogTab } from "./MailLogTab";
import { MarketingTab } from "./MarketingTab";
import { PayLinksTab } from "./PayLinksTab";
import { PeopleTab } from "./PeopleTab";
import { PromosTab } from "./PromosTab";
import { ReportsTab } from "./ReportsTab";
import { SiteContentTab } from "./SiteContentTab";
import { TimesTab } from "./TimesTab";
import { useAdminData } from "./useAdminData";
import { WebsiteSettingsTab } from "./WebsiteSettingsTab";

const SUPER_ONLY_TABS: AdminTabId[] = ["credits", "promos", "content", "website", "access", "audit", "reports"];
const VALID_TABS: AdminTabId[] = [
  "home", "times", "bookings", "people", "credits", "paylinks", "promos",
  "clubs", "marketing", "content", "website", "mail", "access", "audit", "reports",
];

const TAB_TITLES: Record<AdminTabId, string> = {
  home: "Home",
  times: "Session Times",
  bookings: "Bookings",
  people: "People & Families",
  credits: "Credits & Memberships",
  paylinks: "Pay Links",
  promos: "Promo Codes",
  clubs: "Enrichment Clubs",
  marketing: "Email Marketing",
  content: "Text & Images CMS",
  website: "Pricing & Tax Settings",
  mail: "Email Log & SMTP",
  access: "Admin Access",
  audit: "Audit Log",
  reports: "Reports",
};

const TODAY_LABEL = new Intl.DateTimeFormat("en-CA", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
}).format(new Date());

export function AdminShell() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const data = useAdminData();
  const [previewRole, setPreviewRole] = useState<AdminRole | null>(null);

  if (data.loading) {
    return (
      <div className="min-h-dvh bg-surface-alt flex items-center justify-center font-body text-sm text-on-surface-variant">
        Loading Admin Portal…
      </div>
    );
  }

  if (!data.admin) {
    return <AdminLoginGate onSignedIn={() => void data.hydrate()} />;
  }

  const effectiveRole: AdminRole =
    data.admin.role === "super" && previewRole ? previewRole : data.admin.role;
  const rawTab = searchParams.get("tab") as AdminTabId | null;
  let activeTab: AdminTabId = rawTab && VALID_TABS.includes(rawTab) ? rawTab : "home";
  if (effectiveRole !== "super" && SUPER_ONLY_TABS.includes(activeTab)) {
    activeTab = "home";
  }

  const selectTab = (tab: AdminTabId) => {
    router.replace(tab === "home" ? "/admin" : `/admin?tab=${tab}`, { scroll: false });
  };

  const handleChanged = (msg: string) => {
    data.notify(msg);
    void data.hydrate();
  };

  const handleQuickMarkPaid = async (bookingId: string) => {
    await apiFetch("/api/admin/bookings", {
      method: "PATCH",
      body: JSON.stringify({ id: bookingId, action: "mark_paid" }),
    });
    handleChanged("Pay-at-venue booking marked paid & confirmed.");
  };

  const pageTitle = activeTab === "home" && effectiveRole === "admin" ? "Today's Desk" : TAB_TITLES[activeTab];

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row bg-surface-alt">
      <AdminSidebar
        activeTab={activeTab}
        viewRole={effectiveRole}
        actorName={data.admin.name}
        actorEmail={data.admin.email}
        pendingCount={data.overview?.metrics.pendingVenueCount || 0}
        openLinksCount={data.overview?.metrics.openPayLinksCount || 0}
        onSelectTab={selectTab}
        onLogout={() => void data.logout()}
      />

      <main className="flex-1 min-w-0 px-5 sm:px-8 lg:px-10 py-8 pb-20">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          <header className="border-b border-outline pb-4 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-primary lowercase">
                {pageTitle}
              </h1>
              <p className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant mt-1">
                {TODAY_LABEL} · {effectiveRole === "super" ? "Super Admin" : "Staff Desk"}
              </p>
            </div>

            {data.admin.role === "super" && (
              <div className="inline-flex bg-surface border border-outline p-1">
                {(["super", "admin"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setPreviewRole(r)}
                    className={cn(
                      "px-4 py-1.5 font-label text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors",
                      effectiveRole === r ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-primary"
                    )}
                  >
                    {r === "super" ? "Super Admin" : "Staff Desk View"}
                  </button>
                ))}
              </div>
            )}
          </header>

          {data.toast && (
            <div role="status" className="bg-surface border border-success px-4 py-3 flex items-center gap-2.5 text-sm font-body text-on-surface shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
              <span>{data.toast}</span>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={`${effectiveRole}-${activeTab}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeTab === "home" && data.overview && (
                effectiveRole === "super" ? (
                  <HomeSuperView overview={data.overview} onNavigate={selectTab} />
                ) : (
                  <HomeStaffView overview={data.overview} onMarkPaid={(id) => void handleQuickMarkPaid(id)} onNavigate={selectTab} />
                )
              )}
              {activeTab === "times" && data.overview && <TimesTab sessions={data.overview.sessions} onChanged={handleChanged} />}
              {activeTab === "bookings" && data.overview && <BookingsTab bookings={data.overview.bookings} onChanged={handleChanged} />}
              {activeTab === "people" && data.overview && <PeopleTab people={data.overview.people} onExported={handleChanged} />}
              {activeTab === "credits" && <CreditsMoneyTab credits={data.credits} onChanged={handleChanged} />}
              {activeTab === "paylinks" && <PayLinksTab payLinks={data.payLinks} onChanged={handleChanged} />}
              {activeTab === "promos" && <PromosTab promos={data.promos} onChanged={handleChanged} />}
              {activeTab === "clubs" && data.overview && <ClubsAdminTab clubMembers={data.overview.clubMembers} />}
              {activeTab === "marketing" && <MarketingTab data={data.marketing} actorEmail={data.admin.email} onChanged={handleChanged} />}
              {activeTab === "content" && <SiteContentTab onSaved={handleChanged} />}
              {activeTab === "website" && <WebsiteSettingsTab initialSettings={data.settings} onSaved={handleChanged} />}
              {activeTab === "mail" && <MailLogTab transport={data.mailData.transport} mailLog={data.mailData.mailLog} onChanged={handleChanged} />}
              {activeTab === "access" && <AccessTab admins={data.accessData.admins} invites={data.accessData.invites} onChanged={handleChanged} />}
              {activeTab === "audit" && <AuditLogTab entries={data.reports?.auditLog || []} onExported={handleChanged} />}
              {activeTab === "reports" && <ReportsTab report={data.reports} onReload={data.fetchReports} onExported={handleChanged} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
