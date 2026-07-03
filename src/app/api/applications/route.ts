import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { jobId, name, email, coverLetter, resumeUrl } = (body ?? {}) as Record<
    string,
    string | undefined
  >;

  if (!jobId || !name?.trim() || !email?.trim()) {
    return NextResponse.json(
      { error: "jobId, name, and email are required." },
      { status: 400 }
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  const job = await prisma.job.findUnique({ where: { id: jobId } });
  if (!job) {
    return NextResponse.json({ error: "Job not found." }, { status: 404 });
  }

  const application = await prisma.application.create({
    data: {
      jobId,
      name: name.trim(),
      email: email.trim(),
      coverLetter: coverLetter?.trim() || null,
      resumeUrl: resumeUrl?.trim() || null,
    },
  });

  return NextResponse.json({ id: application.id }, { status: 201 });
}
