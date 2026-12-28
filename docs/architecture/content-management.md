# Portfolio content management architecture

**Status:** Implemented on the preview branch; authentication configuration and end-to-end owner access remain pending.

## Application boundary

The public portfolio and its private content manager are one Next.js application. There is no separate Express API service.

Public reads are performed by server-side modules. Admin writes go through authenticated route handlers, Zod validation, controller functions, service rules, and repository/database operations. Client components call the admin API; they never access Prisma directly.

## Content model

- Project: identity, slug, summary, overview, role, status, featured ordering, publication state, and current limitations.
- ProjectSection: ordered Markdown sections for a case study.
- Technology and ProjectTechnology: normalized technology tags.
- ProjectLink: typed source, deployment, documentation, or external evidence.
- ProjectMedia: image, video, or diagram URL with required alternative text.
- SiteProfile: public name, professional title, hero headline, introduction, about content, contact email, and resume URL.
- SocialLink: ordered external profile links with visibility control.
- User, Session, Account, Verification: Better Auth persistence.

Project updates replace nested sections, technology links, project links, and media inside a database transaction. Archiving is a soft operation that also unpublishes the project.

## API surface

Owner-only routes:
- GET and POST /api/admin/projects
- GET, PATCH, and DELETE /api/admin/projects/[id]
- GET and PATCH /api/admin/profile

Public data:
- Home page queries only projects where isPublished is true and archivedAt is null.
- Case-study routes return not-found for unpublished or archived projects.
- Sitemap entries are derived from published project records.

## Publication safeguards

- Planned projects cannot be published.
- A published project must have at least one source repository or deployment link.
- In-progress and experimental projects must disclose current limitations.
- Project status is separate from deployment state.
- A READY deployment is not treated as proof of end-to-end workflow acceptance.
- Input is validated server-side; project and profile schemas reject unexpected fields and unsafe URL protocols.

## Authentication and authorization

Better Auth is configured for GitHub OAuth only. Email/password authentication and public registration are disabled. The OAuth user-validation hook checks the immutable GitHub numeric account ID against ADMIN_GITHUB_ID. The server also verifies the persisted GitHub account ID before allowing admin page or API access.

The code is present, but the preview signing secret and GitHub OAuth client credentials have not yet been configured. Until then, admin APIs return AUTH_NOT_CONFIGURED and the login page displays setup instructions.

## Database and deployment

- PostgreSQL is hosted on Neon.
- The preview application uses the Neon pooled runtime connection with a separate portfolio_app role.
- portfolio_app has CONNECT, public-schema USAGE, and table DML permissions; it has no superuser, role-creation, database-creation, bypass-RLS, or schema CREATE privileges.
- Prisma migrations use a separate direct migration connection.
- The preview build applies migrations only when VERCEL_ENV is preview and VERCEL_GIT_COMMIT_REF is chore/portfolio-foundation.
- The preview seed runs after migration, creates initial profile and project records only when missing, and never overwrites owner edits.
- The production branch is not migrated or seeded by this preview-only workflow. Production migrations require a separate reviewed release procedure.

## Current limitations

- Authentication is not yet enabled because the OAuth credentials and signing secret are pending.
- Media records accept external URLs; direct image uploads through Vercel Blob are not implemented.
- Cache invalidation after publication changes still needs explicit verification.
- Profile and project editor workflows need browser-level acceptance after owner login is configured.
