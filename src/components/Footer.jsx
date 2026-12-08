import { Link } from 'react-router-dom';
import { PLACEHOLDER_CONTACT } from '../data/navigation';
import '../styles/footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" className="brand-logo" aria-label="FORM ATHLETICS Home">
              <span className="brand-logo__primary">FORM</span>
              <span className="brand-logo__secondary">ATHLETICS</span>
            </Link>
            <p>
              Performance-driven custom teamwear engineered for football, basketball,
              cricket, and structured squad training.
            </p>
            <span className="site-footer__placeholder-tag">
              Fictional Brand Portfolio Concept
            </span>
          </div>

          <div>
            <h2 className="site-footer__heading">Navigation</h2>
            <ul className="site-footer__list">
              <li>
                <Link to="/" className="site-footer__link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="site-footer__link">
                  Shop Collection
                </Link>
              </li>
              <li>
                <Link to="/#custom-teamwear" className="site-footer__link">
                  Custom Teamwear
                </Link>
              </li>
              <li>
                <Link to="/about" className="site-footer__link">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="site-footer__link">
                  Start Your Order
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="site-footer__heading">Categories</h2>
            <ul className="site-footer__list">
              <li>
                <Link to="/shop?category=Football" className="site-footer__link">
                  Football Kits
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Basketball" className="site-footer__link">
                  Basketball Uniforms
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Cricket" className="site-footer__link">
                  Cricket Jerseys
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Training" className="site-footer__link">
                  Training &amp; Track Pants
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Accessories" className="site-footer__link">
                  Caps &amp; Team Bags
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="site-footer__heading">Contact (Placeholder)</h2>
            <ul className="site-footer__list">
              <li className="site-footer__contact-item">{PLACEHOLDER_CONTACT.email}</li>
              <li className="site-footer__contact-item">{PLACEHOLDER_CONTACT.phone}</li>
              <li className="site-footer__contact-item">{PLACEHOLDER_CONTACT.address}</li>
              <li className="site-footer__contact-item">{PLACEHOLDER_CONTACT.hours}</li>
            </ul>

            <div className="site-footer__socials" aria-label="Placeholder social links">
              <a
                href="#social-instagram"
                onClick={(e) => e.preventDefault()}
                className="site-footer__social-pill"
                title="Placeholder social profile"
              >
                Instagram (Demo)
              </a>
              <a
                href="#social-youtube"
                onClick={(e) => e.preventDefault()}
                className="site-footer__social-pill"
                title="Placeholder social profile"
              >
                YouTube (Demo)
              </a>
              <a
                href="#social-linkedin"
                onClick={(e) => e.preventDefault()}
                className="site-footer__social-pill"
                title="Placeholder social profile"
              >
                LinkedIn (Demo)
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>&copy; {currentYear} FORM ATHLETICS. Fictional custom teamwear showcase.</p>
          <p>Contact details &amp; social links shown are placeholders for demonstration.</p>
        </div>
      </div>
    </footer>
  );
}
