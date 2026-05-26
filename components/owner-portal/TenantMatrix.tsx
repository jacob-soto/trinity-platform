import type { ManagedTenantPortal } from "@/lib/owner-portal/schema";

interface TenantMatrixProps {
  tenants: ManagedTenantPortal[];
}

const HEALTH_TONE: Record<ManagedTenantPortal["syncHealth"], string> = {
  Synchronized: "var(--accent-strong)",
  Degraded: "var(--warn)",
  Nominal: "var(--accent)",
  Offline: "var(--danger)",
};

const PERIMETER_TONE: Record<
  ManagedTenantPortal["securityPerimeter"],
  string
> = {
  Secure: "var(--accent-strong)",
  Auditing: "var(--warn)",
  "Critical-Lockdown": "var(--danger)",
  Open: "var(--text-dim)",
};

export function TenantMatrix({ tenants }: TenantMatrixProps) {
  return (
    <div role="region" aria-labelledby="tenant-matrix-caption">
      <table data-testid="tenant-matrix">
        <caption id="tenant-matrix-caption">
          Real-time telemetry & synchronization across managed tenant portals.
        </caption>
        <thead>
          <tr>
            <th scope="col">Tenant</th>
            <th scope="col">Port mapping</th>
            <th scope="col">Sync engine</th>
            <th scope="col">Last AI_RECON</th>
            <th scope="col">Perimeter</th>
            <th scope="col">Ring</th>
          </tr>
        </thead>
        <tbody>
          {tenants.map((tenant) => (
            <tr
              key={tenant.id}
              data-testid={`tenant-row-${tenant.id}`}
            >
              <th scope="row" style={{ fontWeight: 600, color: "var(--text)" }}>
                {tenant.name}
              </th>
              <td style={{ fontFamily: "inherit", color: "var(--text-mute)" }}>
                <code>{tenant.portMapping}</code>
              </td>
              <td>
                <span
                  style={{
                    color: HEALTH_TONE[tenant.syncHealth],
                    fontWeight: 600,
                  }}
                  data-testid={`tenant-health-${tenant.id}`}
                >
                  {tenant.syncHealth}
                </span>
              </td>
              <td style={{ color: "var(--text-mute)" }}>
                <code>{tenant.lastReconVector}</code>
              </td>
              <td>
                <span
                  style={{
                    color: PERIMETER_TONE[tenant.securityPerimeter],
                    fontWeight: 600,
                  }}
                >
                  {tenant.securityPerimeter}
                </span>
              </td>
              <td style={{ color: "var(--text-dim)" }}>{tenant.ring}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
