import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {BLOG_NAV_ITEMS} from '@site/src/config/navigation';

/**
 * Right-hand column shared by the blog index and article pages and the blog
 * archive: the article table of contents when there is one, otherwise the
 * blog section links.
 */
export default function BlogAside({toc}: {toc?: ReactNode}): ReactNode {
  if (toc) {
    return (
      <>
        <strong>On this page</strong>
        <div>{toc}</div>
      </>
    );
  }
  return (
    <>
      <strong>Browse posts</strong>
      <div>
        {BLOG_NAV_ITEMS.map((item) => (
          <Link key={item.to} className="toclink" to={item.to}>
            {item.label}
          </Link>
        ))}
      </div>
    </>
  );
}
