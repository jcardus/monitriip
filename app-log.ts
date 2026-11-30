import { clientHeaders } from "./client-headers";

const APP_LOG_URL =
  process.env.EXPO_PUBLIC_APP_LOG_URL ??
  "https://api.pinme.io/pinmeapi/integration/moniitrip/appLog";

// Diagnostic log for the trip-start position flow (ticket #370). Writes to the
// device console and fire-and-forgets a POST to pinme-api, whose request
// middleware logs every request body to CloudWatch before routing, so the
// entry is visible in /aws/lambda/pinme-backend-pinme-api even if the route
// itself returns 404. Never throws and never blocks the caller.
export function appLog(event: string, details: Record<string, unknown> = {}) {
  const entry = { event, at: new Date().toISOString(), ...details };
  console.log("[monitriip]", JSON.stringify(entry));
  try {
    fetch(APP_LOG_URL, {
      method: "POST",
      headers: { ...clientHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify(entry)
    }).catch(() => undefined);
  } catch {
    // ignore
  }
}
