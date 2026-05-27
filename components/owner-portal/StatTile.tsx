interface StatTileProps {
  label: string;
  value: string | number;
  hint?: string;
  tone?: "default" | "good" | "warn" | "danger";
  testId?: string;
}

const TONE_COLOR: Record<NonNullable<StatTileProps["tone"]>, string> = {
  default: "var(--accent)",
  good: "var(--accent-strong)",
  warn: "var(--warn)",
  danger: "var(--danger)",
};

export function StatTile({
  label,
  value,
  hint,
  tone = "default",
  testId,
}: StatTileProps) {
  return (
    <div
      data-testid={testId}
      style={{
        background: "var(--bg-elev)",
        border: "1px solid var(--border)",
        borderRadius: 10,
        padding: "14px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 4,
      }}
    >
      <span
        style={{
          fontSize: 10,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "var(--text-dim)",
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: 22,
          fontWeight: 700,
          color: TONE_COLOR[tone],
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value}
      </span>
      {hint ? (
        <span style={{ fontSize: 11, color: "var(--text-mute)" }}>{hint}</span>
      ) : null}
    </div>
  );
}
