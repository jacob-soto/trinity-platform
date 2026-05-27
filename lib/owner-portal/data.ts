// Static fixtures for the Owner Portal dashboard. Replace with live API
// calls when the upstream Trinity Core publishes its inventory feed.

import type {
  AIReconRule,
  CryptographicAsset,
  ManagedTenantPortal,
} from "./schema";

export const TENANT_PORTALS: ManagedTenantPortal[] = [
  {
    id: "tenant-alpha",
    name: "Alpha-Core-Node",
    portMapping: "3000 → 8080",
    syncHealth: "Synchronized",
    lastReconVector: "VECTOR_SCAN_COMPLETE",
    securityPerimeter: "Secure",
    ring: "Ring-1",
  },
  {
    id: "tenant-beta",
    name: "Beta-Edge-Node",
    portMapping: "3001 → 8082",
    syncHealth: "Degraded",
    lastReconVector: "RECON_FALLBACK_BUFFERED",
    securityPerimeter: "Auditing",
    ring: "Ring-2",
  },
  {
    id: "tenant-gamma",
    name: "Secure-Gateway-Hub",
    portMapping: "443 → Internal",
    syncHealth: "Nominal",
    lastReconVector: "GATEWAY_PASS_THROUGH",
    securityPerimeter: "Critical-Lockdown",
    ring: "Ring-0",
  },
  {
    id: "tenant-delta",
    name: "Delta-Telemetry-Node",
    portMapping: "3002 → 8081",
    syncHealth: "Synchronized",
    lastReconVector: "VECTOR_SCAN_COMPLETE",
    securityPerimeter: "Secure",
    ring: "Ring-1",
  },
];

export const CRYPTOGRAPHIC_ASSETS: CryptographicAsset[] = [
  {
    id: "key-root-001",
    label: "Root Boundary Signing Key",
    algorithm: "Ed25519",
    thumbprint: "SHA256:7b9a5c2e1d...f4e3d2c1b0",
    rotationCadenceDays: 90,
    lastRotatedAt: "2026-05-12T08:00:00Z",
  },
  {
    id: "key-tenant-002",
    label: "Tenant Provisioning Key",
    algorithm: "RSA-4096",
    thumbprint: "SHA256:3f8b1a9c0e...b2c4d6e8f0",
    rotationCadenceDays: 30,
    lastRotatedAt: "2026-05-21T14:25:00Z",
  },
  {
    id: "key-vault-003",
    label: "Vault Envelope Key",
    algorithm: "AES-256-GCM",
    thumbprint: "SHA256:2c4d6e8f0a...1a3b5c7d9e",
    rotationCadenceDays: 14,
    lastRotatedAt: "2026-05-23T19:00:00Z",
  },
  {
    id: "key-recon-004",
    label: "AI_RECON Context Key",
    algorithm: "X25519",
    thumbprint: "SHA256:9e7d5b3a1c...0f2e4d6b8a",
    rotationCadenceDays: 7,
    lastRotatedAt: "2026-05-24T03:45:00Z",
  },
];

export const AI_RECON_RULES: AIReconRule[] = [
  {
    id: "rule-na-east",
    region: "na-east",
    tokenBudgetPerMinute: 12_000,
    fallback: "ADJ_BUFFER",
    notes: "Primary commerce traffic — buffer to delta journal on overrun.",
  },
  {
    id: "rule-na-west",
    region: "na-west",
    tokenBudgetPerMinute: 6_000,
    fallback: "BACKEND_HOT_RELOAD",
    notes:
      "Lower base load; reload the inference worker on persistent schema drift.",
  },
  {
    id: "rule-eu-cent",
    region: "eu-central",
    tokenBudgetPerMinute: 8_000,
    fallback: "SECURITY_LOG_DUMP",
    notes: "GDPR-sensitive region. Dump terminal threads on hang.",
  },
];
