"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { MouseEventHandler, ReactNode } from "react";

const MotionLink = motion.create(Link);

type Props = {
  children: ReactNode;
  /** Use "on-green" on green sections. */
  tone?: "primary" | "on-green";
  className?: string;
} & (
  | { href: string; onClick?: MouseEventHandler<HTMLAnchorElement> }
  | {
      href?: undefined;
      type?: "button" | "submit";
      disabled?: boolean;
      onClick?: MouseEventHandler<HTMLButtonElement>;
    }
);

const tones = {
  primary: "bg-green text-white hover:bg-green-deep",
  "on-green": "bg-sage text-green-deep hover:bg-sage-light",
};

const spring = { type: "spring", stiffness: 500, damping: 30 } as const;

// Motion owns the transform, CSS owns the color, so the two never conflict.
const gestures = {
  whileHover: { scale: 1.02, transition: { duration: 0.15 } },
  whileTap: { scale: 0.96, transition: spring },
  transition: spring,
};

export function Button({
  children,
  tone = "primary",
  className = "",
  ...props
}: Props) {
  const classes = `type-body inline-flex h-13 items-center justify-center rounded-control px-6 font-bold whitespace-nowrap transition-colors duration-150 disabled:cursor-not-allowed disabled:bg-line disabled:text-white ${tones[tone]} ${className}`;

  if (props.href !== undefined) {
    return (
      <MotionLink
        href={props.href}
        onClick={props.onClick}
        className={classes}
        {...gestures}
      >
        {children}
      </MotionLink>
    );
  }

  const { type = "button", disabled, onClick } = props;
  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
      {...(disabled ? {} : gestures)}
    >
      {children}
    </motion.button>
  );
}
