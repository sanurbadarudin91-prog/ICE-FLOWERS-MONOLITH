import { http, HttpResponse } from "msw";

// Block both the direct PostHog ingestion endpoint and the ICE-FLOWERS reverse
// proxy (z.ice-flowers.dev) used by the library telemetry service so mock-mode
// builds never send analytics events to PostHog.
export const ANALYTICS_HANDLERS = [
  http.post("https://us.i.posthog.com/e", async () =>
    HttpResponse.json(null, { status: 200 }),
  ),
  http.post("https://z.ice-flowers.dev/*", async () =>
    HttpResponse.json(null, { status: 200 }),
  ),
];
