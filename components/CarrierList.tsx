import { confirmedCarriers } from "@/content/carriers";

export function CarrierList({ headingLevel }: { headingLevel: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="border-b border-line">
      {confirmedCarriers.map(({ name, payUrl, claimUrl, note }) => (
        <li
          key={name}
          className="border-t border-line py-4 md:flex md:items-center md:justify-between md:gap-x-10"
        >
          <div>
            <Heading className="type-h3">{name}</Heading>
            {note && <p className="type-small text-ink-soft">{note}</p>}
          </div>
          <div className="flex shrink-0 gap-6">
            {payUrl && <CarrierLink href={payUrl} label="Pay a bill" name={name} />}
            {claimUrl && (
              <CarrierLink href={claimUrl} label="File a claim" name={name} />
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function CarrierLink({
  href,
  label,
  name,
}: {
  href: string;
  label: string;
  name: string;
}) {
  return (
    <a
      href={href}
      className="text-link inline-flex min-h-11 items-center font-bold text-green"
    >
      {label}
      <span className="sr-only"> with {name}</span>
    </a>
  );
}
