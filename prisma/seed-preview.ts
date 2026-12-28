import { createHash } from "node:crypto";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../src/generated/prisma/client";
import { projects } from "../src/content/projects";
import { site } from "../src/content/site";
import { slugify } from "../src/lib/slug";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is required for preview seeding.");
}

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const existingProfile = await prisma.siteProfile.findUnique({
    where: { id: "primary" },
    select: { id: true },
  });

  if (!existingProfile) {
    await prisma.siteProfile.create({
      data: {
        id: "primary",
        displayName: site.name,
        roleTitle: site.role,
        headline: site.headline,
        introduction: site.introduction,
        aboutMarkdown: site.about,
      },
    });
  }

  const socialCount = await prisma.socialLink.count();
  if (socialCount === 0) {
    await prisma.socialLink.create({
      data: { label: "GitHub", url: site.githubUrl, sortOrder: 0 },
    });
  }

  for (const [index, project] of projects.entries()) {
    const existing = await prisma.project.findUnique({
      where: { slug: project.slug },
      select: { id: true },
    });

    if (existing) continue;

    const status = project.status === "Experimental" ? "EXPERIMENTAL" : "IN_PROGRESS";
    const technologyRows = project.technologies.map((name) => {
      const suffix = createHash("sha256")
        .update(name.toLocaleLowerCase())
        .digest("hex")
        .slice(0, 8);
      return {
        name,
        slug: (slugify(name) || "technology") + "-" + suffix,
      };
    });

    await prisma.project.create({
      data: {
        title: project.title,
        slug: project.slug,
        summary: project.summary,
        overview: project.sections[0]?.body ?? project.summary,
        currentLimitations: project.currentLimitations,
        category: project.category,
        status,
        featured: index < 2,
        sortOrder: index,
        isPublished: true,
        publishedAt: new Date(),
        sections: {
          create: project.sections.slice(1).map((section, sectionIndex) => ({
            heading: section.heading,
            bodyMarkdown: section.body,
            sortOrder: sectionIndex,
          })),
        },
        technologies: {
          create: technologyRows.map((technology) => ({
            technology: {
              connectOrCreate: {
                where: { name: technology.name },
                create: technology,
              },
            },
          })),
        },
        links: {
          create: project.links.map((link, linkIndex) => ({
            label: link.label,
            url: link.href,
            kind: link.kind === "deployment" ? "DEPLOYMENT" : "SOURCE",
            sortOrder: linkIndex,
          })),
        },
      },
    });
  }

  process.stdout.write("Preview content seed completed without overwriting existing records.\n");
}

main()
  .catch((error: unknown) => {
    process.stderr.write(String(error) + "\n");
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
