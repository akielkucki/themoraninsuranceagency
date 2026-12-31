import type { ReactNode } from "react";

/** A visible gap. The site must not launch while any of these are on a page. */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <p className="type-small border border-dashed border-current p-4">
      <strong className="font-bold">TODO:</strong> {children}
    </p>
  );
}
