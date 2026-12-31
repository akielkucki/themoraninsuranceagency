"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Photos fade without rising. */
  variant?: "section" | "photo";
};

export function FadeIn({ children, className, variant = "section" }: Props) {
  const photo = variant === "photo";
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: photo ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: photo ? "0px" : "-80px" }}
      transition={{ duration: photo ? 0.5 : 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
