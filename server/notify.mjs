// Lead notifications. Both channels are optional and configured by env; if
// neither is set, submissions are still stored and nothing is sent.
//
//   LEAD_WEBHOOK_URL  POST the lead as JSON (Slack, Zapier, Make, n8n, ...)
//   SMTP_URL          smtp://user:pass@host:port  (+ LEAD_NOTIFY_TO / _FROM)
//
// Notification failures never fail the request — the lead is already saved.

import { config } from "./config.mjs";

const LABELS = {
  contact: "New contact enquiry",
  audit: "New marketing audit request",
  booking: "New strategy call booking",
};

function asLines(record) {
  return Object.entries(record.payload)
    .filter(([, v]) => v !== "" && v !== null && v !== undefined)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
}

async function sendWebhook(record) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(config.notify.webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        text: `${LABELS[record.type] ?? "New submission"} from ${record.name || record.email}`,
        submission: record,
      }),
    });
    if (!response.ok) {
      console.error(`[notify] webhook responded ${response.status}`);
    }
  } finally {
    clearTimeout(timeout);
  }
}

let transportPromise = null;

async function getTransport() {
  if (!transportPromise) {
    transportPromise = import("nodemailer")
      .then(({ default: nodemailer }) => nodemailer.createTransport(config.notify.smtpUrl))
      .catch((err) => {
        console.error("[notify] nodemailer unavailable:", err.message);
        return null;
      });
  }
  return transportPromise;
}

async function sendEmail(record) {
  const transport = await getTransport();
  if (!transport) return;

  await transport.sendMail({
    from: config.notify.from || config.notify.to,
    to: config.notify.to,
    replyTo: record.email || undefined,
    subject: `${LABELS[record.type] ?? "New submission"} — ${record.name || record.email}`,
    text: `${LABELS[record.type] ?? "New submission"}\n\n${asLines(record)}\n\nReceived: ${record.createdAt}`,
  });
}

/** Fire-and-forget: callers should not await this on the request path. */
export function notifyNewLead(record) {
  const jobs = [];
  if (config.notify.webhookUrl) jobs.push(sendWebhook(record));
  if (config.notify.smtpUrl && config.notify.to) jobs.push(sendEmail(record));
  if (!jobs.length) return;

  Promise.allSettled(jobs).then((results) => {
    for (const result of results) {
      if (result.status === "rejected") {
        console.error("[notify] delivery failed:", result.reason?.message ?? result.reason);
      }
    }
  });
}
