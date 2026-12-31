import imported from "./reviews.imported.json";

type Entry = {
  name: string;
  /** Our heading for the review. */
  heading: string;
  /** Our one-line version. Shown only while the full text is missing. */
  summary: string;
};

const entries: Entry[] = [
  {
    name: "Jerry and Dorann B.",
    heading: "Over $1,200 a year saved, and fast repairs after a crash",
    summary:
      "They cut the cost of auto, home and umbrella coverage. When their parked car was hit, one call got repairs started within days.",
  },
  {
    name: "Gregg P.",
    heading: "Over $900 a year saved on auto insurance",
    summary:
      "Rob compared several companies to find the savings, and responded right away whenever Gregg reported a claim.",
  },
  {
    name: "Tom S.",
    heading: "Three claims, all handled with care",
    summary:
      "After three accidents, Tom says he wouldn’t leave the agency or Travelers for a cheaper offer.",
  },
  {
    name: "Cindy D.",
    heading: "A client for more than 20 years",
    summary:
      "She describes Rob as thorough, and trusts him to help straight away with any car or home insurance issue.",
  },
  {
    name: "Donald M.",
    heading: "Over 20 years, with many friends referred",
    summary:
      "He relies on Rob for the right coverage for his family and for good advice.",
  },
  {
    name: "Rose G.",
    heading: "Good deals since she moved to Pennsylvania",
    summary:
      "Rob has insured the family for more than 17 years, and now covers their newest driver.",
  },
  {
    name: "G. Pucci",
    heading: "Coverage that changed as the family did",
    summary:
      "Over 13 or 14 years, Rob has reviewed the policies as the children started driving and bought homes of their own.",
  },
  {
    name: "Kelly and Peter T.",
    heading: "Treated like family for over six years",
    summary:
      "They found auto and home insurance that fits their budget, from people who took time to get to know them.",
  },
  {
    name: "Nora B.",
    heading: "Service she wouldn’t trade for a lower rate",
    summary: "She hasn’t found the same level of service from other brokers.",
  },
  {
    name: "Melissa F.",
    heading: "Honest and helpful for years",
    summary: "She recommends Rob for both his rates and the coverage he finds.",
  },
  {
    name: "Karl U.",
    heading: "High marks for service and price",
    summary: "He ranks Rob above every other insurance agent in Pennsylvania.",
  },
  {
    name: "Eric S.",
    heading: "Quick answers from the first year",
    summary:
      "A newer client who hasn’t needed to file a claim, and gets fast replies to his questions.",
  },
];

/**
 * `text` is the client's own wording, copied from the old site by
 * `npm run reviews:import`. Never type or edit it by hand.
 */
export const reviews = entries.map((entry) => ({
  ...entry,
  text:
    (imported as { name: string; text: string }[]).find(
      (review) => review.name === entry.name,
    )?.text ?? null,
}));

export const hasFullReviews = reviews.every((review) => review.text !== null);
