import Link from "next/link";
import { getPrisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const prisma = getPrisma();
  const [totalProjects, publishedProjects, draftProjects] = await Promise.all([
    prisma.project.count({ where: { archivedAt: null } }),
    prisma.project.count({ where: { isPublished: true, archivedAt: null } }),
    prisma.project.count({ where: { isPublished: false, archivedAt: null } }),
  ]);

  return (
    <div className="admin-content">
      <div className="admin-page-heading">
        <div>
          <p className="eyebrow">Content workspace</p>
          <h1>Overview</h1>
          <p>Manage the projects and information that appear on the public portfolio.</p>
        </div>
        <Link className="admin-primary-link" href="/admin/projects">Manage projects ↗</Link>
      </div>
      <div className="admin-stat-grid">
        <article><span>Total projects</span><strong>{totalProjects}</strong></article>
        <article><span>Published</span><strong>{publishedProjects}</strong></article>
        <article><span>Drafts</span><strong>{draftProjects}</strong></article>
      </div>
      <section className="admin-panel">
        <h2>Content integrity</h2>
        <p>Only published, non-archived projects are eligible for public pages. Drafts remain private to this workspace.</p>
      </section>
    </div>
  );
}
