import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, isValidSession } from "@/lib/auth";
import { getCaseStudy, readCaseStudies, sanitizeCaseStudy, writeCaseStudies } from "@/lib/case-studies";
import { getProject } from "@/lib/content";

export const dynamic = "force-dynamic";

async function unauthorized(request: NextRequest) {
  const ok = await isValidSession(request.cookies.get(SESSION_COOKIE)?.value);
  return ok ? null : NextResponse.json({ ok: false }, { status: 401 });
}

export async function GET(request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  const denied = await unauthorized(request);
  if (denied) return denied;
  const { slug } = await context.params;
  const study = getProject(slug) ? getCaseStudy(slug) : undefined;
  if (!study) return NextResponse.json({ ok: false }, { status: 404 });
  return NextResponse.json({ ok: true, study });
}

export async function PUT(request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  const denied = await unauthorized(request);
  if (denied) return denied;
  const { slug } = await context.params;
  if (!getProject(slug) || !getCaseStudy(slug)) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }

  const body = (await request.json().catch(() => null)) as unknown;
  const study = sanitizeCaseStudy(slug, body);
  if (!study) {
    return NextResponse.json(
      { ok: false, error: "That study could not be saved. Check the text and that every image has a file." },
      { status: 400 },
    );
  }

  const studies = readCaseStudies();
  const index = studies.findIndex((item) => item.slug === slug);
  if (index < 0) return NextResponse.json({ ok: false }, { status: 404 });
  studies[index] = study;
  writeCaseStudies(studies);
  revalidatePath(`/product-design/${slug}`);
  revalidatePath(`/product-design/${slug}/edit`);
  return NextResponse.json({ ok: true, study });
}
