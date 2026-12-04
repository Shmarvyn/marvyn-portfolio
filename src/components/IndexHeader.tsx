import type { ReactNode } from "react";
import { Label } from "./ui";

export function IndexHeader({
  label,
  title,
  sub,
  children,
  tight,
}: {
  label?: string;
  title: string;
  sub: string;
  children?: ReactNode;
  tight?: boolean;
}) {
  return (
    <header
      className={`page-x pt-[calc(var(--nav-h)+56px)] md:pt-[calc(var(--nav-h)+112px)] ${
        tight ? "pb-8 md:pb-12" : "pb-12 md:pb-24"
      }`}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-x-[var(--gutter)]">
        {label && <Label className="md:col-span-3">{label}</Label>}
        <div
          className={`flex flex-col gap-6 md:gap-10 ${label ? "md:col-span-9" : "md:col-span-9 md:col-start-4"}`}
        >
          <h1 className="t-h1">{title}</h1>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-9 md:gap-x-[var(--gutter)]">
            <p className="t-body text-ink-2 md:t-lead md:col-span-6 md:col-start-4">{sub}</p>
            {children && <div className="md:col-span-9">{children}</div>}
          </div>
        </div>
      </div>
    </header>
  );
}
