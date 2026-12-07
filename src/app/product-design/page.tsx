import type { Metadata } from "next";
import { IndexHeader } from "@/components/IndexHeader";
import { ProjectBrowser } from "@/components/ProjectBrowser";

export const metadata: Metadata = {
  title: "Product Design",
  robots: { index: false, follow: false },
};

export default function ProductDesignPage() {
  return (
    <>
      <IndexHeader
        tight
        title="Product design, from research to release."
        sub="Enterprise tools, websites, and mobile concepts. Selected case studies, in reverse chronological order."
      />
      <ProjectBrowser />
    </>
  );
}
