// Production manifest for the Trinity Owner Portal. Conforms to the
// owner-portal.v1.json schema referenced via `$schema`.

import type { OwnerPortalManifest } from "./schema";

export const OWNER_PORTAL_MANIFEST: OwnerPortalManifest = {
  $schema: "https://trinity.internal/schemas/owner-portal.v1.json",
  portalId: "owner-unified-01",
  environment: "production-core",
  orchestration: {
    primaryFrontendPort: 3000,
    systemApiPort: 8080,
    secureGatewayPort: 443,
    syncIntervalMs: 1500,
  },
  failoverStrategy: {
    onPort8080Disconnect: "DELEGATE_TO_GATEWAY_BUFFER",
    maxQueueDepth: 500,
    retryBackoffFactor: 1.5,
  },
  aiVectorRecon: {
    engine: "@google/genai-sdk-proxy",
    enforceServerSideProxy: true,
    allowedContextTokensPerNode: 4096,
    secureStorageId: "hboundary-vault-asset-checksum",
  },
  tenantIsolation: {
    enforceStrictRingArchitecture: true,
    rootVerificationThumbprint: "SHA256:7b9a5c2e1d...f4e3d2c1b0",
  },
};
