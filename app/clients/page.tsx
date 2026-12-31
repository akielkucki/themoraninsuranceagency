import { CarrierList } from "@/components/CarrierList";
import { FadeIn } from "@/components/FadeIn";
import { PageHeader } from "@/components/PageHeader";
import { PhoneLink } from "@/components/PhoneLink";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/clients",
  "Pay a Bill or File a Claim",
  "Clients of The Moran Insurance Agency can pay a bill or file a claim with their insurance company here, or call Rob at 215-234-1852.",
);

export default function ClientsPage() {
  return (
    <>
      <PageHeader
        title="Pay a bill or file a claim."
        lead="Choose your insurance company below. If you’ve had an accident or aren’t sure what to do, call Rob first."
      >
        <PhoneLink
          prefix="Call "
          className="text-link type-h3 inline-flex min-h-11 items-center"
        />
      </PageHeader>
      <div className="section-y container-page grid gap-x-10 gap-y-16 lg:grid-cols-12">
        <FadeIn className="lg:col-span-7">
          <CarrierList headingLevel="h2" />
        </FadeIn>
        <FadeIn className="lg:col-span-4 lg:col-start-9">
          <h2 className="type-h3">Don’t see your company?</h2>
          <p className="measure mt-4">
            Some have changed names. If your policy says MetLife, Farmers or
            Encompass, or you can’t find your paperwork, we’ll look it up and
            tell you where to go.
          </p>
          <p className="measure mt-4">
            Call <PhoneLink className="text-link text-green" /> or email{" "}
            <a href={`mailto:${site.email}`} className="text-link text-green">
              {site.email}
            </a>
            .
          </p>
        </FadeIn>
      </div>
    </>
  );
}
