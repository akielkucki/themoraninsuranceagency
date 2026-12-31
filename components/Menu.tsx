"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { navLinks, quoteHref, site } from "@/content/site";
import { Button } from "./Button";
import { CloseIcon } from "./icons";
import { PhoneLink } from "./PhoneLink";

const links = [
  { label: "Home", href: "/" },
  ...navLinks,
  { label: "Contact", href: "/contact" },
];

type Props = {
  open: boolean;
  /** Focus goes back to the menu button unless the visitor picked a link. */
  onClose: (options: { returnFocus: boolean }) => void;
};

/** The site menu. It fills the screen at every size. */
export function Menu({ open, onClose }: Props) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // The page behind the menu doesn't scroll. The padding stands in for the
  // scrollbar, so nothing shifts sideways when it disappears.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus();
    return () => {
      root.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [open]);

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      onClose({ returnFocus: true });
      return;
    }
    if (event.key !== "Tab") return;
    // Focus goes round inside the menu and never reaches the page behind it.
    const stops = panelRef.current?.querySelectorAll<HTMLElement>("a, button");
    if (!stops?.length) return;
    const first = stops[0];
    const last = stops[stops.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const followLink = () => onClose({ returnFocus: false });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          onKeyDown={handleKeyDown}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.2 } }}
          exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
          className="fixed inset-0 z-30 flex flex-col overflow-y-auto overscroll-contain bg-green text-white"
        >
          <div className="container-page flex h-20 shrink-0 items-center justify-between gap-6 lg:h-24">
            <Link href="/" onClick={followLink} className="shrink-0">
              <Image
                src="/logo-white.svg"
                alt={`${site.name}, home`}
                width={890}
                height={260}
                className="h-auto w-42 lg:w-50"
              />
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={() => onClose({ returnFocus: true })}
              className="-mr-2 flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 px-2 font-bold"
            >
              <span className="max-md:sr-only">Close</span>
              <span className="sr-only"> menu</span>
              <CloseIcon />
            </button>
          </div>

          <div className="container-page grid grow content-between gap-x-10 gap-y-10 pt-6 pb-10 lg:grid-cols-12 lg:content-center lg:items-end lg:pb-16">
            <nav aria-label="Main" className="lg:col-span-7">
              {/* Two columns on a phone held sideways, so every link fits. */}
              <ul className="[@media(max-height:31rem)]:grid [@media(max-height:31rem)]:grid-cols-2">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={followLink}
                      aria-current={pathname === href ? "page" : undefined}
                      className="type-display quiet-link inline-block py-1 aria-[current]:text-sage aria-[current]:decoration-current lg:py-2"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-line pt-6 lg:col-span-4 lg:col-start-9">
              <Button href={quoteHref()} tone="on-green" onClick={followLink}>
                Get a quote
              </Button>
              <ul className="mt-4">
                <li>
                  <PhoneLink
                    prefix="Call "
                    className="text-link inline-flex min-h-11 items-center font-bold"
                  />
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-link inline-flex min-h-11 items-center"
                  >
                    {site.email}
                  </a>
                </li>
                <li>
                  <Link
                    href="/clients"
                    onClick={followLink}
                    className="text-link inline-flex min-h-11 items-center"
                  >
                    Pay a bill or file a claim
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
