"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { navLinks, quoteHref, site } from "@/content/site";
import { Button } from "./Button";
import { PhoneLink } from "./PhoneLink";

const icon = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // While the menu is open the page behind it does not scroll, and widening
  // the window past the breakpoint closes it.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", close);
    document.documentElement.style.overflow = "hidden";
    return () => {
      desktop.removeEventListener("change", close);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  function handleKeyDown(event: KeyboardEvent) {
    if (!open) return;
    if (event.key === "Escape") {
      setOpen(false);
      toggleRef.current?.focus();
      return;
    }
    if (event.key !== "Tab") return;
    // Focus cycles through the toggle and the panel, and nothing else.
    const links = panelRef.current?.querySelectorAll<HTMLElement>("a") ?? [];
    const stops = [toggleRef.current, ...links].filter((el) => el !== null);
    const index = stops.indexOf(document.activeElement as HTMLElement);
    const next = event.shiftKey ? index - 1 : index + 1;
    event.preventDefault();
    stops[(next + stops.length) % stops.length]?.focus();
  }

  const close = () => setOpen(false);

  return (
    <header className="relative z-10 bg-white" onKeyDown={handleKeyDown}>
      <div className="container-page flex h-20 items-center justify-between gap-6 lg:h-24">
        <Link href="/" onClick={close} className="shrink-0">
          <Image
            src="/logo.svg"
            alt={`${site.name}, home`}
            width={890}
            height={260}
            preload
            className="h-auto w-42 lg:w-50"
          />
        </Link>

        <div className="hidden items-center gap-10 lg:flex">
          <nav aria-label="Main">
            <ul className="flex gap-6">
              {navLinks.map(({ label, href }) => {
                const active = pathname === href;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className="relative flex h-11 items-center px-2 font-medium"
                    >
                      <span className={active ? "" : "quiet-link"}>{label}</span>
                      {active && (
                        <motion.span
                          layoutId="current-page"
                          transition={{ duration: 0.25 }}
                          className="absolute inset-x-2 bottom-1 h-0.5 bg-green"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-6">
            <PhoneLink className="text-link flex h-11 items-center font-bold text-green" />
            <Button href={quoteHref()}>Get a quote</Button>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={site.phone.href}
            aria-label={`Call ${site.phone.label}`}
            className="flex size-11 items-center justify-center text-green"
          >
            <svg {...icon}>
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
            </svg>
          </a>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="-mr-2 flex size-11 items-center justify-center text-green"
          >
            <svg {...icon}>
              <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.2 } }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
          >
            <nav aria-label="Main" className="container-page pt-4 pb-10">
              <ul>
                {navLinks.map(({ label, href }) => (
                  <li key={href} className="border-b border-line">
                    <Link
                      href={href}
                      onClick={close}
                      aria-current={pathname === href ? "page" : undefined}
                      className="type-h3 flex h-16 items-center aria-[current]:text-green"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-col items-start gap-4">
                <Button href={quoteHref()} onClick={close}>
                  Get a quote
                </Button>
                <PhoneLink
                  prefix="Call "
                  className="text-link flex h-11 items-center font-bold text-green"
                />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
