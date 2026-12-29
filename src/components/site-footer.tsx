type FooterSocialLink = { label: string; url: string };

export function SiteFooter({
  name = "Olexxee",
  socialLinks = [{ label: "GitHub", url: "https://github.com/Olexxee" }],
}: {
  name?: string;
  socialLinks?: FooterSocialLink[];
}) {
  return (
    <footer className="site-footer">
      <div>
        <span className="footer-name">{name}</span>
        <span className="footer-note">Built with care and reviewed with evidence.</span>
      </div>
      <nav aria-label="Social links" style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}>
        {socialLinks.map((link) => (
          <a href={link.url} key={link.label} rel="noreferrer" target="_blank">
            {link.label} <span aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>
      <span className="footer-year">© {new Date().getFullYear()}</span>
    </footer>
  );
}
