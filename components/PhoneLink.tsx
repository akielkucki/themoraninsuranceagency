import { site } from "@/content/site";

/** The office number, always tap-to-call. */
export function PhoneLink({
  prefix = "",
  className = "text-link",
}: {
  prefix?: string;
  className?: string;
}) {
  return (
    <a href={site.phone.href} className={`whitespace-nowrap ${className}`}>
      {prefix}
      {site.phone.label}
    </a>
  );
}
