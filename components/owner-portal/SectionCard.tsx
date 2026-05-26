import type { ReactNode } from "react";

interface SectionCardProps {
  id: string;
  title: string;
  subtitle?: string;
  ringLevel?: "Ring-0" | "Ring-1" | "Ring-2";
  children: ReactNode;
  testId?: string;
}

const RING_COLOR: Record<NonNullable<SectionCardProps["ringLevel"]>, string> = {
  "Ring-0": "var(--danger)",
  "Ring-1": "var(--accent)",
  "Ring-2": "var(--info)",
};

export function SectionCard({
  id,
  title,
  subtitle,
  ringLevel,
  children,
  testId,
}: SectionCardProps) {
  const titleId = `${id}-title`;
  const descId = subtitle ? `${id}-desc` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      aria-describedby={descId}
      data-testid={testId ?? id}
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: 20,
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 16,
        }}
      >
        <div>
          <h2
            id={titleId}
            style={{
              margin: 0,
              fontSize: 16,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "var(--text)",
            }}
          >
            {title}
          </h2>
          {subtitle ? (
            <p
              id={descId}
              style={{
                margin: "4px 0 0 0",
                color: "var(--text-mute)",
                fontSize: 12,
                lineHeight: 1.5,
              }}
            >
              {subtitle}
            </p>
          ) : null}
        </div>
        {ringLevel ? (
          <span
            aria-label={`Authorization ring level ${ringLevel}`}
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: RING_COLOR[ringLevel],
              border: `1px solid ${RING_COLOR[ringLevel]}`,
              padding: "2px 8px",
              borderRadius: 999,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            {ringLevel}
          </span>
        ) : null}
      </header>
      <div>{children}</div>
    </section>
  );
}
