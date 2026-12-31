export type CoverageLine = { id: string; name: string; description: string };
export type CoverageGroup = { id: string; name: string; lines: CoverageLine[] };

// The 12 lines on the old site's services page. Descriptions are general and
// make no promise about price or approval.
export const coverageGroups: CoverageGroup[] = [
  {
    id: "personal",
    name: "Personal",
    lines: [
      {
        id: "auto",
        name: "Auto",
        description:
          "Pays for injuries and damage you cause to others in an accident, and can cover your own car after a crash, theft or storm. Rob goes through the limits and deductibles with you, so you know what you’re paying for.",
      },
      {
        id: "homeowners",
        name: "Homeowners",
        description:
          "Covers your house and belongings against losses such as fire, wind and theft. It also includes liability coverage if someone is hurt on your property.",
      },
      {
        id: "umbrella",
        name: "Umbrella liability",
        description:
          "Adds liability coverage on top of your auto and home policies. It applies when a serious claim costs more than those policies pay.",
      },
      {
        id: "flood",
        name: "Flood",
        description:
          "Most homeowners policies leave out flood damage. A separate flood policy covers your building, your belongings or both.",
      },
      {
        id: "identity-theft",
        name: "Identity theft protection",
        description:
          "Helps with the cost and work of restoring your identity after someone uses your information. What it includes depends on the insurance company.",
      },
    ],
  },
  {
    id: "recreation",
    name: "Recreation",
    lines: [
      {
        id: "boat",
        name: "Boat",
        description:
          "Covers your boat, motor and trailer, along with injuries or damage you cause on the water. Homeowners policies usually cover boats only in a limited way.",
      },
      {
        id: "motorcycle",
        name: "Motorcycle",
        description:
          "Covers liability when you ride, and can cover the bike itself against a crash or theft. Ask about custom parts and gear if you’ve added them.",
      },
      {
        id: "rv",
        name: "Recreational vehicle",
        description:
          "For motor homes and travel trailers. It can cover the vehicle, what you keep in it and your liability while you’re parked and living in it.",
      },
    ],
  },
  {
    id: "life-and-income",
    name: "Life and income",
    lines: [
      {
        id: "life",
        name: "Life",
        description:
          "Pays the people you choose when you die. Families often use it to replace income, pay off a mortgage or cover final expenses.",
      },
      {
        id: "disability",
        name: "Disability",
        description:
          "Replaces part of your income if an illness or injury keeps you from working. How soon it starts and how long it lasts depend on the policy.",
      },
      {
        id: "annuities",
        name: "Annuities",
        description:
          "A contract with an insurance company that can turn savings into regular payments, often in retirement. Types vary a lot, so go through the terms and fees with Rob first.",
      },
    ],
  },
  {
    id: "business",
    name: "Business",
    lines: [
      {
        id: "commercial",
        name: "Commercial",
        description:
          "Coverage for businesses, such as property, liability and vehicles. What you need depends on the work you do, so start with a conversation about how your business runs.",
      },
    ],
  },
];

export const coverageLines = coverageGroups.flatMap((group) => group.lines);
