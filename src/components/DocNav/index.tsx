import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import DocSidebarItems from '@theme/DocSidebarItems';
import type {PropSidebarItem} from '@docusaurus/plugin-content-docs';
import {PROJECT_ITEMS, RESOURCE_ITEMS} from '@site/src/config/navigation';

export type DocSidebarGroup = {
  label: string;
  items: PropSidebarItem[];
};

function normalize(pathname: string, baseUrl: string): string {
  let path = pathname;
  if (baseUrl && baseUrl !== '/' && path.startsWith(baseUrl)) {
    path = `/${path.slice(baseUrl.length)}`;
  }
  if (!path.startsWith('/')) {
    path = `/${path}`;
  }
  return path.replace(/\/+$/, '') || '/';
}

function isActive(current: string, target: string): boolean {
  if (target.endsWith('/')) {
    const prefix = target.replace(/\/+$/, '');
    return current === prefix || current.startsWith(`${prefix}/`);
  }
  return current === target || current.startsWith(`${target}/`);
}

/**
 * Documentation sidebar (Doop "Doc Nav Group" + "Doc Nav Item").
 *
 * The current documentation instance's sidebar is the one Docusaurus generated
 * from `sidebars.ts` (so new pages appear automatically); the project list and
 * the resources are the shared cross-instance links.
 */
export default function DocNav({sidebar}: {sidebar?: DocSidebarGroup | null}): ReactNode {
  const {pathname} = useLocation();
  const {siteConfig} = useDocusaurusContext();
  const apiUrl = useBaseUrl('/client/api/');
  const current = normalize(pathname, siteConfig.baseUrl);

  return (
    <nav aria-label="Documentation">
      {sidebar ? (
        <section className="navgroup">
          <h2>{sidebar.label}</h2>
          <ul className="menu__list docsidebar-tree">
            <DocSidebarItems items={sidebar.items} activePath={pathname} level={1} />
          </ul>
        </section>
      ) : null}
      <section className="navgroup">
        <h2>Projects</h2>
        <div className="navgroup-links">
          {PROJECT_ITEMS.map((item) => {
            const active = isActive(current, item.to);
            return (
              <Link
                key={item.to}
                className="docnav"
                data-state={active ? 'active' : 'normal'}
                aria-current={active ? 'page' : undefined}
                to={item.to}>
                {item.label}
              </Link>
            );
          })}
        </div>
      </section>
      <section className="navgroup">
        <h2>Resources</h2>
        <div className="navgroup-links">
          {RESOURCE_ITEMS.map((item) => {
            const active = isActive(current, item.to);
            const className = 'docnav';
            const state = active ? 'active' : 'normal';
            // The C++ API is a generated static page, not a Docusaurus route:
            // a full page load keeps it from being shadowed by the client-side
            // router (see src/pages/client/api/index.tsx).
            if (item.to.startsWith('/client/api')) {
              return (
                <a
                  key={item.to}
                  className={className}
                  data-state={state}
                  aria-current={active ? 'page' : undefined}
                  href={apiUrl}>
                  {item.label}
                </a>
              );
            }
            return (
              <Link
                key={item.to}
                className={className}
                data-state={state}
                aria-current={active ? 'page' : undefined}
                to={item.to}>
                {item.label}
              </Link>
            );
          })}
        </div>
      </section>
    </nav>
  );
}
