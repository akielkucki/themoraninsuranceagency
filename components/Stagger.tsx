"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const tags = {
  div: motion.div,
  ul: motion.ul,
  ol: motion.ol,
};

const itemTags = {
  div: motion.div,
  li: motion.li,
};

type Props = { children: ReactNode; className?: string };

/** Reveals its `StaggerItem`s 60 ms apart. Use it for six items at most. */
export function Stagger({
  as = "div",
  ...props
}: Props & { as?: keyof typeof tags }) {
  const Tag = tags[as];
  return (
    <Tag
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.06 } } }}
      {...props}
    />
  );
}

export function StaggerItem({
  as = "div",
  ...props
}: Props & { as?: keyof typeof itemTags }) {
  const Tag = itemTags[as];
  return (
    <Tag
      data-reveal
      variants={{
        hidden: { opacity: 0, y: 12 },
        shown: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      {...props}
    />
  );
}
