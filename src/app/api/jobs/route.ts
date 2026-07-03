import { NextResponse } from "next/server";
import { JobType, ExperienceLevel } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getJobs } from "@/lib/jobs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const jobs = await getJobs({
    q: searchParams.get("q") ?? undefined,
    type: (searchParams.get("type") as JobType) ?? undefined,
    level: (searchParams.get("level") as ExperienceLevel) ?? undefined,
    remote: searchParams.get("remote") === "true",
    sort: searchParams.get("sort") === "salary" ? "salary" : "newest",
  });
  return NextResponse.json(jobs);
}

function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String).map((s) => s.trim()).filter(Boolean);
  if (typeof value === "string")
    return value
      .split(/[,\n]/)
      .map((s) => s.trim())
      .filter(Boolean);
  return [];
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const title = String(body.title ?? "").trim();
  const company = String(body.company ?? "").trim();
  const location = String(body.location ?? "").trim();
  const description = String(body.description ?? "").trim();

  if (!title || !company || !location || !description) {
    return NextResponse.json(
      { error: "title, company, location, and description are required." },
      { status: 400 }
    );
  }

  const type = (body.type as JobType) ?? JobType.FULL_TIME;
  const level = (body.level as ExperienceLevel) ?? ExperienceLevel.MID;

  if (!Object.values(JobType).includes(type)) {
    return NextResponse.json({ error: "Invalid job type." }, { status: 400 });
  }
  if (!Object.values(ExperienceLevel).includes(level)) {
    return NextResponse.json({ error: "Invalid level." }, { status: 400 });
  }

  const salaryMin = body.salaryMin ? Number(body.salaryMin) : null;
  const salaryMax = body.salaryMax ? Number(body.salaryMax) : null;

  const job = await prisma.job.create({
    data: {
      title,
      company,
      companyLogo: String(body.companyLogo ?? "🏢").trim() || "🏢",
      location,
      remote: Boolean(body.remote),
      type,
      level,
      salaryMin: Number.isFinite(salaryMin) ? salaryMin : null,
      salaryMax: Number.isFinite(salaryMax) ? salaryMax : null,
      currency: String(body.currency ?? "USD"),
      description,
      requirements: toStringArray(body.requirements),
      tags: toStringArray(body.tags),
    },
  });

  return NextResponse.json({ id: job.id }, { status: 201 });
}
