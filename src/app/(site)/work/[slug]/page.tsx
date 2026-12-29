import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
import { MarkdownContent } from "@/components/markdown-content";
import { getPublishedPortfolioProjectBySlug } from "@/modules/projects/project.service";

export const dynamic = "force-dynamic";

type WorkPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedPortfolioProjectBySlug(slug);
  if (!project) return { title: "Project not found" };
  return { title: project.title, description: project.summary };
}

export default async function WorkDetailPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = await getPublishedPortfolioProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="case-study">
      <Reveal>
        <header className="case-study-header">
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          <div className="case-study-meta"><span>Status: {project.status}</span><span>{project.technologies.slice(0, 4).join(" · ")}</span></div>
          <div className="case-study-links">
            {project.links.map((link) => <a className="text-link" href={link.href} key={link.href} rel="noreferrer" target="_blank">{link.label} <span aria-hidden="true">↗</span></a>)}
          </div>
        </header>
      </Reveal>
      <div className="case-study-body">
        <aside className="case-study-aside">Project notes / {project.number}</aside>
        <div>
          <Reveal>
            <section className="case-study-section"><h2>Overview</h2><MarkdownContent>{project.overview}</MarkdownContent></section>
          </Reveal>
          {project.media.length > 0 ? (
            <Reveal>
              <section aria-label="Project media" className="case-study-section">
                <h2>Project visuals</h2>
                <div style={{ display: "grid", gap: "24px" }}>
                  {project.media.map((item) => (
                    item.kind === "video" ? (
                      <a className="text-link" href={item.url} key={item.url} rel="noreferrer" target="_blank">
                        {item.caption || item.altText} ↗
                      </a>
                    ) : (
                      <figure key={item.url} style={{ margin: 0 }}>
                        {/* External media URLs are owner-managed CMS content. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img alt={item.altText} loading="lazy" src={item.url} style={{ display: "block", height: "auto", width: "100%" }} />
                        {item.caption ? <figcaption style={{ color: "var(--muted)", fontSize: "12px", marginTop: "8px" }}>{item.caption}</figcaption> : null}
                      </figure>
                    )
                  ))}
                </div>
              </section>
            </Reveal>
          ) : null}
          {project.sections.map((section, index) => (
            <Reveal delay={index * 70} key={section.heading}>
              <section className="case-study-section"><h2>{section.heading}</h2><MarkdownContent>{section.body}</MarkdownContent></section>
            </Reveal>
          ))}
          {project.currentLimitations ? (
            <Reveal><section className="limitation-note"><h2>Current status and limitations</h2><MarkdownContent>{project.currentLimitations}</MarkdownContent></section></Reveal>
          ) : null}
          <Link className="back-link" href="/#work"><span aria-hidden="true">←</span> Back to selected work</Link>
        </div>
      </div>
    </main>
  );
}
