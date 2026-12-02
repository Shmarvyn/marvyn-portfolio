import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/content";
import { ButtonLink } from "./Button";
import { ThemeToggle, UseSystemTheme } from "./ThemeToggle";

const ELSEWHERE = [
  { label: "LinkedIn", href: SITE.linkedin },
  { label: "Dribbble", href: SITE.dribbble },
  { label: "Email", href: `mailto:${SITE.email}` },
];

const linkClass =
  "t-body text-footer-ink underline-offset-4 transition-opacity hover:underline focus-visible:outline-footer-ink";

export function Footer() {
  return (
    <footer className="on-footer bg-footer text-footer-ink">
      <div className="page-x flex flex-col gap-10 pb-8 pt-14 md:gap-24 md:pb-10 md:pt-[120px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-[var(--gutter)]">
          <div className="flex flex-col items-start gap-6 md:col-span-7">
            <h2 className="t-h1 text-footer-ink">Let’s work together.</h2>
            <p className="t-lead text-footer-ink-2">
              Have a project or role in mind? I’d love to hear about it.
            </p>
            <ButtonLink href={`mailto:${SITE.email}`} variant="inverse">
              {SITE.email}
            </ButtonLink>
          </div>

          <div className="grid grid-cols-2 gap-6 md:col-span-4 md:col-start-9">
            <nav aria-label="Footer" className="flex flex-col gap-3">
              <p className="t-label text-footer-ink-3">Navigate</p>
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col gap-3">
              <p className="t-label text-footer-ink-3">Elsewhere</p>
              {ELSEWHERE.map((link) => (
                <a key={link.label} href={link.href} className={linkClass}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <hr className="border-0 border-t border-footer-line" />

        <div className="t-small flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-footer-ink-3">
          <p>© 2027 {SITE.name}</p>
          <div className="flex items-center gap-5">
            <ThemeToggle className="text-footer-ink-3" />
            <UseSystemTheme className="text-footer-ink-3 hover:text-footer-ink" />
          </div>
          <p>{SITE.location}</p>
        </div>
      </div>
    </footer>
  );
}
