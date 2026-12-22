export type CheckoutItem = "bundle" | "membership";

export const CHECKOUT_ITEMS: Record<
  CheckoutItem,
  { title: string; subtitle: string; subtotal: number; billingNote: string }
> = {
  bundle: {
    title: "10-Visit Sensory Play Bundle",
    subtitle: "Adds 10 non-expiring Play Credits ($20 / visit · Save 20%)",
    subtotal: 200,
    billingNote: "One-time purchase · Credits apply automatically at checkout",
  },
  membership: {
    title: "Sensory Play & Exploration Membership",
    subtitle: "Unlimited 90-minute standard visits + early club access",
    subtotal: 49.99,
    billingNote: "Billed bi-weekly · Cancel anytime with 30 days' notice",
  },
};

export function CheckoutSummaryAside({ item }: { item: CheckoutItem }) {
  const current = CHECKOUT_ITEMS[item];
  const hst = +(current.subtotal * 0.14).toFixed(2);
  const total = (current.subtotal + hst).toFixed(2);

  return (
    <aside className="lg:col-span-5 bg-primary text-on-primary p-7 flex flex-col gap-4 lsoe-grain">
      <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-gold">
        Order Summary
      </span>
      <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight lowercase">
        {current.title}
      </h2>
      <p className="font-body text-sm text-on-primary/85">{current.subtitle}</p>
      <dl className="flex flex-col gap-2.5 text-sm border-y border-white/15 py-4 tabular-nums">
        <div className="flex justify-between">
          <dt className="text-on-primary/85">Subtotal</dt>
          <dd>${current.subtotal.toFixed(2)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-on-primary/85">Nova Scotia HST (14%)</dt>
          <dd>${hst.toFixed(2)}</dd>
        </div>
        <div className="flex justify-between font-bold text-base pt-2 border-t border-white/15">
          <dt>Total due today</dt>
          <dd>${total} CAD</dd>
        </div>
      </dl>
      <p className="font-body text-xs text-on-primary/80">{current.billingNote}</p>
    </aside>
  );
}
