"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { DashboardTabId } from "@/data/dashboard";
import { BookingsTab } from "./BookingsTab";
import { ClubsTab } from "./ClubsTab";
import { CreditsTab } from "./CreditsTab";
import { DashboardSidebar } from "./DashboardSidebar";
import { DocumentsTab } from "./DocumentsTab";
import { FamilyTab } from "./FamilyTab";
import { OverviewTab } from "./OverviewTab";
import { ProfileTab } from "./ProfileTab";
import { ReceiptsTab } from "./ReceiptsTab";
import { SignedOutGate } from "./SignedOutGate";
import { usePortalData } from "./usePortalData";

const VALID_TABS: DashboardTabId[] = [
  "overview", "bookings", "profile", "family", "clubs", "membership", "documents", "receipts",
];

const TAB_TITLES: Record<DashboardTabId, string> = {
  overview: "Dashboard",
  bookings: "My Bookings",
  profile: "My Profile",
  family: "Family & Participants",
  clubs: "My Clubs",
  membership: "Credits",
  documents: "Documents",
  receipts: "My Receipts",
};

const TODAY_LABEL = new Intl.DateTimeFormat("en-CA", {
  weekday: "long",
  month: "long",
  day: "numeric",
  year: "numeric",
}).format(new Date());

export function DashboardShell() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const portal = usePortalData();

  const rawTab = searchParams.get("tab") as DashboardTabId | null;
  const activeTab: DashboardTabId =
    rawTab && VALID_TABS.includes(rawTab) ? rawTab : "overview";

  const selectTab = (tab: DashboardTabId) => {
    router.replace(tab === "overview" ? "/dashboard" : `/dashboard?tab=${tab}`, { scroll: false });
  };

  if (portal.loading) {
    return (
      <div className="min-h-dvh bg-surface-alt flex items-center justify-center font-body text-sm text-on-surface-variant">
        Loading Participant Portal…
      </div>
    );
  }

  if (!portal.user) {
    return <SignedOutGate onSignedIn={() => void portal.hydrate()} />;
  }

  const firstName = portal.user.fullName.split(" ")[0] || "Friend";

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row bg-surface-alt">
      <DashboardSidebar
        activeTab={activeTab}
        userName={portal.user.fullName}
        onSelectTab={selectTab}
        onLogout={() => void portal.logout()}
      />

      <main className="flex-1 min-w-0 px-5 sm:px-8 lg:px-10 py-8 pb-24 lg:pb-12">
        <div className="max-w-6xl mx-auto flex flex-col gap-7">
          <header className="border-b border-outline pb-4 flex flex-col gap-1">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-primary">
              {TAB_TITLES[activeTab]}
            </h1>
            <p className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
              {TODAY_LABEL}
            </p>
          </header>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeTab === "overview" && (
                <OverviewTab
                  firstName={firstName}
                  waiverSigned={portal.waiverStatus === "accepted"}
                  bookings={portal.bookings}
                  familyCount={portal.familyMembers.length}
                  playCredits={portal.user.playCredits}
                  hasMembership={portal.hasMembership}
                  clubCount={portal.clubEnrollments.length}
                  onNavigate={selectTab}
                />
              )}
              {activeTab === "bookings" && (
                <BookingsTab bookings={portal.bookings} onCancelBooking={portal.cancelBooking} />
              )}
              {activeTab === "profile" && (
                <ProfileTab user={portal.user} onUpdated={portal.setUser} />
              )}
              {activeTab === "family" && (
                <FamilyTab
                  members={portal.familyMembers}
                  onAdd={portal.addFamily}
                  onRemove={portal.removeFamily}
                />
              )}
              {activeTab === "clubs" && (
                <ClubsTab
                  userName={portal.user.fullName}
                  familyMembers={portal.familyMembers}
                  enrollments={portal.clubEnrollments}
                  onJoinClub={portal.joinClub}
                  onLeaveClub={portal.leaveClub}
                />
              )}
              {activeTab === "membership" && (
                <CreditsTab
                  playCredits={portal.user.playCredits}
                  hasMembership={portal.hasMembership}
                  purchases={portal.receipts.filter((r) => r.item.includes("Bundle") || r.item.includes("Membership"))}
                  onBuyBundle={() => void portal.buyBundle()}
                  onBuyMembership={() => void portal.buyMembership()}
                />
              )}
              {activeTab === "documents" && (
                <DocumentsTab
                  waiverStatus={portal.waiverStatus}
                  mediaStatus={portal.mediaStatus}
                  onWaiverChange={(s) => void portal.updateDocument("liability_waiver", s)}
                  onMediaChange={(s) => void portal.updateDocument("media_release", s)}
                />
              )}
              {activeTab === "receipts" && <ReceiptsTab receipts={portal.receipts} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
