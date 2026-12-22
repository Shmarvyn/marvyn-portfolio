import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, isValidSession } from "@/lib/auth";
import { getCaseStudy } from "@/lib/case-studies";
import { getProject } from "@/lib/content";
import { saveStudyImage } from "@/lib/study-image";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  const ok = await isValidSession(request.cookies.get(SESSION_COOKIE)?.value);
  if (!ok) return NextResponse.json({ ok: false }, { status: 401 });

  const { slug } = await context.params;
  if (!getProject(slug) || !getCaseStudy(slug)) {
    return NextResponse.json({ ok: false }, { status: 404 });
  }

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: "Choose an image file." }, { status: 400 });
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const image = saveStudyImage(slug, bytes);
  if (!image) {
    return NextResponse.json(
      { ok: false, error: "Use a PNG, JPEG, GIF, or WebP image under 12 MB." },
      { status: 400 },
    );
  }
  return NextResponse.json({ ok: true, image });
}
