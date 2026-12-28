import Link from "next/link";
import { ProjectRow } from "@/components/project-row";
import { Reveal } from "@/components/reveal";
import { MarkdownContent } from "@/components/markdown-content";
import { getPublicSiteProfile } from "@/modules/site-profile/site-profile.service";
import { getPublishedPortfolioProjects } from "@/modules/projects/project.service";

export const dynamic = "force-dynamic";

const approach = [
  { number: "01", title: "Model the real problem", body: "Start with the domain, its actors, constraints, and failure cases before choosing abstractions or endpoints." },
  { number: "02", title: "Make boundaries explicit", body: "Separate validation, application rules, persistence, and external integrations so behaviour remains testable and understandable." },
  { number: "03", title: "Verify what ships", body: "Use tests, deployment evidence, and clear status reporting. A successful build is not the same as an accepted user journey." }
];

const capabilities = [
  { title: "Backend systems", skills: "Node.js · Express · Python · FastAPI · REST APIs" },
  { title: "Data and persistence", skills: "PostgreSQL · Prisma · SQLAlchemy · schema design" },
  { title: "Product interfaces", skills: "React · Next.js · TypeScript · responsive UI" },
  { title: "Delivery and operations", skills: "Vercel · Render · Neon · GitHub Actions" }
];

export default async function HomePage() {
  const [profile, projects] = await Promise.all([
    getPublicSiteProfile(),
    getPublishedPortfolioProjects(),
  ]);

  return (
    <main>
      <section aria-labelledby="hero-title" className="hero">
        <Reveal>
          <div>
            <p className="eyebrow">{profile.roleTitle}</p>
            <h1 id="hero-title">{profile.headline}</h1>
            <p className="hero-copy">{profile.introduction}</p>
            <div className="hero-actions">
              <Link className="button-primary" href="#work">Explore selected work <span aria-hidden="true" className="button-arrow">↘</span></Link>
              <Link className="button-secondary" href="#contact">Get in touch</Link>
            </div>
          </div>
        </Reveal>
        <Reveal className="hero-aside" delay={120}>
          <div>
            <p className="hero-aside-title">Engineering focus</p>
            <ul className="focus-list">
              <li>Backend architecture and service design</li>
              <li>APIs, data models, and domain workflows</li>
              <li>Full-stack implementation and delivery</li>
            </ul>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="work-title" className="section" id="work">
        <Reveal>
          <div className="section-heading">
            <div className="section-index">01 / Selected work</div>
            <div>
              <h2 id="work-title">Systems built around real workflows.</h2>
              <p>A small selection of projects, with the engineering context, implementation status, and evidence behind each one.</p>
            </div>
          </div>
        </Reveal>
        {projects.length > 0 ? (
          <div className="project-list">
            {projects.map((project, index) => <Reveal delay={index * 70} key={project.slug}><ProjectRow project={project} /></Reveal>)}
          </div>
        ) : (
          <div className="project-empty-state">
            <p>Selected work is being curated. Published case studies will appear here.</p>
          </div>
        )}
      </section>

      <section aria-labelledby="approach-title" className="section" id="approach">
        <Reveal>
          <div className="section-heading">
            <div className="section-index">02 / Engineering approach</div>
            <div>
              <h2 id="approach-title">Clear models. Explicit boundaries. Verifiable outcomes.</h2>
              <p>The principles I use to reason about systems and keep implementation honest.</p>
            </div>
          </div>
        </Reveal>
        <div className="approach-grid">
          {approach.map((item, index) => (
            <Reveal delay={index * 80} key={item.number}>
              <article className="approach-item"><span className="approach-number">{item.number}</span><h3>{item.title}</h3><p>{item.body}</p></article>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="capabilities-title" className="section">
        <Reveal>
          <div className="section-heading">
            <div className="section-index">03 / Technical strengths</div>
            <div>
              <h2 id="capabilities-title">Tools chosen to solve the problem.</h2>
              <p>Technologies are grouped by the work they support, not by logo count.</p>
            </div>
          </div>
        </Reveal>
        <div className="capability-list">
          {capabilities.map((item, index) => (
            <Reveal delay={index * 60} key={item.title}>
              <div className="capability-row"><h3>{item.title}</h3><p>{item.skills}</p></div>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="about-title" className="section" id="about">
        <Reveal>
          <div className="about-layout">
            <div className="section-index">04 / About</div>
            <div>
              <h2 className="section-heading-title" id="about-title">Engineering beyond the happy path.</h2>
              <MarkdownContent>{profile.aboutMarkdown}</MarkdownContent>
            </div>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="contact-title" className="section" id="contact">
        <Reveal>
          <div className="contact-panel">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 id="contact-title">Have a problem worth solving?</h2>
              <p>Explore the source, review the case studies, or reach out directly.</p>
            </div>
            <div className="contact-actions">
              {profile.contactEmail ? (
                <a className="button-primary" href={"mailto:" + profile.contactEmail}>Email me <span aria-hidden="true" className="button-arrow">↗</span></a>
              ) : (
                <a className="button-primary" href={profile.githubUrl} rel="noreferrer" target="_blank">Connect on GitHub <span aria-hidden="true" className="button-arrow">↗</span></a>
              )}
              {profile.resumeUrl ? <a className="text-link" href={profile.resumeUrl} rel="noreferrer" target="_blank">View resume ↗</a> : null}
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
