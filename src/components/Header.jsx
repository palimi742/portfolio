const links = [
  { href: "#work", label: "Chart / Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact ↗", bearing: "Contact" },
];

export default function Header({ night, onToggleTheme, onNavigate }) {
  return (
    <header className="nav wrap">
      <a className="brand" href="#" aria-label="palomo. — back to top">
        {[..."palomo"].map((letter, index) => (
          <span
            key={index}
            className="brand-letter"
            style={{ "--letter": index }}
            aria-hidden="true"
          >
            {letter}
          </span>
        ))}
        <span className="brand-dot" aria-hidden="true">
          .
        </span>
      </a>
      <nav aria-label="Main navigation">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => onNavigate(link.bearing ?? link.label)}
          >
            {link.label}
          </a>
        ))}
        <button
          className="theme-toggle"
          id="theme-toggle"
          aria-pressed={night}
          aria-label="Toggle after hours theme"
          onClick={onToggleTheme}
        >
          {night ? "☀" : "☾"}
        </button>
      </nav>
    </header>
  );
}
