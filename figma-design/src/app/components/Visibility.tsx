import { useState, useRef, useEffect } from "react";
import { Globe, Users, Star, Heart, Lock, Check, ChevronDown, EyeOff } from "lucide-react";

export type VisibilityLevel = "public" | "team" | "leadership" | "pastoral" | "restricted";

const meta: Record<
  VisibilityLevel,
  {
    label: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    bg: string;
    text: string;
    ring: string;
  }
> = {
  public: {
    label: "Public",
    description: "Anyone in the church can see this.",
    icon: Globe,
    bg: "bg-[#EEF1F4]",
    text: "text-[#4B5563]",
    ring: "ring-[#E5E7EB]",
  },
  team: {
    label: "Team",
    description: "Visible to members of the assigned team.",
    icon: Users,
    bg: "bg-[#E8F0FB]",
    text: "text-[#3A7BC8]",
    ring: "ring-[#CFE0F6]",
  },
  leadership: {
    label: "Leadership",
    description: "Limited to staff and ministry leaders.",
    icon: Star,
    bg: "bg-[#FFF4E5]",
    text: "text-[#C77A2C]",
    ring: "ring-[#FCE3C2]",
  },
  pastoral: {
    label: "Pastoral",
    description: "Pastoral staff only — handled with discretion.",
    icon: Heart,
    bg: "bg-[#F1EAFB]",
    text: "text-[#7A5BB8]",
    ring: "ring-[#E1D2F4]",
  },
  restricted: {
    label: "Restricted",
    description: "Only people explicitly named on the record.",
    icon: Lock,
    bg: "bg-[#FDECEC]",
    text: "text-[#C84747]",
    ring: "ring-[#F8CECE]",
  },
};

export function Visibility({ level, showLabel = true }: { level: VisibilityLevel; showLabel?: boolean }) {
  const m = meta[level];
  const Icon = m.icon;
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${m.bg} ${m.text}`}
      title={`Visibility: ${m.label} — ${m.description}`}
    >
      <Icon className="w-3 h-3" />
      {showLabel && m.label}
    </span>
  );
}

export function VisibilityDot({ level }: { level: VisibilityLevel }) {
  const m = meta[level];
  const Icon = m.icon;
  return (
    <span
      aria-label={`Visibility: ${m.label}`}
      title={`${m.label} — ${m.description}`}
      className={`inline-flex items-center justify-center w-5 h-5 rounded-full ${m.bg} ${m.text}`}
    >
      <Icon className="w-3 h-3" />
    </span>
  );
}

export function VisibilitySelector({
  value,
  onChange,
  align = "left",
}: {
  value: VisibilityLevel;
  onChange: (v: VisibilityLevel) => void;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = meta[value];
  const CurrentIcon = current.icon;

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <div ref={ref} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs ${current.bg} ${current.text} hover:ring-1 ${current.ring}`}
      >
        <CurrentIcon className="w-3.5 h-3.5" />
        {current.label}
        <ChevronDown className="w-3 h-3 opacity-70" />
      </button>

      {open && (
        <div
          className={`absolute z-20 mt-1 ${align === "right" ? "right-0" : "left-0"} w-64 bg-white border border-[#E5E7EB] rounded-xl shadow-lg p-1`}
          role="listbox"
        >
          {(Object.keys(meta) as VisibilityLevel[]).map((lvl) => {
            const m = meta[lvl];
            const Icon = m.icon;
            const selected = lvl === value;
            return (
              <button
                key={lvl}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(lvl);
                  setOpen(false);
                }}
                className="w-full text-left flex items-start gap-2.5 px-2.5 py-2 rounded-lg hover:bg-[#F7F9FB]"
              >
                <span className={`mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-full ${m.bg} ${m.text} shrink-0`}>
                  <Icon className="w-3.5 h-3.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm text-[#2F2F2F]">{m.label}</span>
                    {selected && <Check className="w-3.5 h-3.5 text-[#4A90E2]" />}
                  </span>
                  <span className="block text-xs text-[#4B5563] mt-0.5">{m.description}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function RestrictedPlaceholder({
  level = "restricted",
  summary,
  className = "",
}: {
  level?: VisibilityLevel;
  summary?: string;
  className?: string;
}) {
  const m = meta[level];
  return (
    <div
      className={`flex items-start gap-3 rounded-xl border border-dashed border-[#E5E7EB] bg-[#F7F9FB] px-4 py-3 ${className}`}
      role="note"
      aria-label={`Hidden — ${m.label} visibility`}
    >
      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full ${m.bg} ${m.text} shrink-0`}>
        <EyeOff className="w-4 h-4" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-sm text-[#2F2F2F]">{m.label} — not visible to you</span>
          <Visibility level={level} />
        </div>
        <p className="mt-0.5 text-xs text-[#4B5563]">
          {summary ?? m.description} Contact a pastor if you believe you should have access.
        </p>
      </div>
    </div>
  );
}
