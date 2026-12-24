import {
  BUSINESS_BASELINE_STATUS,
  BUSINESS_BASELINE_VERSION,
  BUSINESS_SOURCE_URL,
  WEBSITE_SYNCED_VERSION,
} from "@/data/business-version";

export function GET() {
  return Response.json({
    businessVersion: BUSINESS_BASELINE_VERSION,
    websiteSyncedVersion: WEBSITE_SYNCED_VERSION,
    inSync: BUSINESS_BASELINE_VERSION === WEBSITE_SYNCED_VERSION,
    status: BUSINESS_BASELINE_STATUS,
    source: BUSINESS_SOURCE_URL,
  });
}
