export function SiteFooter({
  name = "Olexxee",
  githubUrl = "https://github.com/Olexxee",
}: {
  name?: string;
  githubUrl?: string;
}) {
  return (
    <footer className="site-footer">
      <div>
        <span className="footer-name">{name}</span>
        <span className="footer-note">Built with care and reviewed with evidence.</span>
      </div>
      <a href={githubUrl} rel="noreferrer" target="_blank">GitHub <span aria-hidden="true">↗</span></a>
      <span className="footer-year">© {new Date().getFullYear()}</span>
    </footer>
  );
}
