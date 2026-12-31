import type { Metadata } from "next";
import Link from "next/link";
import { QuoteActions } from "@/components/QuoteActions";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="container-page pt-16 pb-28">
      <h1 className="type-display">We can’t find that page.</h1>
      <p className="type-lead measure mt-6">
        It may have moved when we updated the site. Go to the{" "}
        <Link href="/" className="text-link text-green">
          home page
        </Link>
        , or{" "}
        <Link href="/clients" className="text-link text-green">
          pay a bill or file a claim
        </Link>
        .
      </p>
      <div className="mt-10">
        <QuoteActions />
      </div>
    </div>
  );
}
