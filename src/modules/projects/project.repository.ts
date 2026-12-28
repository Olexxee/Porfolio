import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";
import type { AdminProject, ProjectInput } from "./project.types";

const projectInclude = {
  sections: { orderBy: { sortOrder: "asc" } },
  technologies: { include: { technology: true } },
  links: { orderBy: { sortOrder: "asc" } },
  media: { orderBy: { sortOrder: "asc" } },
} satisfies Prisma.ProjectInclude;

type ProjectRow = Prisma.ProjectGetPayload<{ include: typeof projectInclude }>;

function mapProject(project: ProjectRow): AdminProject {
  return {
    id: project.id,
    title: project.title,
    slug: project.slug,
    summary: project.summary,
    overview: project.overview,
    currentLimitations: project.currentLimitations,
    category: project.category,
    role: project.role,
    status: project.status,
    featured: project.featured,
    sortOrder: project.sortOrder,
    isPublished: project.isPublished,
    publishedAt: project.publishedAt?.toISOString() ?? null,
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString(),
    technologies: project.technologies.map((item) => item.technology.name),
    sections: project.sections.map((section) => ({
      id: section.id,
      heading: section.heading,
      bodyMarkdown: section.bodyMarkdown,
      sortOrder: section.sortOrder,
    })),
    links: project.links.map((link) => ({
      id: link.id,
      label: link.label,
      url: link.url,
      kind: link.kind,
      sortOrder: link.sortOrder,
    })),
    media: project.media.map((media) => ({
      id: media.id,
      url: media.url,
      altText: media.altText,
      caption: media.caption,
      kind: media.kind,
      sortOrder: media.sortOrder,
    })),
  };
}

async function findProjectRaw(id: string) {
  return getPrisma().project.findUnique({
    where: { id },
    include: projectInclude,
  });
}

export async function findProjectIdBySlug(slug: string) {
  return getPrisma().project.findUnique({
    where: { slug },
    select: { id: true },
  });
}

export async function getAdminProjectRecord(id: string): Promise<AdminProject | null> {
  const project = await findProjectRaw(id);
  return project ? mapProject(project) : null;
}

export async function getPublishedProjectRecordBySlug(slug: string): Promise<AdminProject | null> {
  const project = await getPrisma().project.findFirst({
    where: { slug, isPublished: true, archivedAt: null },
    include: projectInclude,
  });
  return project ? mapProject(project) : null;
}

export async function listAdminProjectRecords(): Promise<AdminProject[]> {
  const projects = await getPrisma().project.findMany({
    where: { archivedAt: null },
    include: projectInclude,
    orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { updatedAt: "desc" }],
  });
  return projects.map(mapProject);
}

export async function listPublishedProjectRecords(): Promise<AdminProject[]> {
  const projects = await getPrisma().project.findMany({
    where: { isPublished: true, archivedAt: null },
    include: projectInclude,
    orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { publishedAt: "desc" }],
  });
  return projects.map(mapProject);
}

type TechnologyInput = { name: string; slug: string };

function nestedRelations(input: ProjectInput, technologies: TechnologyInput[]) {
  return {
    sections: {
      create: input.sections.map((section, index) => ({
        heading: section.heading,
        bodyMarkdown: section.bodyMarkdown,
        sortOrder: index,
      })),
    },
    technologies: {
      create: technologies.map((technology) => ({
        technology: {
          connectOrCreate: {
            where: { name: technology.name },
            create: technology,
          },
        },
      })),
    },
    links: {
      create: input.links.map((link, index) => ({
        label: link.label,
        url: link.url,
        kind: link.kind,
        sortOrder: index,
      })),
    },
    media: {
      create: input.media.map((media, index) => ({
        url: media.url,
        altText: media.altText,
        caption: media.caption || null,
        kind: media.kind,
        sortOrder: index,
      })),
    },
  };
}

export async function createProjectRecord(
  input: ProjectInput & { slug: string },
  technologies: TechnologyInput[],
): Promise<AdminProject> {
  const project = await getPrisma().project.create({
    data: {
      title: input.title,
      slug: input.slug,
      summary: input.summary,
      overview: input.overview,
      currentLimitations: input.currentLimitations || null,
      category: input.category,
      role: input.role || null,
      status: input.status,
      featured: input.featured,
      sortOrder: input.sortOrder,
      isPublished: input.isPublished,
      publishedAt: input.isPublished ? new Date() : null,
      ...nestedRelations(input, technologies),
    },
    include: projectInclude,
  });
  return mapProject(project);
}

export async function updateProjectRecord(
  id: string,
  input: ProjectInput & { slug: string },
  technologies: TechnologyInput[],
): Promise<AdminProject | null> {
  return getPrisma().$transaction(async (tx) => {
    const current = await tx.project.findUnique({
      where: { id },
      select: { publishedAt: true },
    });

    if (!current) return null;

    const project = await tx.project.update({
      where: { id },
      data: {
        title: input.title,
        slug: input.slug,
        summary: input.summary,
        overview: input.overview,
        currentLimitations: input.currentLimitations || null,
        category: input.category,
        role: input.role || null,
        status: input.status,
        featured: input.featured,
        sortOrder: input.sortOrder,
        isPublished: input.isPublished,
        publishedAt: input.isPublished ? current.publishedAt ?? new Date() : null,
        sections: {
          deleteMany: {},
          create: input.sections.map((section, index) => ({
            heading: section.heading,
            bodyMarkdown: section.bodyMarkdown,
            sortOrder: index,
          })),
        },
        technologies: {
          deleteMany: {},
          create: technologies.map((technology) => ({
            technology: {
              connectOrCreate: {
                where: { name: technology.name },
                create: technology,
              },
            },
          })),
        },
        links: {
          deleteMany: {},
          create: input.links.map((link, index) => ({
            label: link.label,
            url: link.url,
            kind: link.kind,
            sortOrder: index,
          })),
        },
        media: {
          deleteMany: {},
          create: input.media.map((media, index) => ({
            url: media.url,
            altText: media.altText,
            caption: media.caption || null,
            kind: media.kind,
            sortOrder: index,
          })),
        },
      },
      include: projectInclude,
    });

    return mapProject(project);
  });
}

export async function archiveProjectRecord(id: string): Promise<boolean> {
  const result = await getPrisma().project.updateMany({
    where: { id, archivedAt: null },
    data: { archivedAt: new Date(), isPublished: false, publishedAt: null },
  });
  return result.count > 0;
}
