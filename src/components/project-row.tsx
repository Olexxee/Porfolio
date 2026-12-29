import Link from "next/link";
import type { PublicPortfolioProject } from "@/modules/projects/project.view";

export function ProjectRow({ project }: { project: PublicPortfolioProject }) {
  return (
    <article className="project-row">
      <div className="project-index">
        <span>{project.number}</span><span>{project.category}</span>
      </div>
      <div className="project-main">
        <div className="project-heading-line">
          <h3><Link href={"/work/" + project.slug}>{project.title}</Link></h3>
          <span className="project-status">{project.status}</span>
        </div>
        <p>{project.summary}</p>
        <ul aria-label={project.title + " technologies"} className="technology-list">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      </div>
      <div className="project-actions">
        <Link className="text-link" href={"/work/" + project.slug}>Project overview <span aria-hidden="true">↗</span></Link>
        {project.links.filter((link) => link.kind === "deployment").map((link) => (
          <a className="text-link text-link-muted" href={link.href} key={link.href} rel="noreferrer" target="_blank">
            {link.label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </article>
  );
}
