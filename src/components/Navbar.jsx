import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../data/navigation';
import '../styles/navbar.css';

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef(null);
  const location = useLocation();

  const isActiveLink = (to) => {
    if (to === '/') return location.pathname === '/' && !location.hash;
    if (to === '/#custom-teamwear') {
      return location.pathname === '/' && location.hash === '#custom-teamwear';
    }
    return location.pathname === to;
  };

  // Sync native <dialog> modal drawer state with React state.
  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;

    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  // Close drawer automatically whenever route or hash changes.
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.hash]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any"> support.
  const handleDrawerClick = (event) => {
    const dialog = drawerRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    if (event.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();
    const clickedInside =
      rect.top <= event.clientY &&
      event.clientY <= rect.bottom &&
      rect.left <= event.clientX &&
      event.clientX <= rect.right;

    if (!clickedInside) {
      setDrawerOpen(false);
    }
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand-logo" aria-label="FORM ATHLETICS Home">
          <span className="brand-logo__primary">FORM</span>
          <span className="brand-logo__secondary">ATHLETICS</span>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-links__item ${
                isActiveLink(item.to) ? 'nav-links__item--active' : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link to="/contact" className="btn btn--accent site-header__cta">
            Start Your Order
          </Link>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Native top-layer modal drawer handles focus trapping, Esc, and inert backdrop */}
      <dialog
        id="mobile-nav-drawer"
        ref={drawerRef}
        className="mobile-drawer"
        closedby="any"
        aria-label="Mobile navigation"
        onClose={() => setDrawerOpen(false)}
        onClick={handleDrawerClick}
      >
        <div className="mobile-drawer__inner">
          <div className="mobile-drawer__top">
            <Link
              to="/"
              className="brand-logo"
              onClick={() => setDrawerOpen(false)}
            >
              <span className="brand-logo__primary">FORM</span>
              <span className="brand-logo__secondary">ATHLETICS</span>
            </Link>

            <button
              type="button"
              className="mobile-drawer__close"
              aria-label="Close navigation menu"
              autoFocus
              onClick={() => setDrawerOpen(false)}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav className="mobile-drawer__nav" aria-label="Mobile links">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`mobile-drawer__link ${
                  isActiveLink(item.to) ? 'mobile-drawer__link--active' : ''
                }`}
                onClick={() => setDrawerOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </nav>

          <div className="mobile-drawer__footer">
            <Link
              to="/contact"
              className="btn btn--accent"
              onClick={() => setDrawerOpen(false)}
            >
              Start Your Order
            </Link>
            <p className="mobile-drawer__note">
              Custom kits built to order for clubs, academies, and competitive squads.
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
