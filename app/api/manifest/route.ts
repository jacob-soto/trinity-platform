import { NextResponse } from "next/server";
import { OWNER_PORTAL_MANIFEST } from "@/lib/owner-portal/manifest";

export const runtime = "edge";

export function GET() {
  return NextResponse.json(OWNER_PORTAL_MANIFEST);
}
