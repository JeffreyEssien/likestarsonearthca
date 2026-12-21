-- Migration: 0001_init
-- PostgreSQL schema for Like Stars on Earth (Sensory Centre) Inc.
-- Run this migration when connecting the production database to replace the JSON store.

CREATE TABLE IF NOT EXISTS "User" (
  "id" TEXT PRIMARY KEY,
  "fullName" TEXT NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "passwordHash" TEXT,
  "googleId" TEXT UNIQUE,
  "phone" TEXT,
  "country" TEXT DEFAULT 'Canada',
  "streetAddress" TEXT,
  "city" TEXT DEFAULT 'Bedford',
  "province" TEXT DEFAULT 'Nova Scotia',
  "postalCode" TEXT,
  "playCredits" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "FamilyMember" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "relationship" TEXT NOT NULL,
  "firstName" TEXT NOT NULL,
  "lastName" TEXT NOT NULL,
  "preferredName" TEXT,
  "pronouns" TEXT,
  "dob" TEXT,
  "email" TEXT,
  "phone" TEXT,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "SessionSlot" (
  "id" TEXT PRIMARY KEY,
  "programId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "dateIso" TEXT NOT NULL,
  "dateLabel" TEXT NOT NULL,
  "timeLabel" TEXT NOT NULL,
  "capacity" INTEGER NOT NULL,
  "bookedCount" INTEGER NOT NULL DEFAULT 0,
  "basePrice" NUMERIC(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS "Booking" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT REFERENCES "User"("id") ON DELETE SET NULL,
  "slotId" TEXT REFERENCES "SessionSlot"("id") ON DELETE SET NULL,
  "programId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "durationLabel" TEXT NOT NULL,
  "dateLabel" TEXT NOT NULL,
  "timeLabel" TEXT NOT NULL,
  "participants" INTEGER NOT NULL DEFAULT 1,
  "contactName" TEXT NOT NULL,
  "contactEmail" TEXT NOT NULL,
  "contactPhone" TEXT,
  "sensoryNotes" TEXT,
  "subtotal" NUMERIC(10,2) NOT NULL,
  "discount" NUMERIC(10,2) NOT NULL DEFAULT 0,
  "hst" NUMERIC(10,2) NOT NULL,
  "total" NUMERIC(10,2) NOT NULL,
  "paymentMethod" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'current',
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "ClubEnrollment" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "clubName" TEXT NOT NULL,
  "participantName" TEXT NOT NULL,
  "joinedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "Membership" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL UNIQUE REFERENCES "User"("id") ON DELETE CASCADE,
  "planName" TEXT NOT NULL DEFAULT 'Sensory Play & Exploration Membership',
  "status" TEXT NOT NULL DEFAULT 'active',
  "quantity" INTEGER NOT NULL DEFAULT 1,
  "biweeklyPrice" NUMERIC(10,2) NOT NULL DEFAULT 49.99,
  "whoFor" TEXT,
  "starName" TEXT,
  "startedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "PurchaseReceipt" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT REFERENCES "User"("id") ON DELETE SET NULL,
  "transactionId" TEXT NOT NULL,
  "item" TEXT NOT NULL,
  "subtotal" NUMERIC(10,2) NOT NULL,
  "hst" NUMERIC(10,2) NOT NULL,
  "total" NUMERIC(10,2) NOT NULL,
  "amountLabel" TEXT NOT NULL,
  "method" TEXT NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS "DocumentConsent" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "docType" TEXT NOT NULL,
  "status" TEXT NOT NULL,
  "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE ("userId", "docType")
);

CREATE TABLE IF NOT EXISTS "ContactMessage" (
  "id" TEXT PRIMARY KEY,
  "topic" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "participantName" TEXT,
  "email" TEXT NOT NULL,
  "phone" TEXT,
  "message" TEXT NOT NULL,
  "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS "idx_family_user" ON "FamilyMember"("userId");
CREATE INDEX IF NOT EXISTS "idx_booking_user" ON "Booking"("userId");
CREATE INDEX IF NOT EXISTS "idx_club_user" ON "ClubEnrollment"("userId");
CREATE INDEX IF NOT EXISTS "idx_receipt_user" ON "PurchaseReceipt"("userId");
