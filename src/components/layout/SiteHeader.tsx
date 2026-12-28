import { Wordmark } from "@/components/brand/Wordmark";
import "./site-header.css";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="site-header__skip" href="#main-content">
        Skip to content
      </a>
      <div className="site-header__inner">
        <a className="site-header__brand" href="/" aria-label="DNA-Studios — home">
          <Wordmark className="site-header__wordmark" />
        </a>

        <div className="site-header__right">
          <span className="site-header__location">Accra, Ghana</span>
          <nav className="site-header__nav" aria-label="Primary">
            <ul className="site-header__list">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a className="site-header__link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
