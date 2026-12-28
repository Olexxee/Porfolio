import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <span className="footer-name">{site.name}</span>
        <span className="footer-note">Built with care and reviewed with evidence.</span>
      </div>
      <a href={site.githubUrl} rel="noreferrer" target="_blank">GitHub <span aria-hidden="true">↗</span></a>
      <span className="footer-year">© {new Date().getFullYear()}</span>
    </footer>
  );
}
