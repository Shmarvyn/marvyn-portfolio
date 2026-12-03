"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/content";
import { GATED_PREFIX, GATE_PATH } from "@/lib/routes";
import { ButtonLink } from "./Button";
import { ThemeIconToggle } from "./ThemeToggle";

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
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = document.querySelectorAll<HTMLElement>(
        "#mobile-menu a[href], #mobile-menu button:not([disabled])",
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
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

          <div className="flex items-center gap-1 md:gap-3">
            <div className="hidden items-center gap-8 md:flex lg:gap-10">
              <nav aria-label="Primary" className="flex items-center gap-8 lg:gap-10">
                {NAV_LINKS.map((link) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`t-nav flex flex-col gap-[6px] pt-2 transition-colors duration-150 hover:text-ink ${
                        active ? "text-ink" : "text-ink-3"
                      }`}
                    >
                      {link.label}
                      <span className="h-[2px]">{active && <span aria-hidden className="nav-tick" />}</span>
                    </Link>
                  );
                })}
              </nav>
              {showCta && (
                <ButtonLink
                  href={`mailto:${SITE.email}`}
                  compact
                  className="animate-[nav-cta-in_160ms_ease-out]"
                >
                  Say hello
                </ButtonLink>
              )}
            </div>

            <ThemeIconToggle className="md:-mr-2" />

            <button
              ref={toggleRef}
              type="button"
              className="t-label -mr-2 inline-flex h-11 cursor-pointer items-center px-2 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              Menu
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col bg-page md:hidden"
        >
          <div className="page-x flex h-[var(--nav-h)] shrink-0 items-center justify-between">
            <Link href="/" className="t-wordmark" onClick={closeMenu}>
              {SITE.name}
            </Link>
            <div className="flex items-center gap-1">
              <ThemeIconToggle />
              <button
                type="button"
                className="t-label -mr-2 inline-flex h-11 cursor-pointer items-center px-2"
                onClick={() => {
                  setOpen(false);
                  toggleRef.current?.focus();
                }}
              >
                Close
              </button>
            </div>
          </div>

          <nav aria-label="Mobile" className="page-x flex flex-1 flex-col justify-center pb-10">
            <ul>
              {NAV_LINKS.map((link, i) => {
                const active = isActive(pathname, link.href);
                return (
                  <li
                    key={link.href}
                    className="menu-rise border-b border-line first:border-t"
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={closeMenu}
                      className={`flex items-baseline gap-4 py-5 text-[40px] font-medium leading-[44px] tracking-[-0.035em] ${
                        active ? "text-ink" : "text-ink-3"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`t-label w-6 shrink-0 ${active ? "text-signal" : "text-ink-3"}`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
