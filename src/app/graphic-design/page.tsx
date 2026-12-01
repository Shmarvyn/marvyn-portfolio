import type { Metadata } from "next";
import { GalleryBrowser } from "@/components/GalleryBrowser";
import { IndexHeader } from "@/components/IndexHeader";

export const metadata: Metadata = {
  title: "Graphic Design",
  description:
    "Logos, branding systems, and print-ready assets for local businesses and freelance clients.",
};

export default function GraphicDesignPage() {
  return (
    <>
      <IndexHeader
        tight
        label="Graphic design · Branding"
        title="Branding and visual work."
        sub="Logos, branding systems, and print-ready assets for local businesses and freelance clients."
      />
      <GalleryBrowser />
    </>
  );
}
