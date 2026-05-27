"use client";

import { useState } from "react";
import type { OwnerPortalManifest } from "@/lib/owner-portal/schema";

interface ManifestViewerProps {
  manifest: OwnerPortalManifest;
}

export function ManifestViewer({ manifest }: ManifestViewerProps) {
  const [copied, setCopied] = useState(false);
  const json = JSON.stringify(manifest, null, 2);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      data-testid="manifest-viewer"
      style={{ display: "flex", flexDirection: "column", gap: 8 }}
    >
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy manifest JSON to clipboard"
          data-testid="manifest-copy-button"
          style={{
            background: "var(--bg-elev)",
            color: "var(--accent)",
            border: "1px solid var(--accent)",
            padding: "4px 12px",
            borderRadius: 6,
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {copied ? "Copied" : "Copy JSON"}
        </button>
      </div>
      <pre
        aria-label="Owner portal manifest JSON"
        style={{
          margin: 0,
          background: "var(--bg-elev)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          padding: 16,
          overflowX: "auto",
          fontSize: 12,
          color: "var(--text-mute)",
          maxHeight: 360,
        }}
      >
        {json}
      </pre>
    </div>
  );
}
