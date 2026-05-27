import type { CryptographicAsset } from "@/lib/owner-portal/schema";

interface CryptoVaultProps {
  assets: CryptographicAsset[];
}

function daysSince(iso: string): number {
  return Math.floor((Date.now() - new Date(iso).getTime()) / 86_400_000);
}

export function CryptoVault({ assets }: CryptoVaultProps) {
  return (
    <ul
      data-testid="crypto-vault"
      aria-label="Cryptographic assets and rotation cadence"
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "grid",
        gap: 10,
      }}
    >
      {assets.map((asset) => {
        const overdue = daysSince(asset.lastRotatedAt) > asset.rotationCadenceDays;
        return (
          <li
            key={asset.id}
            data-testid={`crypto-asset-${asset.id}`}
            style={{
              background: "var(--bg-elev)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              padding: "12px 14px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                alignItems: "center",
              }}
            >
              <span style={{ fontWeight: 600, color: "var(--text)" }}>
                {asset.label}
              </span>
              <span
                style={{
                  fontSize: 11,
                  color: overdue ? "var(--danger)" : "var(--accent-strong)",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                }}
                data-testid={`crypto-status-${asset.id}`}
              >
                {overdue ? "ROTATE NOW" : "OK"}
              </span>
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 11,
                color: "var(--text-mute)",
                display: "flex",
                flexWrap: "wrap",
                gap: 16,
              }}
            >
              <span>
                <span style={{ color: "var(--text-dim)" }}>Alg</span>{" "}
                {asset.algorithm}
              </span>
              <span>
                <span style={{ color: "var(--text-dim)" }}>Rotate</span> every{" "}
                {asset.rotationCadenceDays}d
              </span>
              <span>
                <span style={{ color: "var(--text-dim)" }}>Age</span>{" "}
                {daysSince(asset.lastRotatedAt)}d
              </span>
            </div>
            <code
              style={{
                display: "block",
                marginTop: 6,
                fontSize: 11,
                color: "var(--text-dim)",
                wordBreak: "break-all",
              }}
            >
              {asset.thumbprint}
            </code>
          </li>
        );
      })}
    </ul>
  );
}
