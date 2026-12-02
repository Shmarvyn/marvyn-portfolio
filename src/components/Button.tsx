import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "inverse";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-page border border-ink hover:opacity-85",
  secondary: "border border-ink text-ink hover:bg-ink hover:text-page",
  inverse:
    "bg-footer-ink text-footer border border-footer-ink hover:opacity-85 focus-visible:outline-footer-ink",
};

const base =
  "inline-flex items-center justify-center rounded-[4px] px-7 py-4 t-nav whitespace-nowrap cursor-pointer transition-[opacity,background-color,color] duration-150 select-none";

type CommonProps = {
  variant?: Variant;
  compact?: boolean;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({
  variant = "primary",
  compact,
  className = "",
  children,
  href,
  ...rest
}: CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  const isExternal = typeof href === "string" && /^(https?:|mailto:)|\.pdf$/i.test(href);
  const cls = `${base} ${variants[variant]} ${compact ? "!px-5 !py-[10px]" : ""} ${className}`;
  if (isExternal) {
    return (
      <a href={href as string} className={cls} {...(rest as object)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: CommonProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button
      type="button"
      className={`${base} ${variants[variant]} disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
