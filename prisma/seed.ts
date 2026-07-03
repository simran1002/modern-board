import { PrismaClient, JobType, ExperienceLevel } from "@prisma/client";

const prisma = new PrismaClient();

type SeedJob = {
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  remote: boolean;
  type: JobType;
  level: ExperienceLevel;
  salaryMin: number;
  salaryMax: number;
  currency?: string;
  tags: string[];
  requirements: string[];
  description: string;
  featured?: boolean;
};

const jobs: SeedJob[] = [
  {
    title: "Senior Frontend Engineer",
    company: "Nebula Labs",
    companyLogo: "🌌",
    location: "San Francisco, CA",
    remote: true,
    type: JobType.FULL_TIME,
    level: ExperienceLevel.SENIOR,
    salaryMin: 150000,
    salaryMax: 200000,
    tags: ["React", "TypeScript", "Next.js", "GraphQL"],
    featured: true,
    requirements: [
      "5+ years building production React applications",
      "Deep understanding of TypeScript and modern build tooling",
      "Experience with Next.js App Router and server components",
      "A strong eye for accessible, responsive UI",
    ],
    description:
      "We're looking for a Senior Frontend Engineer to lead the development of our customer-facing dashboard. You'll own the architecture of our design system, mentor other engineers, and ship features that thousands of users touch every day. We care deeply about performance, accessibility, and craft.",
  },
  {
    title: "Backend Engineer (Go)",
    company: "Pulse Systems",
    companyLogo: "⚡",
    location: "Austin, TX",
    remote: false,
    type: JobType.FULL_TIME,
    level: ExperienceLevel.MID,
    salaryMin: 120000,
    salaryMax: 160000,
    tags: ["Go", "PostgreSQL", "Kubernetes", "gRPC"],
    requirements: [
      "3+ years writing backend services in Go",
      "Comfortable designing and scaling relational databases",
      "Experience operating services on Kubernetes",
    ],
    description:
      "Join our platform team building the high-throughput event pipeline that powers Pulse. You'll design APIs, optimize database access patterns, and keep our p99 latencies low. We ship to production many times a day and value pragmatic, well-tested code.",
  },
  {
    title: "Product Designer",
    company: "Bloom",
    companyLogo: "🌸",
    location: "Remote",
    remote: true,
    type: JobType.FULL_TIME,
    level: ExperienceLevel.MID,
    salaryMin: 110000,
    salaryMax: 145000,
    tags: ["Figma", "Design Systems", "Prototyping", "UX Research"],
    featured: true,
    requirements: [
      "A portfolio demonstrating end-to-end product design",
      "Fluency in Figma and modern prototyping tools",
      "Experience partnering closely with engineers",
    ],
    description:
      "Bloom is hiring a Product Designer to shape the experience of our wellness app used by over a million people. You'll run research, design flows, and maintain our growing design system. We're a small, senior team that trusts designers to own outcomes.",
  },
  {
    title: "DevOps Engineer",
    company: "Fortress Cloud",
    companyLogo: "🏰",
    location: "New York, NY",
    remote: true,
    type: JobType.FULL_TIME,
    level: ExperienceLevel.SENIOR,
    salaryMin: 140000,
    salaryMax: 185000,
    tags: ["AWS", "Terraform", "CI/CD", "Docker", "Kubernetes"],
    requirements: [
      "Strong experience with AWS and infrastructure-as-code",
      "Built and maintained CI/CD pipelines at scale",
      "On-call ownership mindset with a focus on reliability",
    ],
    description:
      "Own the infrastructure behind Fortress Cloud's security platform. You'll automate everything, harden our pipelines, and help teams ship safely. This is a high-impact role with a lot of autonomy.",
  },
  {
    title: "Full-Stack Developer",
    company: "Craftly",
    companyLogo: "🛠️",
    location: "Denver, CO",
    remote: true,
    type: JobType.CONTRACT,
    level: ExperienceLevel.MID,
    salaryMin: 90000,
    salaryMax: 130000,
    tags: ["Node.js", "React", "Prisma", "PostgreSQL"],
    requirements: [
      "Comfortable across the stack from database to UI",
      "Experience with a modern ORM like Prisma",
      "Able to work independently on a 6-month contract",
    ],
    description:
      "Craftly needs a full-stack developer to help launch our marketplace for handmade goods. You'll build seller dashboards, checkout flows, and admin tooling. Contract-to-hire for the right person.",
  },
  {
    title: "Machine Learning Engineer",
    company: "Cortex AI",
    companyLogo: "🧠",
    location: "Seattle, WA",
    remote: false,
    type: JobType.FULL_TIME,
    level: ExperienceLevel.SENIOR,
    salaryMin: 165000,
    salaryMax: 220000,
    tags: ["Python", "PyTorch", "LLMs", "MLOps"],
    featured: true,
    requirements: [
      "Experience training and deploying deep learning models",
      "Familiarity with LLM fine-tuning and evaluation",
      "Strong Python and data engineering fundamentals",
    ],
    description:
      "Cortex AI is building the next generation of developer tools powered by large language models. As an ML Engineer, you'll own model training, evaluation harnesses, and inference optimization. Come work on hard problems with a world-class team.",
  },
  {
    title: "Junior Web Developer",
    company: "StartLine",
    companyLogo: "🚀",
    location: "Remote",
    remote: true,
    type: JobType.FULL_TIME,
    level: ExperienceLevel.JUNIOR,
    salaryMin: 65000,
    salaryMax: 85000,
    tags: ["JavaScript", "HTML", "CSS", "React"],
    requirements: [
      "Solid fundamentals in HTML, CSS, and JavaScript",
      "Some exposure to React (personal projects count!)",
      "Eagerness to learn and grow with mentorship",
    ],
    description:
      "StartLine is a great place to begin your career. You'll pair with senior engineers, ship real features, and grow fast. We hire for potential and invest heavily in mentorship.",
  },
  {
    title: "Engineering Manager",
    company: "Nebula Labs",
    companyLogo: "🌌",
    location: "San Francisco, CA",
    remote: true,
    type: JobType.FULL_TIME,
    level: ExperienceLevel.LEAD,
    salaryMin: 190000,
    salaryMax: 250000,
    tags: ["Leadership", "React", "Node.js", "Hiring"],
    requirements: [
      "Experience managing and growing engineering teams",
      "A technical background in web development",
      "Track record of shipping products people love",
    ],
    description:
      "Lead a team of 6 engineers building Nebula's core platform. You'll set direction, grow the team, and stay close enough to the code to be a great technical partner. We believe in servant leadership and sustainable pace.",
  },
  {
    title: "Data Analyst",
    company: "Pulse Systems",
    companyLogo: "⚡",
    location: "Austin, TX",
    remote: true,
    type: JobType.PART_TIME,
    level: ExperienceLevel.JUNIOR,
    salaryMin: 45000,
    salaryMax: 60000,
    tags: ["SQL", "Python", "Tableau", "Analytics"],
    requirements: [
      "Strong SQL skills and comfort with spreadsheets",
      "Some experience with a BI tool like Tableau or Looker",
      "Curiosity and attention to detail",
    ],
    description:
      "Support Pulse's growth team with dashboards and ad-hoc analysis. This is a part-time role (20 hrs/week) perfect for someone building their analytics career while balancing other commitments.",
  },
  {
    title: "Mobile Engineer (iOS)",
    company: "Bloom",
    companyLogo: "🌸",
    location: "Remote",
    remote: true,
    type: JobType.FULL_TIME,
    level: ExperienceLevel.MID,
    salaryMin: 125000,
    salaryMax: 160000,
    tags: ["Swift", "SwiftUI", "iOS", "Mobile"],
    requirements: [
      "3+ years shipping iOS apps with Swift",
      "Experience with SwiftUI and modern concurrency",
      "Care for delightful, polished mobile experiences",
    ],
    description:
      "Own the iOS experience for Bloom's wellness app. You'll build new features in SwiftUI, improve performance, and collaborate closely with design. We ship weekly and maintain a very high quality bar.",
  },
  {
    title: "Security Engineer",
    company: "Fortress Cloud",
    companyLogo: "🏰",
    location: "New York, NY",
    remote: false,
    type: JobType.FULL_TIME,
    level: ExperienceLevel.SENIOR,
    salaryMin: 155000,
    salaryMax: 205000,
    tags: ["Security", "AppSec", "Python", "Threat Modeling"],
    requirements: [
      "Experience with application and cloud security",
      "Comfortable doing threat modeling and code review",
      "Relevant certifications are a plus but not required",
    ],
    description:
      "Help keep Fortress Cloud and our customers safe. You'll review architectures, hunt for vulnerabilities, and build tooling that makes secure the default. This role sits at the heart of what we do.",
  },
  {
    title: "Growth Marketing Intern",
    company: "StartLine",
    companyLogo: "🚀",
    location: "Remote",
    remote: true,
    type: JobType.INTERNSHIP,
    level: ExperienceLevel.JUNIOR,
    salaryMin: 30000,
    salaryMax: 40000,
    tags: ["Marketing", "SEO", "Content", "Analytics"],
    requirements: [
      "Currently pursuing a degree or recent grad",
      "Strong writing and communication skills",
      "Interested in the intersection of data and marketing",
    ],
    description:
      "A 3-month paid internship on StartLine's growth team. You'll run experiments, write content, and learn how modern SaaS growth works from the inside. Many of our interns convert to full-time roles.",
  },
];

async function main() {
  console.log("🌱 Seeding database...");
  await prisma.application.deleteMany();
  await prisma.job.deleteMany();

  for (const job of jobs) {
    await prisma.job.create({ data: job });
  }

  console.log(`✅ Seeded ${jobs.length} jobs.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
