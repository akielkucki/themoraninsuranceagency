import Link from "next/link";
import { Button } from "@/components/Button";
import { FadeIn } from "@/components/FadeIn";
import { FinalCall } from "@/components/FinalCall";
import { PageHeader } from "@/components/PageHeader";
import { coverageGroups } from "@/content/coverage";
import { quoteHref } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/coverage",
  "Insurance Coverage",
  "Auto, homeowners, umbrella, flood, boat, motorcycle, RV, life, disability, annuities and commercial insurance, compared across several companies.",
);

export default function CoveragePage() {
  return (
    <>
      <PageHeader
        title="One agent for all your insurance."
        lead="Rob compares several companies for each type of coverage, then explains what the policy covers and what it doesn’t."
      />
      <div className="section-y container-page grid gap-x-10 lg:grid-cols-12">
        <nav
          aria-label="Types of coverage"
          className="hidden self-start lg:sticky lg:top-10 lg:col-span-3 lg:block"
        >
          <ul>
            {coverageGroups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="quiet-link inline-flex min-h-11 items-center font-bold text-green"
                >
                  {group.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-18 lg:col-span-8 lg:col-start-5 lg:gap-28">
          {coverageGroups.map((group) => (
            <section key={group.id} id={group.id}>
              <FadeIn>
                <h2 className="type-h2">{group.name}</h2>
              </FadeIn>
              <div className="mt-10">
                {group.lines.map((line) => (
                  <FadeIn key={line.id}>
                    <article
                      id={line.id}
                      className="border-t border-line py-10"
                    >
                      <h3 className="type-h3">{line.name}</h3>
                      <p className="measure mt-4">{line.description}</p>
                      <Link
                        href={quoteHref(line.id)}
                        className="text-link mt-4 inline-flex min-h-11 items-center font-bold text-green"
                      >
                        Get a quote
                        <span className="sr-only"> for {line.name}</span>
                      </Link>
                    </article>
                  </FadeIn>
                ))}
              </div>
            </section>
          ))}
          <div className="border-t border-line pt-10">
            <p className="type-lead measure">
              Not sure what you need? Tell us what you own and who depends on
              you, and Rob will take it from there.
            </p>
            <Button href={quoteHref()} className="mt-6">
              Get a quote
            </Button>
          </div>
        </div>
      </div>
      <FinalCall />
    </>
  );
}
