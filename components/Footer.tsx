import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/content/site";
import { PhoneLink } from "./PhoneLink";

const row = "quiet-link inline-flex min-h-11 items-center";

export function Footer() {
  const { address } = site;
  return (
    <footer className="bg-green-deep text-white">
      <div className="container-page grid gap-10 pt-18 pb-10 md:grid-cols-12 lg:pt-28">
        <div className="md:col-span-12 lg:col-span-5">
          <Image
            src="/logo-white.svg"
            alt={site.name}
            width={890}
            height={260}
            className="h-auto w-50"
          />
        </div>
        <address className="not-italic md:col-span-7 lg:col-span-4">
          <ul>
            <li>
              <PhoneLink prefix="Phone " className={row} />
            </li>
            <li className="flex min-h-11 items-center">Fax {site.fax}</li>
            <li>
              <a href={`mailto:${site.email}`} className={row}>
                {site.email}
              </a>
            </li>
            <li className="flex min-h-11 items-center">
              PO Box {address.poBox}, {address.city}, {address.state}{" "}
              {address.zip}
            </li>
          </ul>
        </address>
        <nav aria-label="Footer" className="md:col-span-5 lg:col-span-3">
          <ul className="grid grid-cols-2 gap-x-6">
            {[
              ...navLinks,
              { label: "Contact", href: "/contact" },
              { label: "Privacy", href: "/privacy" },
            ].map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className={row}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.facebook} className={row}>
                Facebook
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container-page pb-28 lg:pb-10">
        <div className="type-small border-t border-line pt-6">
          <p className="max-w-160">{site.legal}</p>
        </div>
      </div>
    </footer>
  );
}
