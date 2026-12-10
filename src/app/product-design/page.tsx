import type { Metadata } from "next";
import { ProjectBrowser } from "@/components/ProjectBrowser";

export const metadata: Metadata = {
  title: "Product Design",
  robots: { index: false, follow: false },
};

export default function ProductDesignPage() {
  return (
    <>
      <header className="page-x flex flex-col items-start gap-6 pt-[calc(var(--nav-h)+56px)] pb-8 md:gap-8 md:pt-[calc(var(--nav-h)+112px)] md:pb-12">
        <h1 className="t-h1">Product design, from research to release.</h1>
        <p className="t-body max-w-[40rem] text-ink-2 md:t-lead">
          Enterprise tools, websites, and mobile concepts. Selected case studies, in reverse
          chronological order.
        </p>
      </header>
      <ProjectBrowser />
    </>
  );
}
