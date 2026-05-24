import { NextResponse } from "next/server";
import { getProductionSummary } from "@/lib/production/checks";

export async function GET() {
  const summary = getProductionSummary();

  return NextResponse.json({
    ok: summary.readyForCoreTest,
    service: "lengkaracode-web",
    version: summary.appVersion,
    requiredReady: summary.requiredReady,
    requiredTotal: summary.requiredTotal,
    missingRequired: summary.missingRequired,
    optionalConfigured: summary.optionalConfigured,
    timestamp: new Date().toISOString(),
  });
}
