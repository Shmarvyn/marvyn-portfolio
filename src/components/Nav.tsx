"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/content";
import { GATED_PREFIX, GATE_PATH } from "@/lib/routes";
import { ButtonLink } from "./Button";
import { ThemeToggle } from "./ThemeToggle";

function isActive(pathname: string, href: string) {
  if (href === GATED_PREFIX) {
    return pathname.startsWith(GATED_PREFIX) || pathname === GATE_PATH;
  }
  return pathname.startsWith(href);
}

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolledPast, setScrolledPast] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  const scrolled = isHome && scrolledPast;
  const solid = !isHome || scrolled || open;
  const showCta = isHome && scrolled && !open;

  useEffect(() => {
    if (!isHome) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const hero = document.getElementById("hero");
      const navHeight = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--nav-h"),
      );
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
      setScrolledPast(heroBottom <= navHeight + 1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [isHome]);

  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const page = document.getElementById("page");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    page?.setAttribute("inert", "");
    firstLinkRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.body.style.overflow = previousOverflow;
      page?.removeAttribute("inert");
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`h-[var(--nav-h)] border-b transition-[background-color,border-color] duration-[160ms] ease-out ${
          solid ? "border-line bg-page" : "border-transparent bg-transparent"
        }`}
      >
        <div className="page-x flex h-full items-center justify-between">
          <Link href="/" className="t-wordmark" onClick={closeMenu}>
            {SITE.name}
          </Link>

          <div className="hidden items-center gap-10 md:flex">
            <nav aria-label="Primary" className="flex items-center gap-10">
              {NAV_LINKS.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className="group flex flex-col gap-[6px] pt-2 t-nav"
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className={`h-[2px] w-full transition-colors duration-150 ${
                        active ? "bg-ink" : "bg-transparent group-hover:bg-ink-3"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
            <div
              className={`transition-opacity duration-[160ms] ${
                showCta ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              aria-hidden={!showCta}
              inert={!showCta}
            >
              <ButtonLink href={GATED_PREFIX} compact tabIndex={showCta ? 0 : -1}>
                View Selected Work
              </ButtonLink>
            </div>
            <ThemeToggle />
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 grid size-10 cursor-pointer place-items-center md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden className="relative block h-[14px] w-6">
              <span
                className={`absolute left-0 h-[2px] w-6 bg-ink transition-all duration-200 ${
                  open ? "top-[6px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[2px] w-6 bg-ink transition-all duration-200 ${
                  open ? "top-[6px] -rotate-45" : "top-[12px]"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] flex flex-col overflow-y-auto bg-page px-5 pb-8 pt-6 md:hidden"
        >
          <nav aria-label="Mobile">
            <ul>
              {NAV_LINKS.map((link, i) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href} className="border-t border-line last:border-b">
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={closeMenu}
                      className="flex items-center justify-between py-[22px] text-[44px] font-medium leading-[48px] tracking-[-0.035em]"
                    >
                      {link.label}
                      <span className="t-label text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto flex flex-col gap-5 pt-10">
            <div className="flex items-center justify-between">
              <span className="t-label text-ink-3">Appearance</span>
              <ThemeToggle />
            </div>
            <p className="t-small text-ink-2">
              <a href={`mailto:${SITE.email}`} className="underline-offset-4 hover:underline">
                {SITE.email}
              </a>
              <span aria-hidden> · </span>
              <a href={SITE.linkedin} className="underline-offset-4 hover:underline">
                LinkedIn
              </a>
              <span aria-hidden> · </span>
              <a href={SITE.dribbble} className="underline-offset-4 hover:underline">
                Dribbble
              </a>
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
