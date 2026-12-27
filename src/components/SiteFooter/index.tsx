import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {FOOTER_COLUMNS, isExternal} from '@site/src/config/navigation';

/**
 * Shared project footer (Doop "Footer" component): brand block plus the Docs
 * and Project link columns. No generic site copyright line.
 */
export default function SiteFooter(): ReactNode {
  const logoUrl = useBaseUrl('/img/favicon.svg');
  const homeUrl = useBaseUrl('/');

  return (
    <footer className="site-footer">
      <div className="footerlinks">
        <div className="footer-brand-block">
          <a className="footer-brand" href={homeUrl}>
            <img src={logoUrl} width={32} height={32} alt="" />
            OpenMT2
          </a>
          <p className="footer-tagline">
            Documentation, guides and reference material.
          </p>
        </div>
        {FOOTER_COLUMNS.map((column) => (
          <div className="footer-col" key={column.label}>
            <strong>{column.label}</strong>
            {column.items.map((item) =>
              isExternal(item.to) ? (
                <a
                  className="navlink"
                  href={item.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={item.to}>
                  {item.label}
                </a>
              ) : (
                <Link className="navlink" to={item.to} key={item.to}>
                  {item.label}
                </Link>
              ),
            )}
          </div>
        ))}
      </div>
    </footer>
  );
}
