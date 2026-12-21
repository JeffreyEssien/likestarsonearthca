import { PARTICIPANT_COUNTS } from "@/data/booking";

interface BookingDetailsFieldsProps {
  parentName: string;
  email: string;
  phone: string;
  participants: number;
  notes: string;
  onParentNameChange: (val: string) => void;
  onEmailChange: (val: string) => void;
  onPhoneChange: (val: string) => void;
  onParticipantsChange: (val: number) => void;
  onNotesChange: (val: string) => void;
}

export function BookingDetailsFields({
  parentName,
  email,
  phone,
  participants,
  notes,
  onParentNameChange,
  onEmailChange,
  onPhoneChange,
  onParticipantsChange,
  onNotesChange,
}: BookingDetailsFieldsProps) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary lowercase">
        3. checkout details
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
          Your Name
          <input
            type="text"
            value={parentName}
            onChange={(e) => onParentNameChange(e.target.value)}
            placeholder="Maya MacLeod"
            className="border border-outline bg-surface px-4 py-3 font-body text-sm font-normal text-on-surface"
          />
        </label>
        <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => onEmailChange(e.target.value)}
            placeholder="maya@example.ca"
            className="border border-outline bg-surface px-4 py-3 font-body text-sm font-normal text-on-surface"
          />
        </label>
        <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
          Phone
          <input
            type="tel"
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder="(902) 412-9400"
            className="border border-outline bg-surface px-4 py-3 font-body text-sm font-normal text-on-surface"
          />
        </label>
        <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
          Participants
          <select
            value={participants}
            onChange={(e) => onParticipantsChange(Number(e.target.value))}
            className="border border-outline bg-surface px-4 py-3 font-body text-sm font-normal text-on-surface"
          >
            {PARTICIPANT_COUNTS.map((opt) => (
              <option key={opt.count} value={opt.count}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
        Sensory Preferences (optional)
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder="Quiet check-in, dimmed lights, or accessibility notes..."
          className="border border-outline bg-surface px-4 py-3 font-body text-sm font-normal text-on-surface"
        />
      </label>
    </div>
  );
}
