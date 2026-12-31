import { quoteHref } from "@/content/site";
import { Button } from "./Button";
import { PhoneLink } from "./PhoneLink";

/** The two ways to start: the form, or a phone call. */
export function QuoteActions({ onGreen = false }: { onGreen?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
      <Button href={quoteHref()} tone={onGreen ? "on-green" : "primary"}>
        Get a quote
      </Button>
      <PhoneLink
        prefix="Call "
        className={`text-link inline-flex min-h-11 items-center font-bold ${onGreen ? "" : "text-green"}`}
      />
    </div>
  );
}
