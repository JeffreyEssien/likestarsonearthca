"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Receipt } from "lucide-react";
import type { PurchaseRecord } from "@/data/dashboard";
import { cn } from "@/lib/cn";

export function ReceiptsTab({ receipts }: { receipts: PurchaseRecord[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <p className="font-body text-sm text-on-surface-variant">
        Paid visits and credit-covered bookings. Open a card for the session
        date and amount.
      </p>

      {receipts.length === 0 ? (
        <div className="bg-surface border border-outline p-10 text-center flex flex-col items-center gap-4">
          <Receipt className="w-8 h-8 text-secondary" aria-hidden="true" />
          <p className="font-body text-sm text-on-surface-variant">
            No receipts yet. Card payments and credit-covered visits both appear
            here.
          </p>
          <Link
            href="/book"
            className="px-6 py-3 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover lsoe-press"
          >
            Book a session
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {receipts.map((r) => {
            const expanded = openId === r.id;
            return (
              <div key={r.id} className="bg-surface border border-outline">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpenId(expanded ? null : r.id)}
                  className="w-full p-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-surface-alt/60"
                >
                  <div>
                    <p className="font-title text-sm font-bold text-primary">{r.item}</p>
                    <p className="font-body text-xs text-on-surface-variant">{r.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-title text-sm font-bold text-primary tabular-nums">{r.amount}</span>
                    <ChevronDown className={cn("w-4 h-4 text-secondary transition-transform", expanded && "rotate-180")} />
                  </div>
                </button>
                {expanded && (
                  <div className="px-5 pb-5 pt-2 border-t border-outline text-xs font-body text-on-surface-variant flex flex-col gap-1">
                    <p><strong>Receipt ID:</strong> {r.id}</p>
                    <p><strong>Payment method:</strong> {r.method}</p>
                    <p><strong>Merchant:</strong> Like Stars on Earth (Sensory Centre) Inc. · Bedford, NS</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
