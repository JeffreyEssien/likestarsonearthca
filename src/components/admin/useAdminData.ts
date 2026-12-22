"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  AdminAuditEntry, AdminBooking, AdminCreditLedgerEntry, AdminInvite,
  AdminMailLogEntry, AdminPayLink, AdminPromoCode, AdminRole, AdminSession,
  AdminSiteSettings, AdminUser,
} from "@/lib/adminTypes";
import { apiFetch } from "@/lib/api";
import type { MarketingDataDto } from "./MarketingTab";

export interface AdminOverviewDto {
  metrics: {
    revenueCollected: number;
    paidCount: number;
    pendingVenueCount: number;
    pendingVenueTotal: number;
    totalBookings: number;
    activeMemberships: number;
    creditLiabilityCredits: number;
    creditLiabilityValue: number;
    activeParticipants: number;
    clubRosterCount: number;
    openPayLinksCount: number;
    emailsSent: number;
    emailsFailed: number;
  };
  byProgram: Array<{ label: string; count: number }>;
  byLength: Array<{ length: string; count: number; revenue: number }>;
  sessions: AdminSession[];
  bookings: AdminBooking[];
  people: Array<{
    id: string;
    fullName: string;
    email: string;
    phone: string;
    city: string;
    postalCode: string;
    playCredits: number;
    waiverStatus: string;
    hasMembership: boolean;
    relationships: Array<{ id: string; firstName: string; lastName: string; relationship: string; pronouns?: string; dob?: string }>;
  }>;
  clubMembers: Array<{ id: string; clubName: string; participantName: string; guardianName: string; email: string; joinedDate: string }>;
  inquiries: Array<{ id: string; topic: string; name: string; email: string; message: string; createdAt: string }>;
}

export interface AdminCreditsDto {
  stats: { activeMemberships: number; bundleVisitsLeft: number; prepaidCollected: number; clubMembers: number };
  families: Array<{ userId: string; name: string; email: string; bundleLeft: number; bundleUsed: number; membershipActive: boolean; clubName: string | null }>;
  purchases: Array<{ id: string; name: string; email: string; item: string; amount: string; total: number; date: string; method: string }>;
  ledger: AdminCreditLedgerEntry[];
}

export interface AdminReportsDto {
  preset: string;
  pillar: string;
  hstRate: number;
  summary: {
    revenueBeforeHst: number; hstCollected: number; netTotal: number;
    bookingsTotal: number; attended: number; noShow: number; cancelled: number;
    activeMemberships: number; creditLiabilityCredits: number; creditLiabilityValue: number;
  };
  streams: Array<{ key: string; label: string; count: number; subtotal: number; hst: number; total: number }>;
  billingPeriods: Array<{ period: string; charged: string; failed: number; refunded: string; net: string }>;
  utilization: Array<{ slot: string; sessions: number; booked: number; capacity: number; noShows: number; fillPct: number }>;
  growth: { accountsCount: number; starsCount: number; fsaBreakdown: Array<{ area: string; count: number }> };
  compliance: { waiversSigned: number; waiversTotal: number; waiversMissing: number; agreementsSigned: number; emailsSent: number; emailsFailed: number };
  auditLog: AdminAuditEntry[];
}

export function useAdminData() {
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState<{ id: string; name: string; email: string; role: AdminRole } | null>(null);
  const [overview, setOverview] = useState<AdminOverviewDto | null>(null);
  const [credits, setCredits] = useState<AdminCreditsDto | null>(null);
  const [payLinks, setPayLinks] = useState<AdminPayLink[]>([]);
  const [promos, setPromos] = useState<AdminPromoCode[]>([]);
  const [settings, setSettings] = useState<AdminSiteSettings | null>(null);
  const [mailData, setMailData] = useState<{ transport: Record<string, unknown>; mailLog: AdminMailLogEntry[] }>({ transport: {}, mailLog: [] });
  const [marketing, setMarketing] = useState<MarketingDataDto | null>(null);
  const [accessData, setAccessData] = useState<{ admins: AdminUser[]; invites: AdminInvite[] }>({ admins: [], invites: [] });
  const [reports, setReports] = useState<AdminReportsDto | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3200);
  }, []);

  const fetchReports = useCallback(async (preset = "month", pillar = "all") => {
    const res = await apiFetch<AdminReportsDto>(`/api/admin/reports?preset=${preset}&pillar=${pillar}`);
    setReports(res);
  }, []);

  const hydrate = useCallback(async () => {
    try {
      const me = await apiFetch<{ admin: { id: string; name: string; email: string; role: AdminRole } | null }>("/api/admin/auth");
      if (!me.admin) {
        setAdmin(null);
        return;
      }
      setAdmin(me.admin);

      const [ov, pl, pr, st, ml, mk] = await Promise.all([
        apiFetch<AdminOverviewDto>("/api/admin/overview"),
        apiFetch<{ payLinks: AdminPayLink[] }>("/api/admin/pay-links"),
        apiFetch<{ promos: AdminPromoCode[] }>("/api/admin/promos"),
        apiFetch<{ settings: AdminSiteSettings }>("/api/admin/settings"),
        apiFetch<{ transport: Record<string, unknown>; mailLog: AdminMailLogEntry[] }>("/api/admin/mail"),
        apiFetch<MarketingDataDto>("/api/admin/campaigns"),
      ]);
      setOverview(ov);
      setPayLinks(pl.payLinks);
      setPromos(pr.promos);
      setSettings(st.settings);
      setMailData(ml);
      setMarketing(mk);

      if (me.admin.role === "super") {
        const [cr, ac, rp] = await Promise.all([
          apiFetch<AdminCreditsDto>("/api/admin/credits"),
          apiFetch<{ admins: AdminUser[]; invites: AdminInvite[] }>("/api/admin/access"),
          apiFetch<AdminReportsDto>("/api/admin/reports?preset=month&pillar=all"),
        ]);
        setCredits(cr);
        setAccessData(ac);
        setReports(rp);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) void hydrate();
    });
    return () => { active = false; };
  }, [hydrate]);

  const logout = async () => {
    await apiFetch("/api/admin/auth", { method: "DELETE" });
    setAdmin(null);
  };

  return {
    loading, admin, overview, credits, payLinks, promos, settings,
    mailData, marketing, accessData, reports, toast, notify, hydrate, fetchReports, logout,
  };
}
