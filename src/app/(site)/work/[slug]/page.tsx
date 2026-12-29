import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/reveal";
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
          <div className="case-study-meta">
            <span>Status: {project.status}</span>
            <span>{project.technologies.slice(0, 4).join(" · ")}</span>
          </div>
          {project.links.length > 0 ? (
            <div className="case-study-links">
              {project.links.map((link) => (
                <a className="text-link" href={link.href} key={link.href} rel="noreferrer" target="_blank">
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          ) : null}
        </header>
      </Reveal>
      <div className="case-study-body">
        <aside className="case-study-aside">Project / {project.number}</aside>
        <div>
          {project.media.length > 0 ? (
            <Reveal>
              <section aria-label="Product preview" className="case-study-section">
                <h2>Product preview</h2>
                <div style={{ display: "grid", gap: "24px" }}>
                  {project.media.map((item) => (
                    item.kind === "video" ? (
                      <a className="text-link" href={item.url} key={item.url} rel="noreferrer" target="_blank">
                        {item.caption || item.altText} ↗
                      </a>
                    ) : (
                      <figure key={item.url} style={{ margin: 0 }}>
                        {/* Media URLs are owner-managed CMS content and require publication approval. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img alt={item.altText} loading="lazy" src={item.url} style={{ display: "block", height: "auto", width: "100%" }} />
                        {item.caption ? <figcaption style={{ color: "var(--muted)", fontSize: "12px", marginTop: "8px" }}>{item.caption}</figcaption> : null}
                      </figure>
                    )
                  ))}
                </div>
              </section>
            </Reveal>
          ) : (
            <p className="case-study-section">A product preview is not available yet.</p>
          )}
          <Link className="back-link" href="/#work"><span aria-hidden="true">←</span> Back to selected work</Link>
        </div>
      </div>
    </main>
  );
}
