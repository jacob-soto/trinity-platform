import { SectionCard } from "@/components/owner-portal/SectionCard";
import { StatTile } from "@/components/owner-portal/StatTile";
import { TenantMatrix } from "@/components/owner-portal/TenantMatrix";
import { CryptoVault } from "@/components/owner-portal/CryptoVault";
import { AIReconMatrix } from "@/components/owner-portal/AIReconMatrix";
import { ManifestViewer } from "@/components/owner-portal/ManifestViewer";
import {
  AI_RECON_RULES,
  CRYPTOGRAPHIC_ASSETS,
  TENANT_PORTALS,
} from "@/lib/owner-portal/data";
import { OWNER_PORTAL_MANIFEST } from "@/lib/owner-portal/manifest";

export const metadata = { title: "Unified Owner Portal" };

export default function OwnerPortalPage() {
  const totalTenants = TENANT_PORTALS.length;
  const degraded = TENANT_PORTALS.filter(
    (t) => t.syncHealth === "Degraded" || t.syncHealth === "Offline",
  ).length;
  const ring0 = TENANT_PORTALS.filter((t) => t.ring === "Ring-0").length;
  const totalKeys = CRYPTOGRAPHIC_ASSETS.length;

  return (
    <>
      <header
        style={{
          borderBottom: "1px solid var(--border)",
          padding: "24px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 11,
            color: "var(--text-dim)",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
          }}
        >
          Trinity Core // Ring-0 Owner Plane
        </p>
        <h1
          style={{
            margin: 0,
            fontSize: 26,
            color: "var(--text)",
            letterSpacing: "0.04em",
          }}
        >
          Unified Owner Portal
        </h1>
        <p
          style={{
            margin: "4px 0 0 0",
            color: "var(--text-mute)",
            fontSize: 13,
          }}
        >
          Aggregates tenant orchestration, cryptographic boundaries, AI_RECON
          configuration, and the Asynchronous Delta Journal (ADJ) failover
          plane across ports 3000 / 8080 / 443.
        </p>
      </header>

      <main
        id="owner-main"
        tabIndex={-1}
        data-testid="owner-main"
        style={{
          padding: "24px 32px",
          display: "grid",
          gap: 24,
          maxWidth: 1400,
          margin: "0 auto",
        }}
      >
        <section
          aria-labelledby="kpi-heading"
          style={{ display: "grid", gap: 16 }}
        >
          <h2 id="kpi-heading" className="sr-only">
            Platform key performance indicators
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 12,
            }}
            data-testid="kpi-grid"
          >
            <StatTile
              label="Managed Tenants"
              value={totalTenants}
              hint={`${degraded} degraded`}
              tone={degraded > 0 ? "warn" : "good"}
              testId="kpi-tenants"
            />
            <StatTile
              label="Ring-0 Nodes"
              value={ring0}
              hint="Critical lockdown plane"
              tone="danger"
              testId="kpi-ring0"
            />
            <StatTile
              label="Active Keys"
              value={totalKeys}
              hint="Boundary isolation vault"
              tone="default"
              testId="kpi-keys"
            />
            <StatTile
              label="Sync Interval"
              value={`${OWNER_PORTAL_MANIFEST.orchestration.syncIntervalMs} ms`}
              hint="Async Delta Journal cadence"
              testId="kpi-sync"
            />
          </div>
        </section>

        <SectionCard
          id="tenant-partition"
          title="Global Tenant Partition Matrix"
          subtitle="Real-time telemetry & state-replication parity across managed portals."
          ringLevel="Ring-0"
        >
          <TenantMatrix tenants={TENANT_PORTALS} />
        </SectionCard>

        <div
          style={{
            display: "grid",
            gap: 24,
            gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
          }}
        >
          <SectionCard
            id="ai-recon"
            title="AI_RECON Configuration Matrix"
            subtitle="Region-scoped token budgets, fallback strategies, and rule notes for @google/genai-sdk-proxy."
            ringLevel="Ring-1"
          >
            <AIReconMatrix rules={AI_RECON_RULES} />
          </SectionCard>

          <SectionCard
            id="crypto-vault"
            title="Cryptographic & Boundary Isolation Vault"
            subtitle="Key rotation cadence and thumbprints. Secrets never leave the gateway tier."
            ringLevel="Ring-0"
          >
            <CryptoVault assets={CRYPTOGRAPHIC_ASSETS} />
          </SectionCard>
        </div>

        <SectionCard
          id="manifest"
          title="Owner Portal Manifest (v1)"
          subtitle="Parsed at boot. Validates orchestration ports, failover, AI_RECON, and tenant isolation."
          ringLevel="Ring-2"
        >
          <ManifestViewer manifest={OWNER_PORTAL_MANIFEST} />
        </SectionCard>
      </main>
    </>
  );
}
