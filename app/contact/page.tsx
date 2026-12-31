import { Suspense } from "react";
import { PhoneLink } from "@/components/PhoneLink";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { QuoteForm, QuoteFormFromUrl } from "./QuoteForm";

export const metadata = pageMetadata(
  "/contact",
  "Get an Insurance Quote",
  "Tell Rob Moran what you need covered and he will compare rates from several insurance companies. Send the short form or call 215-234-1852.",
);

export default function ContactPage() {
  const { address } = site;
  return (
    <div className="container-page grid gap-x-10 gap-y-16 pt-16 pb-18 lg:grid-cols-12 lg:pb-28">
      <div className="lg:col-span-7">
        <h1 className="type-display">See what Rob can find for you.</h1>
        <p className="type-lead measure mt-6">
          Send this short form and Rob will compare several insurance companies
          for you. You can also call{" "}
          <PhoneLink className="text-link text-green" />.
        </p>
        <div className="mt-16">
          <Suspense fallback={<QuoteForm />}>
            <QuoteFormFromUrl />
          </Suspense>
        </div>
      </div>
      <aside className="flex flex-col gap-10 self-start lg:sticky lg:top-10 lg:col-span-4 lg:col-start-9">
        <div className="border-t border-line pt-6">
          <h2 className="type-h3">What clients have saved</h2>
          <p className="mt-4">
            Gregg P. saved over $900 a year on auto insurance. Jerry and Dorann
            B. saved over $1,200 on auto, home and umbrella.
          </p>
          <p className="type-small mt-4 text-ink-soft">
            Individual results. Yours may differ.
          </p>
        </div>
        <div className="border-t border-line pt-6">
          <h2 className="type-h3">What happens next</h2>
          <ol className="mt-4 list-decimal pl-6">
            <li>We ask about anything we need for the quote.</li>
            <li className="mt-2">Rob compares rates and coverage.</li>
            <li className="mt-2">
              He explains what is covered and what isn’t, and you decide.
            </li>
          </ol>
        </div>
        <div className="border-t border-line pt-6">
          <h2 className="type-h3">Contact details</h2>
          <address className="mt-2 not-italic">
            <ul>
              <li>
                <PhoneLink
                  prefix="Phone "
                  className="text-link inline-flex min-h-11 items-center text-green"
                />
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-link inline-flex min-h-11 items-center text-green"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex min-h-11 items-center">Fax {site.fax}</li>
              <li className="mt-2">
                PO Box {address.poBox}
                <br />
                {address.city}, {address.state} {address.zip}
              </li>
            </ul>
          </address>
        </div>
      </aside>
    </div>
  );
}
