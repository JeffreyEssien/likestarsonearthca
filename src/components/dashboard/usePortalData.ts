"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  ClubEnrollment,
  FamilyMember,
  PortalBooking,
  PurchaseRecord,
} from "@/data/dashboard";
import { apiFetch } from "@/lib/api";
import type { DbBooking, PublicUser } from "@/server/db/types";

function mapBooking(b: DbBooking): PortalBooking {
  return {
    id: b.id,
    title: b.title,
    date: b.dateLabel,
    time: b.timeLabel,
    participant: `${b.participants} participant${b.participants > 1 ? "s" : ""}`,
    status: b.status === "current" ? "current" : "past",
    paymentLabel: b.status === "cancelled" ? "Cancelled" : b.paymentLabel,
  };
}

export function usePortalData() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<PublicUser | null>(null);
  const [waiverStatus, setWaiverStatus] = useState<"pending" | "accepted" | "declined">("pending");
  const [mediaStatus, setMediaStatus] = useState<"pending" | "accepted" | "declined">("pending");
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);
  const [clubEnrollments, setClubEnrollments] = useState<ClubEnrollment[]>([]);
  const [hasMembership, setHasMembership] = useState(false);
  const [receipts, setReceipts] = useState<PurchaseRecord[]>([]);
  const [bookings, setBookings] = useState<PortalBooking[]>([]);

  const hydrate = useCallback(async (showSpinner = false) => {
    if (showSpinner) setLoading(true);
    try {
      const me = await apiFetch<{
        user: PublicUser | null;
        membership?: { status: string } | null;
        waiverStatus?: "pending" | "accepted" | "declined";
        mediaStatus?: "pending" | "accepted" | "declined";
      }>("/api/auth/me");

      if (!me.user) {
        setUser(null);
        return;
      }

      setUser(me.user);
      setHasMembership(Boolean(me.membership));
      setWaiverStatus(me.waiverStatus || "pending");
      setMediaStatus(me.mediaStatus || "pending");

      const [bkgRes, famRes, clubRes, rcptRes] = await Promise.all([
        apiFetch<{ bookings: DbBooking[] }>("/api/bookings"),
        apiFetch<{ members: FamilyMember[] }>("/api/family"),
        apiFetch<{ enrollments: ClubEnrollment[] }>("/api/clubs"),
        apiFetch<{ receipts: PurchaseRecord[] }>("/api/receipts"),
      ]);
      setBookings(bkgRes.bookings.map(mapBooking));
      setFamilyMembers(famRes.members);
      setClubEnrollments(clubRes.enrollments);
      setReceipts(rcptRes.receipts);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) void hydrate(false);
    });
    return () => {
      active = false;
    };
  }, [hydrate]);

  return {
    loading,
    user,
    setUser,
    waiverStatus,
    mediaStatus,
    familyMembers,
    clubEnrollments,
    hasMembership,
    receipts,
    bookings,
    hydrate,
    logout: async () => {
      await apiFetch("/api/auth/logout", { method: "POST" });
      setUser(null);
    },
    cancelBooking: async (id: string) => {
      const res = await apiFetch<{ refundNote: string; playCredits: number }>(`/api/bookings/${id}`, { method: "DELETE" });
      setUser((u) => (u ? { ...u, playCredits: res.playCredits } : u));
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "past", paymentLabel: "Cancelled" } : b)));
      return res.refundNote;
    },
    addFamily: async (member: Omit<FamilyMember, "id">) => {
      const res = await apiFetch<{ member: FamilyMember }>("/api/family", { method: "POST", body: JSON.stringify(member) });
      setFamilyMembers((p) => [...p, res.member]);
    },
    removeFamily: async (id: string) => {
      await apiFetch(`/api/family/${id}`, { method: "DELETE" });
      setFamilyMembers((p) => p.filter((m) => m.id !== id));
    },
    joinClub: async (clubName: string, participantName: string) => {
      const res = await apiFetch<{ enrollment: ClubEnrollment }>("/api/clubs", { method: "POST", body: JSON.stringify({ clubName, participantName }) });
      setClubEnrollments((p) => [...p, res.enrollment]);
    },
    leaveClub: async (id: string) => {
      await apiFetch(`/api/clubs/${id}`, { method: "DELETE" });
      setClubEnrollments((p) => p.filter((c) => c.id !== id));
    },
    buyBundle: async () => {
      const res = await apiFetch<{ playCredits: number; receipt: PurchaseRecord }>("/api/credits", { method: "POST", body: JSON.stringify({ type: "bundle" }) });
      setUser((u) => (u ? { ...u, playCredits: res.playCredits } : u));
      setReceipts((p) => [res.receipt, ...p]);
    },
    buyMembership: async () => {
      const res = await apiFetch<{ receipt: PurchaseRecord }>("/api/credits", { method: "POST", body: JSON.stringify({ type: "membership" }) });
      setHasMembership(true);
      setReceipts((p) => [res.receipt, ...p]);
    },
    updateDocument: async (docType: "liability_waiver" | "media_release", status: "accepted" | "declined") => {
      await apiFetch("/api/documents", { method: "POST", body: JSON.stringify({ docType, status }) });
      if (docType === "liability_waiver") setWaiverStatus(status);
      else setMediaStatus(status);
    },
  };
}
