import Link from "next/link";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Approach", href: "/#approach" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader({ name = "Olexxee" }: { name?: string }) {
  return (
    <header className="site-header">
      <Link aria-label={name + ", home"} className="wordmark" href="/">
        <span className="wordmark-name">{name}</span>
        <span className="wordmark-divider">/</span>
        <span className="wordmark-caption">Engineering</span>
      </Link>
      <nav aria-label="Primary navigation" className="desktop-navigation">
        {navigation.map((item) => (
          <Link className="navigation-link" href={item.href} key={item.label}>{item.label}</Link>
        ))}
      </nav>
      <details className="mobile-navigation">
        <summary aria-label="Open navigation">
          <span>Menu</span><span aria-hidden="true" className="menu-mark">+</span>
        </summary>
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => <Link href={item.href} key={item.label}>{item.label}</Link>)}
        </nav>
      </details>
    </header>
  );
}
