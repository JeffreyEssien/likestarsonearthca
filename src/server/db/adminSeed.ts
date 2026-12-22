import type { AdminDatabaseState } from "@/lib/adminTypes";
import { createAdminOpsDefaults } from "./adminSeedData";
import { hashPassword } from "./seed";

export const DEMO_ADMIN_ACCOUNTS = {
  super: {
    email: "admin@likestarsonearth.ca",
    password: "AdminStar2026!",
    name: "Super Admin",
  },
  staff: {
    email: "assumpta@likestarsonearth.ca",
    password: "StaffStar2026!",
    name: "Assumpta Ikeme",
  },
} as const;

export function createAdminSeedState(): AdminDatabaseState {
  const ops = createAdminOpsDefaults();
  return {
    admins: [
      {
        id: "adm-super-1",
        name: "Super Admin",
        email: DEMO_ADMIN_ACCOUNTS.super.email,
        passwordHash: hashPassword(DEMO_ADMIN_ACCOUNTS.super.password),
        role: "super",
        lastLogin: "Never",
        invitedBy: "System",
        active: true,
      },
      {
        id: "adm-staff-1",
        name: "Assumpta Ikeme",
        email: DEMO_ADMIN_ACCOUNTS.staff.email,
        passwordHash: hashPassword(DEMO_ADMIN_ACCOUNTS.staff.password),
        role: "admin",
        lastLogin: "Never",
        invitedBy: "Super Admin",
        active: true,
      },
    ],
    invites: [],
    sessions: [],
    payLinks: [],
    ledger: [],
    mailLog: [],
    auditLog: [],
    unsubscribedEmails: [],
    ...ops,
  };
}
