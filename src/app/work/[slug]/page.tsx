import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { getProjectBySlug, projects } from "@/content/projects";

type WorkPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.summary };
}

export default async function WorkDetailPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="case-study">
      <Reveal>
        <header className="case-study-header">
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          <div className="case-study-meta">
            <span>Status: {project.status}</span>
            <span>{project.technologies.slice(0, 4).join(" · ")}</span>
          </div>
          <div className="case-study-links">
            {project.links.map((link) => (
              <a className="text-link" href={link.href} key={link.href} rel="noreferrer" target="_blank">
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </header>
      </Reveal>
      <div className="case-study-body">
        <aside className="case-study-aside">Project notes / {project.number}</aside>
        <div>
          {project.sections.map((section, index) => (
            <Reveal delay={index * 70} key={section.heading}>
              <section className="case-study-section"><h2>{section.heading}</h2><p>{section.body}</p></section>
            </Reveal>
          ))}
          <Reveal>
            <section className="limitation-note">
              <h2>Current status and limitations</h2>
              <p>{project.currentLimitations}</p>
            </section>
          </Reveal>
          <Link className="back-link" href="/#work"><span aria-hidden="true">←</span> Back to selected work</Link>
        </div>
      </div>
    </main>
  );
}
