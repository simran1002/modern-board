import type { JobType, ExperienceLevel, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type JobFilters = {
  q?: string;
  type?: JobType;
  level?: ExperienceLevel;
  remote?: boolean;
  sort?: "newest" | "salary";
};

/** Build a Prisma where-clause from user-supplied filters. */
function buildWhere(filters: JobFilters): Prisma.JobWhereInput {
  const where: Prisma.JobWhereInput = {};

  if (filters.type) where.type = filters.type;
  if (filters.level) where.level = filters.level;
  if (filters.remote) where.remote = true;

  if (filters.q) {
    const q = filters.q.trim();
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { company: { contains: q, mode: "insensitive" } },
      { location: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { tags: { has: q } },
    ];
  }

  return where;
}

export async function getJobs(filters: JobFilters = {}) {
  const where = buildWhere(filters);
  const orderBy: Prisma.JobOrderByWithRelationInput[] =
    filters.sort === "salary"
      ? [{ salaryMax: "desc" }, { createdAt: "desc" }]
      : [{ featured: "desc" }, { createdAt: "desc" }];

  return prisma.job.findMany({ where, orderBy });
}

export async function getJob(id: string) {
  return prisma.job.findUnique({ where: { id } });
}

/** Other jobs that share at least one tag with the given job. */
export async function getSimilarJobs(job: {
  id: string;
  tags: string[];
}, limit = 3) {
  if (!job.tags.length) return [];
  return prisma.job.findMany({
    where: {
      id: { not: job.id },
      tags: { hasSome: job.tags },
    },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    take: limit,
  });
}

/** Distinct tags across all jobs, for the tag cloud / filters. */
export async function getAllTags(): Promise<string[]> {
  const jobs = await prisma.job.findMany({ select: { tags: true } });
  const set = new Set<string>();
  for (const j of jobs) j.tags.forEach((t) => set.add(t));
  return Array.from(set).sort();
}

export async function getStats() {
  const [total, remote, companies] = await Promise.all([
    prisma.job.count(),
    prisma.job.count({ where: { remote: true } }),
    prisma.job.findMany({ select: { company: true }, distinct: ["company"] }),
  ]);
  return { total, remote, companies: companies.length };
}
