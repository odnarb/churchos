export type VisibilityLevel = "public" | "team" | "leadership" | "pastoral" | "restricted";

const visibilityMeta: Record<VisibilityLevel, { label: string; description: string }> = {
  public: {
    label: "Public",
    description: "Anyone in the church can see this.",
  },
  team: {
    label: "Team",
    description: "Visible to members of the assigned team.",
  },
  leadership: {
    label: "Leadership",
    description: "Limited to staff and ministry leaders.",
  },
  pastoral: {
    label: "Pastoral",
    description: "Pastoral staff only.",
  },
  restricted: {
    label: "Restricted",
    description: "Only explicitly named users can see this.",
  },
};

/** Renders the canonical visibility badge used by care, people, and notes surfaces. */
export function VisibilityBadge({
  level,
  showLabel = true,
}: {
  level: VisibilityLevel;
  showLabel?: boolean;
}) {
  const meta = visibilityMeta[level];

  return (
    <span className={`visibility-badge visibility-${level}`} title={`${meta.label}: ${meta.description}`}>
      <span aria-hidden="true" className="visibility-dot" />
      {showLabel ? meta.label : null}
    </span>
  );
}

/** Shows that a sensitive record exists without exposing its content. */
export function RestrictedPlaceholder({ summary }: { summary: string }) {
  return (
    <div className="restricted-placeholder" role="note">
      <VisibilityBadge level="restricted" />
      <p>{summary} Ask a pastor if you believe you should have access.</p>
    </div>
  );
}
