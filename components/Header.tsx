"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { quoteHref, site } from "@/content/site";
import { Button } from "./Button";
import { MenuIcon, PhoneIcon } from "./icons";
import { Menu } from "./Menu";
import { PhoneLink } from "./PhoneLink";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  return (
    <header className="bg-white">
      <div className="container-page flex h-20 items-center justify-between gap-6 lg:h-24">
        <Link href="/" className="shrink-0">
          <Image
            src="/logo.svg"
            alt={`${site.name}, home`}
            width={890}
            height={260}
            preload
            className="h-auto w-42 lg:w-50"
          />
        </Link>

        <div className="flex items-center gap-2 lg:gap-6">
          <PhoneLink className="text-link hidden h-11 items-center font-bold text-green lg:flex" />
          <Button href={quoteHref()} className="max-lg:hidden">
            Get a quote
          </Button>
          <a
            href={site.phone.href}
            aria-label={`Call ${site.phone.label}`}
            className="flex size-11 items-center justify-center text-green lg:hidden"
          >
            <PhoneIcon />
          </a>
          <button
            ref={toggleRef}
            type="button"
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className="-mr-2 flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 px-2 font-bold text-green"
          >
            <span className="max-md:sr-only">Menu</span>
            <MenuIcon />
          </button>
        </div>
      </div>

      <Menu
        open={open}
        onClose={({ returnFocus }) => {
          setOpen(false);
          if (returnFocus) toggleRef.current?.focus();
        }}
      />
    </header>
  );
}
