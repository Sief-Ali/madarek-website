"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";

function sanitizeAnalyticsEvent(event: BeforeSendEvent): BeforeSendEvent {
  // Remove query-string values before page-view data is sent to Vercel.
  return {
    ...event,
    url: event.url.split("?")[0],
  };
}

export function SiteAnalytics() {
  return <Analytics beforeSend={sanitizeAnalyticsEvent} />;
}
