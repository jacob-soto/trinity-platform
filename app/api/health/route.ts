import { NextResponse } from "next/server";
import { OWNER_PORTAL_MANIFEST } from "@/lib/owner-portal/manifest";

export const runtime = "edge";

export function GET() {
  return NextResponse.json({
    status: "ok",
    identity_enforced: true,
    portalId: OWNER_PORTAL_MANIFEST.portalId,
    environment: OWNER_PORTAL_MANIFEST.environment,
    orchestration: OWNER_PORTAL_MANIFEST.orchestration,
    timestamp: new Date().toISOString(),
  });
}
