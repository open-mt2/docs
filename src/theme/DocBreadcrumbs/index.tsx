import type {ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import Link from '@docusaurus/Link';
import {
  useActivePlugin,
  useSidebarBreadcrumbs,
} from '@docusaurus/plugin-content-docs/client';
import DocBreadcrumbsStructuredData from '@theme/DocBreadcrumbs/StructuredData';
import {PROJECT_LABELS} from '@site/src/config/navigation';

const GUIDE_LABEL = 'Guide';

/**
 * Breadcrumbs rendered as the Doop `.crumb` trail: Home / Section / ancestors.
 * Project documentation instances show their project name as the section.
 */
export default function DocBreadcrumbs(): ReactNode {
  const breadcrumbs = useSidebarBreadcrumbs();
  const activePlugin = useActivePlugin();

  if (!breadcrumbs) {
    return null;
  }

  const pluginId = activePlugin?.pluginId ?? 'default';
  const section = pluginId === 'default' ? GUIDE_LABEL : PROJECT_LABELS[pluginId];

  // Ancestors only: the last breadcrumb is the current page, whose title is
  // rendered as the heading directly below.
  const ancestors = breadcrumbs.slice(0, -1).filter((item) => item.label !== section);

  return (
    <>
      <DocBreadcrumbsStructuredData breadcrumbs={breadcrumbs} />
      <nav
        className="crumb"
        aria-label={translate({
          id: 'theme.docs.breadcrumbs.navAriaLabel',
          message: 'Breadcrumbs',
          description: 'The ARIA label for the breadcrumbs',
        })}>
        <Link to="/">Home</Link>
        {section && (
          <>
            <span aria-hidden="true">/</span>
            <span>{section}</span>
          </>
        )}
        {ancestors.map((item, idx) => (
          <span key={idx} style={{display: 'contents'}}>
            <span aria-hidden="true">/</span>
            {item.href ? <Link to={item.href}>{item.label}</Link> : <span>{item.label}</span>}
          </span>
        ))}
      </nav>
    </>
  );
}
