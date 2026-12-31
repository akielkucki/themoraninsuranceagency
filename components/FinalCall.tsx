import { FadeIn } from "./FadeIn";
import { QuoteActions } from "./QuoteActions";

export function FinalCall() {
  return (
    <section className="bg-green text-white">
      <FadeIn className="section-y container-page">
        <h2 className="type-h2 max-w-140">
          Find out what you’d pay with another company.
        </h2>
        <div className="mt-10">
          <QuoteActions onGreen />
        </div>
      </FadeIn>
    </section>
  );
}
