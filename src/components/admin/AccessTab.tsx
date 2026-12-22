"use client";

import { useState, type FormEvent } from "react";
import { KeyRound, UserPlus } from "lucide-react";
import type { AdminInvite, AdminRole, AdminUser } from "@/lib/adminTypes";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";

interface AccessTabProps {
  admins: AdminUser[];
  invites: AdminInvite[];
  onChanged: (msg: string) => void;
}

export function AccessTab({ admins, invites, onChanged }: AccessTabProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<AdminRole>("admin");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const handleInvite = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await apiFetch("/api/admin/access", { method: "POST", body: JSON.stringify({ name, email, role }) });
      setName("");
      setEmail("");
      onChanged(`Admin invite sent to ${email} (${role}).`);
    } finally {
      setBusy(false);
    }
  };

  const toggleRole = async (a: AdminUser) => {
    const nextRole: AdminRole = a.role === "super" ? "admin" : "super";
    await apiFetch("/api/admin/access", { method: "PATCH", body: JSON.stringify({ id: a.id, role: nextRole }) });
    onChanged(`${a.name} role updated to ${nextRole}.`);
  };

  const toggleActive = async (a: AdminUser) => {
    await apiFetch("/api/admin/access", { method: "PATCH", body: JSON.stringify({ id: a.id, active: !a.active }) });
    onChanged(`${a.name} access ${!a.active ? "restored" : "revoked"}.`);
  };

  const handlePassword = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await apiFetch("/api/admin/auth", {
        method: "POST",
        body: JSON.stringify({ action: "change_password", currentPassword, newPassword }),
      });
      setCurrentPassword("");
      setNewPassword("");
      onChanged("Your admin password has been updated.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <section className="bg-surface border border-outline p-6 overflow-x-auto">
        <h2 className="font-title text-lg font-bold text-primary mb-4">Admin team ({admins.length})</h2>
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
              <th className="py-2">Staff Member</th>
              <th className="py-2">Role</th>
              <th className="py-2">Last Login</th>
              <th className="py-2">Invited By</th>
              <th className="py-2 text-right">Manage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {admins.map((a) => (
              <tr key={a.id} className={cn(!a.active && "opacity-55")}>
                <td className="py-3">
                  <p className="font-semibold text-primary">{a.name}</p>
                  <p className="text-xs text-on-surface-variant">{a.email}</p>
                </td>
                <td className="py-3">
                  <span className={cn("px-2.5 py-0.5 text-xs font-label font-bold uppercase", a.role === "super" ? "bg-accent-coral/20 text-primary" : "bg-accent-teal/15 text-primary")}>
                    {a.role === "super" ? "Super Admin" : "Admin"}
                  </span>
                </td>
                <td className="py-3 text-xs text-on-surface-variant">{a.lastLogin}</td>
                <td className="py-3 text-xs text-on-surface-variant">{a.invitedBy}</td>
                <td className="py-3 text-right">
                  <div className="inline-flex gap-1.5">
                    <button type="button" onClick={() => void toggleRole(a)} className="px-2.5 py-1 border border-outline text-[11px] font-label font-bold text-primary cursor-pointer">
                      Switch Role
                    </button>
                    <button type="button" onClick={() => void toggleActive(a)} className="px-2.5 py-1 border border-error text-[11px] font-label font-bold text-error cursor-pointer">
                      {a.active ? "Revoke" : "Restore"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <form onSubmit={handleInvite} className="bg-surface border border-outline p-6 flex flex-col gap-4">
          <h2 className="font-title text-lg font-bold text-primary inline-flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-secondary" aria-hidden="true" />
            Invite team admin
          </h2>
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="border border-outline px-3 py-2 text-sm" />
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="staff@likestarsonearth.ca" className="border border-outline px-3 py-2 text-sm" />
          <select value={role} onChange={(e) => setRole(e.target.value as AdminRole)} className="border border-outline px-3 py-2 text-sm">
            <option value="admin">Admin (Front desk: sessions, check-in, pay links)</option>
            <option value="super">Super Admin (Owner: money, settings, reports, audit)</option>
          </select>
          <button type="submit" disabled={busy} className="w-fit px-6 py-2.5 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest cursor-pointer lsoe-press">
            Send Admin Invite
          </button>
          {invites.length > 0 && (
            <p className="text-xs text-on-surface-variant">{invites.length} invite(s) sent this session.</p>
          )}
        </form>

        <form onSubmit={handlePassword} className="bg-surface border border-outline p-6 flex flex-col gap-4">
          <h2 className="font-title text-lg font-bold text-primary inline-flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-secondary" aria-hidden="true" />
            Change my admin password
          </h2>
          <input type="password" required value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="Current password" className="border border-outline px-3 py-2 text-sm" />
          <input type="password" required minLength={8} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New password (min 8 chars)" className="border border-outline px-3 py-2 text-sm" />
          <button type="submit" disabled={busy} className="w-fit px-6 py-2.5 bg-secondary text-on-secondary font-label text-xs font-bold uppercase tracking-widest cursor-pointer lsoe-press">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
