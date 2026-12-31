import type { ReactNode } from "react";

/** The green band at the top of every page except Home and Contact. */
export function PageHeader({
  title,
  lead,
  children,
}: {
  title: string;
  lead: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="bg-green text-white">
      <div className="container-page py-16 lg:py-28">
        <h1 className="type-display max-w-200">{title}</h1>
        <p className="type-lead measure mt-6">{lead}</p>
        {children && <div className="mt-10">{children}</div>}
      </div>
    </div>
  );
}
