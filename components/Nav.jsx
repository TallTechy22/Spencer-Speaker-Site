const links = [
  { href: "#about", label: "About" },
  { href: "#topics", label: "Topics" },
  { href: "#experience", label: "Experience" },
  { href: "#audiences", label: "Audiences" },
  { href: "#book", label: "Book" }
];

export default function Nav() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a href="#top" className="brand">
          Spencer Cline
        </a>
        <nav aria-label="Primary" className="nav-links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
