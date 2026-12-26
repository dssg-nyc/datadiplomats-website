import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCallback, useEffect, useRef, useState } from 'react';
import SectionLink from './SectionLink';
import diplomatsData from '../data/diplomats.json';
import './Header.css';

// The NYC x DSSG header's design, carrying Data Diplomats links only.

// Above this width the full nav bar fits and the hamburger is hidden.
// Kept in sync with the breakpoint in Header.css.
const DESKTOP_QUERY = '(min-width: 1281px)';

// The three tabs. An item is a route (to), a homepage section (section),
// a section on another page (to + section) or a static page (href).
const TABS = [
  {
    key: 'science',
    label: 'Data Science',
    paths: ['/research'],
    items: [
      { label: 'Research', to: '/research' },
      { label: 'Vitruvian Lab', to: '/research', section: 'vitruvian-lab' },
      { label: '2026 impact report', href: '/impact-report/2026/' },
    ],
  },
  {
    key: 'innovation',
    label: 'Social Innovation',
    paths: ['/', '/workshops', '/impact-stories'],
    items: [
      ...diplomatsData.sections.map(({ id, label }) => ({ label, section: id })),
      { label: 'AI Workshops', to: '/workshops' },
      { label: 'Impact stories & data journalism', to: '/impact-stories' },
    ],
  },
  {
    key: 'engineering',
    label: 'AI Engineering',
    paths: ['/apps'],
    items: [
      { label: 'Open-source apps', to: '/apps' },
      { label: 'Engineering volunteer work', to: '/volunteer', section: 'engineering' },
    ],
  },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const tabRefs = useRef({});
  const location = useLocation();

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  }, []);

  const isTabActive = (paths) => paths.some((path) => location.pathname === path || (path !== '/' && location.pathname.startsWith(`${path}/`)));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Any navigation dismisses the panel, including back/forward.
  useEffect(() => {
    closeMenu();
  }, [location, closeMenu]);

  // The panel covers the page, so the page behind it must not scroll.
  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, closeMenu]);

  // The tab dropdowns also open on hover (CSS); this handles click, tap and keyboard.
  useEffect(() => {
    if (!openDropdown) {
      return undefined;
    }

    const handlePointer = (event) => {
      if (!tabRefs.current[openDropdown]?.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handlePointer);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  // Widening to desktop hides the toggle — close so the scroll lock lifts with it.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);

    const handleChange = (event) => {
      if (event.matches) {
        closeMenu();
      }
    };

    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, [closeMenu]);

  return (
    <>
      <header className={`modern-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          <div className="logo-section">
            <Link to="/" className="logo-link">
              <span className="logo-sun" aria-hidden="true">
                <span className="logo-sun-disc" />
                {/* Drawn twice so the fine etched lines hold up at header size. */}
                <span className="logo-sun-etch" />
                <span className="logo-sun-etch" />
              </span>
              <span className="logo-text">
                <span className="logo-title">Data Diplomats</span>
                <span className="logo-subtitle">For Nonprofits</span>
              </span>
            </Link>
          </div>

          <button
            type="button"
            className={`nav-toggle ${isMenuOpen ? 'is-open' : ''}`}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="primary-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="nav-toggle-bar" aria-hidden="true" />
            <span className="nav-toggle-bar" aria-hidden="true" />
            <span className="nav-toggle-bar" aria-hidden="true" />
          </button>

          <nav
            id="primary-nav"
            className={`nav-menu ${isMenuOpen ? 'is-open' : ''}`}
            aria-label="Main navigation"
          >
            {TABS.map((tab) => {
              const isOpen = openDropdown === tab.key;
              return (
                <div
                  key={tab.key}
                  className={`nav-dropdown ${isOpen ? 'is-open' : ''}`}
                  ref={(node) => { tabRefs.current[tab.key] = node; }}
                >
                  <button
                    type="button"
                    className={`nav-link nav-dropdown-toggle ${isTabActive(tab.paths) ? 'active' : ''}`}
                    aria-expanded={isOpen}
                    aria-controls={`${tab.key}-menu`}
                    onClick={() => setOpenDropdown((open) => (open === tab.key ? null : tab.key))}
                  >
                    {tab.label}
                  </button>
                  <div id={`${tab.key}-menu`} className="nav-dropdown-menu">
                    {tab.items.map(({ label, to, section, href }) => {
                      const props = { className: 'nav-link nav-dropdown-link', onClick: closeMenu };
                      if (href) return <a {...props} key={label} href={href}>{label}</a>;
                      if (section) return <SectionLink {...props} key={label} page={to} section={section}>{label}</SectionLink>;
                      return <NavLink {...props} key={label} to={to}>{label}</NavLink>;
                    })}
                  </div>
                </div>
              );
            })}
            <NavLink to="/volunteer" className="nav-link" onClick={closeMenu}>
              Volunteer
            </NavLink>
            <NavLink to="/partner" className="nav-link" onClick={closeMenu}>
              Partnerships
            </NavLink>
            <a
              href="https://www.nyc-dssg.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
              onClick={closeMenu}
            >
              NYC-DSSG
            </a>
            {!location.pathname.startsWith('/give') && (
            <a
              href="https://givebutter.com/aiforgood"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link button-nav"
              onClick={closeMenu}
            >
              Donate
            </a>
            )}
          </nav>
        </div>
      </header>

      {/* Sibling of the header: .modern-header's backdrop-filter would trap a
          fixed-position child inside its own box. */}
      {isMenuOpen && (
        <div className="nav-backdrop" onClick={closeMenu} aria-hidden="true" />
      )}
    </>
  );
};

export default Header;
