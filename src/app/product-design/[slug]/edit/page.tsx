import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { CaseStudyEditor } from "@/components/CaseStudyEditor";
import { SESSION_COOKIE, isValidSession } from "@/lib/auth";
import { getCaseStudy } from "@/lib/case-studies";
import { getProject } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Edit case study",
  robots: { index: false, follow: false },
};

export default async function EditCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const unlocked = await isValidSession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!unlocked) notFound();

  const project = getProject(slug);
  const study = project ? getCaseStudy(slug) : undefined;
  if (!project || !study) notFound();

  return <CaseStudyEditor study={study} />;
}
