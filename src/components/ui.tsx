import type { ReactNode } from "react";

export function Tag({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`t-small inline-flex items-center rounded-full border border-line px-3 py-[6px] text-ink-2 ${className}`}
    >
      {children}
    </span>
  );
}

export function Chip({
  children,
  active,
  onClick,
}: {
  children: ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`t-small cursor-pointer rounded-full border px-3 py-[6px] transition-colors duration-150 ${
        active
          ? "border-ink bg-ink text-page"
          : "border-line text-ink-2 hover:border-ink hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

/** 14px corner crop marks, the Quiet Ledger image treatment. */
function CropMarks() {
  const mark = "pointer-events-none absolute size-[14px] border-ink-3/60";
  return (
    <>
      <span aria-hidden className={`${mark} left-3 top-3 border-l border-t`} />
      <span aria-hidden className={`${mark} right-3 top-3 border-r border-t`} />
      <span aria-hidden className={`${mark} bottom-3 left-3 border-b border-l`} />
      <span aria-hidden className={`${mark} bottom-3 right-3 border-b border-r`} />
    </>
  );
}

export function Placeholder({
  label = "IMAGE",
  className = "",
  style,
}: {
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={style}
      role="img"
      aria-label={`Image placeholder: ${label}`}
      className={`t-label relative flex items-center justify-center rounded-[4px] border border-line bg-placeholder px-3 text-center text-ink-3 ${className}`}
    >
      <CropMarks />
      {label}
    </div>
  );
}

export function Stat({
  number,
  label,
  className = "",
}: {
  number: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2 border-t border-ink pt-4 md:gap-4 ${className}`}>
      <p className="t-stat whitespace-nowrap">{number}</p>
      <p className="t-body text-ink-2">{label}</p>
    </div>
  );
}

/** Mono caps label used in the 3-column "label" slot of the 3 + 9 pattern. */
export function Label({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={`t-label text-ink-3 ${className}`}>{children}</p>;
}
