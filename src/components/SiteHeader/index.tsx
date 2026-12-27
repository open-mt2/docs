import {useEffect, useRef, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {
  GITHUB_URL,
  PROJECT_ITEMS,
  isExternal,
} from '@site/src/config/navigation';

function NavLink({label, to}: {label: string; to: string}): ReactNode {
  return isExternal(to) ? (
    <a className="navlink" href={to} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  ) : (
    <Link className="navlink" to={to}>
      {label}
    </Link>
  );
}

/**
 * Shared project header (Doop "Header" component).
 *
 * Desktop: brand, nav links, Projects disclosure, GitHub action.
 * Mobile (≤720px): a Menu button toggling the same navigation below the bar.
 * The menu closes on route change and on Escape.
 */
export default function SiteHeader(): ReactNode {
  const [open, setOpen] = useState(false);
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const location = useLocation();
  const logoUrl = useBaseUrl('/img/favicon.svg');
  const homeUrl = useBaseUrl('/');

  useEffect(() => {
    setOpen(false);
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return;
      }
      setOpen(false);
      if (detailsRef.current) {
        detailsRef.current.open = false;
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      const details = detailsRef.current;
      if (
        details?.open &&
        event.target instanceof Node &&
        !details.contains(event.target)
      ) {
        details.open = false;
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  return (
    <header className="site-header navbar">
      <div className="header-inner">
        <a className="header-brand" href={homeUrl}>
          <img src={logoUrl} alt="" width={32} height={32} />
          OpenMT2
        </a>
        <button
          type="button"
          className="header-menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}>
          <span>Menu</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
        <div id="site-nav" className="headernav" data-open={open}>
          <nav className="headlinks" aria-label="Main">
            <NavLink label="Docs" to="/guide/intro" />
            <details className="projectmenu" ref={detailsRef}>
              <summary>
                Projects
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  aria-hidden="true">
                  <path d="m3 4 3 3 3-3" />
                </svg>
              </summary>
              <div className="menu">
                {PROJECT_ITEMS.map((item) => (
                  <NavLink key={item.to} label={item.label} to={item.to} />
                ))}
              </div>
            </details>
            <NavLink label="Roadmap" to="/guide/roadmap" />
          </nav>
          <a
            className="btn"
            href={GITHUB_URL}
            data-tone="outline"
            target="_blank"
            rel="noopener noreferrer">
            <span>GitHub</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
