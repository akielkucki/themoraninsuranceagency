"use server";

import { headers } from "next/headers";
import { parseQuote, quoteErrors, type QuoteState } from "@/lib/quote";
import { isRateLimited } from "@/lib/rate-limit";
import { sendQuote } from "@/lib/send-quote";

export async function requestQuote(
  _previous: QuoteState,
  data: FormData,
): Promise<QuoteState> {
  // People never see this field, so only a bot fills it in. It gets the usual
  // answer and nothing is sent.
  if (data.get("website")) return { status: "sent" };

  const parsed = parseQuote(data);
  if (!parsed.success) {
    return { status: "invalid", errors: quoteErrors(parsed.error) };
  }

  const forwarded = (await headers()).get("x-forwarded-for");
  if (isRateLimited(forwarded?.split(",")[0].trim() || "unknown")) {
    return { status: "failed", reason: "limit" };
  }

  try {
    await sendQuote(parsed.data);
    return { status: "sent" };
  } catch (error) {
    console.error("Quote request was not sent.", error);
    return { status: "failed", reason: "send" };
  }
}
