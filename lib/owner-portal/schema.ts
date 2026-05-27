// Trinity Owner Portal schema — derived from the `owner-portal.v1.json`
// manifest, with strict typing for the orchestration / failover / AI vectors.

export type RingLevel = "Ring-0" | "Ring-1" | "Ring-2";

export type SyncEngineHealth =
  | "Synchronized"
  | "Degraded"
  | "Nominal"
  | "Offline";

export type SecurityPerimeter =
  | "Secure"
  | "Auditing"
  | "Critical-Lockdown"
  | "Open";

export interface OrchestrationConfig {
  primaryFrontendPort: number;
  systemApiPort: number;
  secureGatewayPort: number;
  syncIntervalMs: number;
}

export interface FailoverStrategy {
  onPort8080Disconnect:
    | "DELEGATE_TO_GATEWAY_BUFFER"
    | "QUEUE_AND_DROP"
    | "HARD_FAIL";
  maxQueueDepth: number;
  retryBackoffFactor: number;
}

export interface AIVectorReconConfig {
  engine: string;
  enforceServerSideProxy: boolean;
  allowedContextTokensPerNode: number;
  secureStorageId: string;
}

export interface TenantIsolationConfig {
  enforceStrictRingArchitecture: boolean;
  rootVerificationThumbprint: string;
}

export interface OwnerPortalManifest {
  $schema: string;
  portalId: string;
  environment: "production-core" | "staging-core" | "development-core";
  orchestration: OrchestrationConfig;
  failoverStrategy: FailoverStrategy;
  aiVectorRecon: AIVectorReconConfig;
  tenantIsolation: TenantIsolationConfig;
}

export interface ManagedTenantPortal {
  id: string;
  name: string;
  portMapping: string;
  syncHealth: SyncEngineHealth;
  lastReconVector: string;
  securityPerimeter: SecurityPerimeter;
  ring: RingLevel;
}

export interface CryptographicAsset {
  id: string;
  label: string;
  algorithm: "Ed25519" | "RSA-4096" | "AES-256-GCM" | "X25519";
  thumbprint: string;
  rotationCadenceDays: number;
  lastRotatedAt: string;
}

export interface AIReconRule {
  id: string;
  region: string;
  tokenBudgetPerMinute: number;
  fallback:
    | "SECURITY_LOG_DUMP"
    | "BACKEND_HOT_RELOAD"
    | "ADJ_BUFFER"
    | "REJECT";
  notes: string;
}
