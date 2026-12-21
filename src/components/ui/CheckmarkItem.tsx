import { Check } from "lucide-react";

export function CheckmarkItem({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-secondary text-secondary shrink-0">
        <Check className="w-5 h-5" aria-hidden="true" />
      </span>
      <span className="font-body text-base text-on-surface">{label}</span>
    </div>
  );
}
