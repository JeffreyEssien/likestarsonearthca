"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import {
  COMMITMENT_PILLARS,
  POLICY_TABS,
  type PolicyTabId,
} from "@/data/accessibility";
import { cn } from "@/lib/cn";

const TONE_CLASSES = {
  gold: "bg-accent-gold text-on-accent-gold",
  coral: "bg-accent-coral text-on-accent-coral",
  teal: "bg-accent-teal text-on-accent-teal",
};

export function ComplianceTabsClient() {
  const [activeTab, setActiveTab] = useState<PolicyTabId>("accessibility");
  const current = POLICY_TABS.find((t) => t.id === activeTab) || POLICY_TABS[0];

  const jumpToTab = (tabId: PolicyTabId) => {
    setActiveTab(tabId);
    document.getElementById("policies")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section id="pillars" className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-primary lowercase">
              our studio commitments
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {COMMITMENT_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.tabId} delay={idx * 0.08} className="h-full">
                <article
                  className={cn(
                    "h-full flex flex-col overflow-hidden lsoe-card",
                    TONE_CLASSES[pillar.tone]
                  )}
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={pillar.imageSrc}
                      alt={pillar.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-3">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold lowercase">
                        {pillar.title}
                      </h3>
                      <p className="font-body text-sm sm:text-base leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => jumpToTab(pillar.tabId)}
                      className="w-full inline-flex items-center justify-center px-6 py-4 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover transition-colors cursor-pointer lsoe-press"
                    >
                      {pillar.ctaLabel}
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="policies"
        className="bg-surface-alt py-16 sm:py-24 px-6 sm:px-8 border-t border-outline"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <div
            role="tablist"
            aria-label="Policy sections"
            className="flex items-center gap-2 overflow-x-auto scroll-snap-row pb-1"
          >
            {POLICY_TABS.map((tab) => {
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "px-5 py-3 font-label text-xs sm:text-sm font-semibold uppercase tracking-wider shrink-0 border transition-colors cursor-pointer lsoe-press",
                    selected
                      ? "bg-primary text-on-primary border-primary"
                      : "bg-surface text-on-surface border-outline hover:border-primary"
                  )}
                >
                  {tab.tabLabel}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="bg-surface border border-outline p-6 sm:p-10 flex flex-col gap-8"
          >
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-primary lowercase">
              {current.heading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {current.items.map((item) => (
                <div
                  key={item.title}
                  className="border-l-4 border-secondary pl-5 flex flex-col gap-2"
                >
                  <h3 className="font-title text-lg font-bold text-primary">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
