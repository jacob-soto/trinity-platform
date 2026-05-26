"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { AIReconRule } from "@/lib/owner-portal/schema";

interface AIReconMatrixProps {
  rules: AIReconRule[];
}

export function AIReconMatrix({ rules }: AIReconMatrixProps) {
  const groupId = useId();
  const liveId = useId();
  const [selected, setSelected] = useState<string>(rules[0]?.id ?? "");
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = rules.find((r) => r.id === selected) ?? rules[0];

  if (!active) return null;

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number | null = null;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (index + 1) % rules.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (index - 1 + rules.length) % rules.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = rules.length - 1;
        break;
      default:
        return;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const next = rules[nextIndex];
    if (!next) return;
    setSelected(next.id);
    buttonRefs.current[nextIndex]?.focus();
  }

  return (
    <div
      role="region"
      aria-labelledby={`${groupId}-label`}
      data-testid="ai-recon-matrix"
      style={{ display: "flex", flexDirection: "column", gap: 12 }}
    >
      <div
        role="radiogroup"
        aria-labelledby={`${groupId}-label`}
        style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
      >
        <span
          id={`${groupId}-label`}
          style={{
            fontSize: 11,
            textTransform: "uppercase",
            color: "var(--text-dim)",
            letterSpacing: "0.08em",
            alignSelf: "center",
            marginRight: 4,
          }}
        >
          Region
        </span>
        {rules.map((rule, index) => {
          const isActive = rule.id === selected;
          return (
            <button
              key={rule.id}
              ref={(node) => {
                buttonRefs.current[index] = node;
              }}
              type="button"
              role="radio"
              aria-checked={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setSelected(rule.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              data-testid={`ai-recon-tab-${rule.region}`}
              style={{
                background: isActive
                  ? "rgba(74, 217, 194, 0.12)"
                  : "var(--bg-elev)",
                color: isActive ? "var(--accent)" : "var(--text-mute)",
                border: `1px solid ${
                  isActive ? "var(--accent)" : "var(--border)"
                }`,
                padding: "6px 12px",
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {rule.region}
            </button>
          );
        })}
      </div>

      <p
        id={liveId}
        role="status"
        aria-live="polite"
        style={{ margin: 0, fontSize: 12, color: "var(--text-mute)" }}
        data-testid="ai-recon-summary"
      >
        Active rule: <strong style={{ color: "var(--text)" }}>{active.id}</strong> —
        budget{" "}
        <strong style={{ color: "var(--accent)" }}>
          {active.tokenBudgetPerMinute.toLocaleString()}
        </strong>{" "}
        tokens/min, fallback{" "}
        <code style={{ color: "var(--accent-strong)" }}>{active.fallback}</code>
      </p>

      <dl
        aria-label="Active AI_RECON rule details"
        style={{
          margin: 0,
          display: "grid",
          gridTemplateColumns: "minmax(120px, max-content) 1fr",
          gap: "6px 16px",
          fontSize: 12,
        }}
      >
        <dt style={{ color: "var(--text-dim)" }}>Token budget</dt>
        <dd
          style={{ margin: 0, color: "var(--text)" }}
          data-testid="ai-recon-budget"
        >
          {active.tokenBudgetPerMinute.toLocaleString()} / min
        </dd>
        <dt style={{ color: "var(--text-dim)" }}>Fallback</dt>
        <dd style={{ margin: 0 }} data-testid="ai-recon-fallback">
          <code>{active.fallback}</code>
        </dd>
        <dt style={{ color: "var(--text-dim)" }}>Notes</dt>
        <dd style={{ margin: 0, color: "var(--text-mute)" }}>{active.notes}</dd>
      </dl>
    </div>
  );
}
