"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { quoteHref, site } from "@/content/site";
import { Button } from "./Button";

/**
 * Call and quote buttons that stay at the bottom of the screen on phones. They
 * appear once the buttons at the top of the page have scrolled away, and never
 * on the page with the form.
 */
export function MobileActions() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 600);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <AnimatePresence>
      {scrolled && pathname !== "/contact" && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.2 } }}
          exit={{ opacity: 0, y: 8, transition: { duration: 0.15 } }}
          className="fixed inset-x-0 bottom-0 z-10 flex gap-4 border-t border-line bg-white px-6 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:hidden"
        >
          <a
            href={site.phone.href}
            className="text-link flex h-13 flex-1 items-center justify-center font-bold text-green"
          >
            Call Rob
          </a>
          <Button href={quoteHref()} className="flex-1">
            Get a quote
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
