import { FadeIn } from "@/components/FadeIn";
import { FinalCall } from "@/components/FinalCall";
import { PageHeader } from "@/components/PageHeader";
import { hasFullReviews, reviews } from "@/content/reviews";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/reviews",
  "Client Reviews",
  "Clients of The Moran Insurance Agency on what they saved, how their claims were handled and why they have stayed with Rob for years.",
);

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        title="Lower rates, and help when it counts."
        lead={
          hasFullReviews
            ? "These are reviews from 12 of Rob’s clients, printed as they wrote them. Savings are individual results, and yours may differ."
            : "This is what 12 of Rob’s clients have told him. Savings are individual results, and yours may differ."
        }
      />
      <div className="section-y container-page">
        <ul className="border-b border-line">
          {reviews.map(({ name, heading, text, summary }) => (
            <li key={name} className="border-t border-line">
              <FadeIn className="grid gap-x-10 gap-y-4 py-10 lg:grid-cols-12">
                <h2 className="type-h3 text-green lg:col-span-5">{heading}</h2>
                <figure className="lg:col-span-6 lg:col-start-7">
                  {text ? (
                    <blockquote className="measure">“{text}”</blockquote>
                  ) : (
                    <p className="measure">{summary}</p>
                  )}
                  <figcaption className="mt-4 font-bold">{name}</figcaption>
                </figure>
              </FadeIn>
            </li>
          ))}
        </ul>
      </div>
      <FinalCall />
    </>
  );
}
