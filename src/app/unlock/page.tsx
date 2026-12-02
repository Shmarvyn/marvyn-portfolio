import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { GateForm } from "@/components/GateForm";
import { LockIcon } from "@/components/icons";
import { SESSION_COOKIE, isValidSession, safeNext } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Private work",
  robots: { index: false, follow: false },
};

export default async function UnlockPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  const next = safeNext(params.next);
  const jar = await cookies();
  if (await isValidSession(jar.get(SESSION_COOKIE)?.value)) redirect(next);

  return (
    <section className="page-x pb-24 pt-[calc(var(--nav-h)+56px)] md:pb-40 md:pt-[calc(var(--nav-h)+112px)]">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-x-[var(--gutter)]">
        <div className="flex flex-col gap-6 md:col-span-6 md:gap-8">
          <p className="t-label flex items-center gap-3 text-ink-2">
            <LockIcon />
            Private work
          </p>
          <h1 className="t-h1">Selected product work is password protected.</h1>
          <p className="t-lead text-ink-2">Please reach out for the password.</p>
        </div>
        <div className="md:col-span-5 md:col-start-8 md:pt-[22px]">
          <GateForm next={next} initialError={params.error === "1"} />
        </div>
      </div>
    </section>
  );
}
