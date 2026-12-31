export type Carrier = {
  name: string;
  /** Only confirmed carriers appear on the site. */
  confirmed: boolean;
  payUrl?: string;
  claimUrl?: string;
  note?: string;
};

// The five confirmed names come from the list of companies on the agency's old
// site, updated for the Safeco name change.
export const carriers: Carrier[] = [
  {
    name: "Travelers",
    confirmed: true,
    payUrl: "https://www.travelers.com/payment",
    claimUrl: "https://www.travelers.com/claims/file-claim",
  },
  {
    name: "Progressive",
    confirmed: true,
    payUrl: "https://www.progressive.com/manage-policy/?version=pay",
    claimUrl: "https://www.progressive.com/claims/",
  },
  {
    name: "The Hartford",
    confirmed: true,
    payUrl: "https://www.thehartford.com/account",
    claimUrl: "https://www.thehartford.com/claims",
  },
  {
    name: "Foremost",
    confirmed: true,
    payUrl: "https://www.foremost.com/payonline",
    claimUrl: "https://www.foremost.com/claims",
  },
  {
    name: "Liberty Mutual",
    confirmed: true,
    payUrl:
      "https://www.libertymutual.com/customer-service/billing-and-payment-options",
    claimUrl: "https://www.libertymutual.com/claims-center",
    note: "Includes Safeco policies. The Safeco name was retired in 2026.",
  },
  // MetLife's auto and home business went to Farmers in 2021. Being appointed
  // with one does not mean being appointed with the other.
  { name: "Farmers", confirmed: false },
  { name: "Encompass", confirmed: false },
];

export const confirmedCarriers = carriers.filter((c) => c.confirmed);
