import { Wordmark } from "@/components/brand/Wordmark";
import "./site-footer.css";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <Wordmark className="site-footer__wordmark" />

          <div className="site-footer__contact" id="contact">
            <span className="site-footer__label">Contact</span>
            <span className="site-footer__placeholder">
              [Contact email — placeholder]
            </span>
          </div>
        </div>

        <div className="site-footer__bottom">
          <nav aria-label="Footer">
            <ul className="site-footer__list">
              <li>
                <a className="site-footer__link" href="#work">
                  Work
                </a>
              </li>
              <li>
                <a className="site-footer__link" href="#about">
                  About
                </a>
              </li>
              <li>
                <a className="site-footer__link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <p className="site-footer__meta">
            <span>Accra, Ghana</span>
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} DNA-Studios</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
