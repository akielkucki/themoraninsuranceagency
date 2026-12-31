import "server-only";
import { coverageLines } from "@/content/coverage";
import { site } from "@/content/site";
import type { Quote } from "./quote";

const contactLabels = { phone: "Phone", email: "Email", either: "Either" };

function toText(quote: Quote) {
  const coverage = coverageLines
    .filter((line) => quote.coverage.includes(line.id))
    .map((line) => line.name)
    .join(", ");
  return [
    `Name: ${quote.name}`,
    `Phone: ${quote.phone || "Not given"}`,
    `Email: ${quote.email || "Not given"}`,
    `ZIP code: ${quote.zip || "Not given"}`,
    `Coverage: ${coverage}`,
    `Contact by: ${contactLabels[quote.contactBy]}`,
    "",
    quote.message || "No message.",
  ].join("\n");
}

/** Emails the request to the agency through Resend. Throws if it can't. */
export async function sendQuote(quote: Quote) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  const to = process.env.QUOTE_TO_EMAIL ?? site.email;

  if (!key || !from) {
    if (process.env.NODE_ENV === "development") {
      console.log(`Quote request, not emailed in development:\n${toText(quote)}`);
      return;
    }
    throw new Error("RESEND_API_KEY and QUOTE_FROM_EMAIL must be set.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      reply_to: quote.email || undefined,
      subject: `Quote request from ${quote.name.replace(/\s+/g, " ")}`,
      text: toText(quote),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Resend answered ${response.status}.`);
}
