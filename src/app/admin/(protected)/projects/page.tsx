import Link from "next/link";
import { listAdminProjects } from "@/modules/projects/project.service";

export default async function AdminProjectsPage() {
  const projects = await listAdminProjects();

  return (
    <div className="admin-content">
      <div className="admin-page-heading">
        <div>
          <p className="eyebrow">Content workspace</p>
          <h1>Projects</h1>
          <p>Create, revise, archive, and publish project case studies.</p>
        </div>
        <Link className="admin-primary-link" href="/admin/projects/new">New project +</Link>
      </div>

      {projects.length === 0 ? (
        <section className="admin-panel admin-empty-state">
          <h2>No projects have been added.</h2>
          <p>Create a draft, add evidence and case-study sections, then publish when it is ready.</p>
          <Link className="admin-primary-link" href="/admin/projects/new">Create your first project</Link>
        </section>
      ) : (
        <div className="admin-project-list">
          {projects.map((project) => (
            <article className="admin-project-item" key={project.id}>
              <div>
                <p className="admin-project-category">{project.category} · {project.status.replaceAll("_", " ")}</p>
                <h2>{project.title}</h2>
                <p className="admin-project-summary">{project.summary}</p>
                <span className={project.isPublished ? "admin-publish-state is-published" : "admin-publish-state"}>
                  {project.isPublished ? "Published" : "Draft"}
                </span>
              </div>
              <Link className="text-link" href={"/admin/projects/" + project.id}>Edit project ↗</Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
