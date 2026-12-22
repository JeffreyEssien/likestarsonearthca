"use client";

import { useState, type FormEvent } from "react";
import { Radio, Send } from "lucide-react";
import type { AdminMailLogEntry } from "@/lib/adminTypes";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";

interface MailLogTabProps {
  transport: Record<string, unknown>;
  mailLog: AdminMailLogEntry[];
  onChanged: (msg: string) => void;
}

export function MailLogTab({ transport, mailLog, onChanged }: MailLogTabProps) {
  const [testTo, setTestTo] = useState("hello@likestarsonearth.ca");
  const [sending, setSending] = useState(false);
  const [probeResult, setProbeResult] = useState<string | null>(null);

  const sendTest = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await apiFetch("/api/admin/mail", { method: "POST", body: JSON.stringify({ action: "test", to: testTo }) });
      onChanged(`Test email sent to ${testTo} and recorded in Mail Log.`);
    } finally {
      setSending(false);
    }
  };

  const runProbe = async () => {
    setSending(true);
    try {
      const res = await apiFetch<{ winner?: string }>("/api/admin/mail", {
        method: "POST",
        body: JSON.stringify({ action: "probe" }),
      });
      setProbeResult(res.winner ? `Verified working SMTP target: ${res.winner}` : "SMTP probe completed.");
      onChanged("SMTP transport probe completed.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-surface border border-outline p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-lg font-bold text-primary">SMTP Transport Status</h2>
            <span className={cn("px-2.5 py-0.5 text-xs font-label font-bold uppercase", transport.smtpConfigured ? "bg-accent-teal/15 text-primary" : "bg-error/15 text-error")}>
              {transport.smtpConfigured ? "Configured" : "Not configured"}
            </span>
          </div>
          <dl className="grid grid-cols-2 gap-2 text-xs font-body pt-1">
            <dt className="text-on-surface-variant">SMTP Host</dt>
            <dd className="font-mono font-semibold text-primary">{String(transport.smtpHost || "mail.likestarsonearth.ca")}</dd>
            <dt className="text-on-surface-variant">From Address</dt>
            <dd className="font-mono text-on-surface">{String(transport.from || "noreply@likestarsonearth.ca")}</dd>
            <dt className="text-on-surface-variant">Inbox Notify</dt>
            <dd className="font-mono text-on-surface">{String(transport.notify || "hello@likestarsonearth.ca")}</dd>
          </dl>
          <div className="pt-2">
            <button
              type="button"
              disabled={sending}
              onClick={() => void runProbe()}
              className="inline-flex items-center gap-2 px-4 py-2 border border-primary text-primary font-label text-xs font-bold uppercase tracking-wider hover:bg-primary hover:text-on-primary cursor-pointer"
            >
              <Radio className="w-3.5 h-3.5" aria-hidden="true" />
              Run SMTP Probe
            </button>
            {probeResult && <p className="text-xs font-semibold text-success mt-2">{probeResult}</p>}
          </div>
        </section>

        <form onSubmit={sendTest} className="bg-surface border border-outline p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="font-title text-lg font-bold text-primary">Send diagnostic test email</h2>
            <p className="font-body text-xs text-on-surface-variant mt-0.5">
              Verifies transactional booking receipts, waiver reminders, and pay links can deliver.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <input
              type="email"
              required
              value={testTo}
              onChange={(e) => setTestTo(e.target.value)}
              className="flex-1 min-w-[200px] border border-outline px-3 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 px-5 py-2 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-wider hover:bg-primary-hover cursor-pointer lsoe-press"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              Send Test
            </button>
          </div>
        </form>
      </div>

      <section className="bg-surface border border-outline p-6 overflow-x-auto">
        <h2 className="font-title text-lg font-bold text-primary mb-4">Outbound mail log ({mailLog.length})</h2>
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
              <th className="py-2">When</th>
              <th className="py-2">Recipient</th>
              <th className="py-2">Template &amp; Subject</th>
              <th className="py-2 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {mailLog.map((m) => (
              <tr key={m.id}>
                <td className="py-2.5 text-xs tabular-nums text-on-surface-variant whitespace-nowrap">{m.createdAt}</td>
                <td className="py-2.5 font-mono text-xs text-primary">{m.recipient}</td>
                <td className="py-2.5">
                  <p className="text-on-surface font-medium">{m.subject}</p>
                  <p className="text-xs text-on-surface-variant">{m.kind}{m.error ? ` · ${m.error}` : ""}</p>
                </td>
                <td className="py-2.5 text-right">
                  <span className={cn("px-2.5 py-0.5 text-xs font-label font-bold uppercase", m.ok ? "bg-accent-teal/15 text-primary" : "bg-error/15 text-error")}>
                    {m.ok ? "Delivered" : "Bounced"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
