import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { FinalCall } from "@/components/FinalCall";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/Photo";
import robAndTrish from "@/content/photos/rob-and-trish.jpg";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/about",
  "About Rob and Trish Moran",
  "Rob Moran founded The Moran Insurance Agency in 1997 and has worked in insurance for more than 25 years. Meet Rob and Trish.",
);

const towns = new Intl.ListFormat("en-US").format(site.towns);

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Some of Rob’s clients have stayed for 20 years."
        lead="He finds them good rates, explains every policy in detail and is there to help when they have a claim."
      />
      <section className="section-y container-page grid items-start gap-x-10 gap-y-10 lg:grid-cols-12">
        <Photo
          src={robAndTrish}
          alt="Rob and Trish Moran, smiling, on a porch with trees behind them"
          preload
          sizes="(min-width: 80rem) 580px, (min-width: 64rem) 50vw, calc(100vw - 3rem)"
          className="aspect-7/5 rounded-photo lg:col-span-6"
        />
        <FadeIn className="lg:col-span-5 lg:col-start-8">
          <h2 className="type-h2">Rob Moran</h2>
          <p className="mt-2 text-ink-soft">President and founder</p>
          <p className="measure mt-6">
            Rob has worked in insurance for more than 25 years and founded the
            agency in {site.founded}. He deals with each client one on one, and
            he wants every one of them taken care of.
          </p>
          <h2 className="type-h2 mt-16">Trish Moran</h2>
          <p className="mt-2 text-ink-soft">
            New client quotes, marketing and administration
          </p>
          <p className="measure mt-6">
            Trish is Rob’s wife. She joined in 2014 with years of administrative
            and marketing experience. If you’re new here, she’s the one who
            prepares your quote.
          </p>
        </FadeIn>
      </section>
      <section className="bg-sage-light">
        <FadeIn className="section-y container-page grid gap-x-10 gap-y-6 lg:grid-cols-12">
          <h2 className="type-h2 lg:col-span-5">
            Why an independent agent can find you a better rate
          </h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="measure">
              Some agents work for one insurance company and can only sell its
              policies. Rob is independent, so he can compare rates and coverage
              from several companies for each client.
            </p>
            <p className="measure mt-4">
              If your needs or your rate change later, he can compare again. You
              keep the same agent even if you switch companies.
            </p>
            <Link
              href="/reviews"
              className="text-link mt-6 inline-flex min-h-11 items-center font-bold text-green"
            >
              See what clients have saved
            </Link>
          </div>
        </FadeIn>
      </section>
      <section className="section-y container-page">
        <FadeIn>
          <h2 className="type-h2">Where we work</h2>
          <p className="type-lead measure mt-6">
            The agency is based in Salford and serves {site.serviceArea},
            including {towns}.
          </p>
        </FadeIn>
      </section>
      <FinalCall />
    </>
  );
}
