export const site = {
  name: "The Moran Insurance Agency",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://moran-insurance.com",
  founded: 1997,
  phone: { label: "215-234-1852", href: "tel:+12152341852" },
  fax: "215-234-1853",
  email: "rob@moran-insurance.com",
  address: { poBox: "80", city: "Salford", state: "PA", zip: "18957" },
  facebook: "https://www.facebook.com/RobMoranInsurance",
  serviceArea: "Greater Philadelphia and the Delaware Valley",
  towns: [
    "Salford", "Harleysville", "Telford", "Souderton", "Franconia", "Lansdale",
    "Hatfield", "North Wales", "Quakertown", "Woxall", "Tylersport",
    "Earlington", "Elroy",
  ],
  /** Add Rob's license number and any wording Pennsylvania requires here. */
  legal:
    "© The Moran Insurance Agency. Descriptions of coverage on this site are general. The terms of your own policy decide what is covered.",
} as const;

export const navLinks = [
  { label: "Coverage", href: "/coverage" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Clients", href: "/clients" },
] as const;

/** Opens the quote form, with one type of coverage already ticked if given. */
export const quoteHref = (coverageId?: string) =>
  coverageId ? `/contact?for=${coverageId}` : "/contact";
