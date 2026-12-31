import { z } from "zod";
import { coverageLines } from "@/content/coverage";

const coverageIds = coverageLines.map((line) => line.id);

const optional = (max: number) => z.string().trim().max(max, "This is too long.");

export const quoteSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Enter your name.")
      .max(100, "This is too long."),
    phone: optional(30).refine(
      (value) => !value || value.replace(/\D/g, "").length >= 10,
      "Enter a phone number with its area code.",
    ),
    email: optional(200).refine(
      (value) => !value || z.email().safeParse(value).success,
      "Enter a full email address, such as name@example.com.",
    ),
    zip: optional(10).refine(
      (value) => !value || /^\d{5}(-\d{4})?$/.test(value),
      "Enter a five-digit ZIP code.",
    ),
    coverage: z
      .array(z.enum(coverageIds))
      .min(1, "Choose at least one type of coverage."),
    contactBy: z.enum(["phone", "email", "either"]),
    message: optional(2000),
  })
  .superRefine((quote, ctx) => {
    const issue = (path: string, message: string) =>
      ctx.addIssue({ code: "custom", path: [path], message });
    if (!quote.phone && !quote.email) {
      issue("phone", "Enter a phone number or an email address.");
    } else if (quote.contactBy === "phone" && !quote.phone) {
      issue("phone", "Enter a phone number so we can call you.");
    } else if (quote.contactBy === "email" && !quote.email) {
      issue("email", "Enter an email address so we can write to you.");
    }
  });

export type Quote = z.infer<typeof quoteSchema>;
export type QuoteField = keyof Quote;
export type QuoteErrors = Partial<Record<QuoteField, string>>;

export type QuoteState =
  | { status: "idle" }
  | { status: "sent" }
  | { status: "invalid"; errors: QuoteErrors }
  | { status: "failed"; reason: "send" | "limit" };

export function parseQuote(data: FormData) {
  const text = (key: string) => String(data.get(key) ?? "");
  return quoteSchema.safeParse({
    name: text("name"),
    phone: text("phone"),
    email: text("email"),
    zip: text("zip"),
    coverage: data.getAll("coverage").map(String),
    contactBy: text("contactBy") || "either",
    message: text("message"),
  });
}

/** The first message for each field. */
export function quoteErrors(error: z.ZodError): QuoteErrors {
  const errors: QuoteErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as QuoteField;
    errors[field] ??= issue.message;
  }
  return errors;
}
