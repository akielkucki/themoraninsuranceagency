import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { CarrierList } from "@/components/CarrierList";
import { FadeIn } from "@/components/FadeIn";
import { FinalCall } from "@/components/FinalCall";
import { PhoneLink } from "@/components/PhoneLink";
import { Photo } from "@/components/Photo";
import { QuoteActions } from "@/components/QuoteActions";
import { Stagger, StaggerItem } from "@/components/Stagger";
import { confirmedCarriers } from "@/content/carriers";
import { coverageGroups, type CoverageGroup } from "@/content/coverage";
import robAndTrish from "@/content/photos/rob-and-trish.jpg";
import { results } from "@/content/results";
import { quoteHref, site } from "@/content/site";

const title =
  "The Moran Insurance Agency | Auto, Home and Business Insurance in Salford, PA";
const description =
  "Rob Moran compares rates from several insurance companies and helps when you have a claim. Clients report saving over $900 a year. Call 215-234-1852.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "InsuranceAgency",
  name: site.name,
  url: site.url,
  telephone: "+1-215-234-1852",
  faxNumber: "+1-215-234-1853",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    postOfficeBoxNumber: site.address.poBox,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.zip,
    addressCountry: "US",
  },
  areaServed: site.serviceArea,
  sameAs: [site.facebook],
};

const carrierNames = new Intl.ListFormat("en-US").format(
  confirmedCarriers.map((carrier) => carrier.name),
);

const steps = [
  {
    title: "Tell us what you need covered.",
    text: "Call or send the short form. Have your current policy handy if you have one.",
  },
  {
    title: "We compare companies.",
    text: `Rob checks rates and coverage with the insurers he represents, including ${carrierNames}.`,
  },
  {
    title: "You choose, with the details explained.",
    text: "We go through what is covered and what isn’t before you decide.",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Results />
      <HowItWorks />
      <Service />
      <StartAQuote />
      <ExistingClients />
      <FinalCall />
    </>
  );
}

function Hero() {
  return (
    <section className="bg-green text-white">
      <div className="container-page grid gap-x-10 gap-y-16 pt-16 lg:grid-cols-12">
        {/* Not animated: fading this in would delay the largest paint. */}
        <div className="lg:col-span-7 lg:self-center lg:pb-16">
          <h1 className="type-display">
            Rob saved one client over $900 a year on auto insurance.
          </h1>
          <p className="type-lead measure mt-6">
            Another saved over $1,200 on auto, home and umbrella. Rob Moran
            compares several insurance companies to find your rate, and he’s the
            one you call when you have a claim.
          </p>
          <div className="mt-10">
            <QuoteActions onGreen />
          </div>
          <p className="type-small measure mt-6">
            Savings reported by individual clients. Yours will depend on you and
            your coverage.
          </p>
        </div>
        <Photo
          src={robAndTrish}
          alt="Rob and Trish Moran, smiling, on a porch with trees behind them"
          position="62% 50%"
          preload
          sizes="(min-width: 80rem) 477px, (min-width: 64rem) 38vw, calc(100vw - 3rem)"
          className="aspect-5/4 rounded-t-photo lg:col-span-5 lg:aspect-auto lg:h-150"
        />
      </div>
    </section>
  );
}

function Results() {
  return (
    <section className="section-y container-page">
      <FadeIn>
        <h2 className="type-h2">What Rob has done for his clients</h2>
      </FadeIn>
      <Stagger as="ul" className="mt-10 border-b border-line lg:mt-16">
        {results.map(({ result, story }) => (
          <StaggerItem
            as="li"
            key={result}
            className="grid gap-x-10 gap-y-4 border-t border-line py-6 lg:grid-cols-12 lg:py-10"
          >
            <h3 className="type-h2 text-green lg:col-span-6">{result}</h3>
            <p className="measure lg:col-span-5 lg:col-start-8">{story}</p>
          </StaggerItem>
        ))}
      </Stagger>
      <FadeIn className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4">
        <Button href={quoteHref()}>Get a quote</Button>
        <Link
          href="/reviews"
          className="text-link inline-flex min-h-11 items-center font-bold text-green"
        >
          Read all 12 client reviews
        </Link>
      </FadeIn>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="bg-sage-light">
      <div className="section-y container-page">
        <FadeIn>
          <h2 className="type-h2">How Rob finds your rate</h2>
        </FadeIn>
        <Stagger
          as="ol"
          className="mt-10 grid gap-x-10 gap-y-10 lg:mt-16 lg:grid-cols-3"
        >
          {steps.map((step, i) => (
            <StaggerItem
              as="li"
              key={step.title}
              className="border-t border-line pt-6"
            >
              <span aria-hidden="true" className="type-h2 text-green">
                {i + 1}
              </span>
              <h3 className="type-h3 mt-4">{step.title}</h3>
              <p className="measure mt-2">{step.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <FadeIn className="mt-10 lg:mt-16">
          <QuoteActions />
        </FadeIn>
      </div>
    </section>
  );
}

function Service() {
  return (
    <section className="bg-sage">
      <FadeIn className="section-y container-page grid gap-x-10 gap-y-16 lg:grid-cols-12">
        <figure className="lg:col-span-6">
          <blockquote className="type-h2">
            “Great organization with superior service!”
          </blockquote>
          <figcaption className="mt-6">
            <strong className="font-bold">Cindy D.</strong>, a client for more
            than 20 years
          </figcaption>
        </figure>
        <div className="lg:col-span-5 lg:col-start-8">
          <h2 className="type-h3">You deal with Rob and Trish, one on one.</h2>
          <p className="measure mt-4">
            Rob has worked in insurance for more than 25 years and founded the
            agency in {site.founded}. When something goes wrong, you call him
            directly.
          </p>
          <p className="measure mt-4">
            His wife, Trish, joined in 2014. She handles quotes for new clients,
            so she may be the first person you talk to.
          </p>
          <Link
            href="/about"
            className="text-link mt-6 inline-flex min-h-11 items-center font-bold text-green-deep"
          >
            More about Rob and Trish
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}

function StartAQuote() {
  const [personal, recreation, life, business] = coverageGroups;
  // Six lines in each column.
  const columns = [
    [personal, business],
    [recreation, life],
  ];
  return (
    <section className="section-y container-page">
      <FadeIn>
        <h2 className="type-h2">What do you need covered?</h2>
        <p className="type-lead measure mt-4">
          Pick one to start your quote. You can add more on the form.
        </p>
        <div className="mt-10 grid gap-x-10 lg:mt-16 lg:grid-cols-2">
          {columns.map((groups, i) => (
            <div key={i} className="border-line last:border-b lg:border-b">
              {groups.map((group) => (
                <CoverageGroupList key={group.id} group={group} />
              ))}
            </div>
          ))}
        </div>
        <Link
          href="/coverage"
          className="text-link mt-10 inline-flex min-h-11 items-center font-bold text-green"
        >
          See what each type of coverage does
        </Link>
      </FadeIn>
    </section>
  );
}

function CoverageGroupList({ group }: { group: CoverageGroup }) {
  return (
    <div className="border-t border-line py-6 md:grid md:grid-cols-[10rem_1fr] md:gap-x-6">
      <h3 className="type-body flex min-h-11 items-center self-start text-ink-soft">
        {group.name}
      </h3>
      <ul>
        {group.lines.map((line) => (
          <li key={line.id}>
            <Link
              href={quoteHref(line.id)}
              className="type-h3 quiet-link inline-flex min-h-11 items-center text-green"
            >
              {line.name}
              <span className="sr-only"> quote</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExistingClients() {
  return (
    <section className="bg-sage-light">
      <FadeIn className="section-y container-page grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="type-h2">Already a client?</h2>
          <p className="measure mt-6">
            Choose your insurance company to pay a bill or file a claim. Not sure
            which one you have? Call{" "}
            <PhoneLink className="text-link text-green" /> and we’ll look it up.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <CarrierList headingLevel="h3" />
        </div>
      </FadeIn>
    </section>
  );
}
