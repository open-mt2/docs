import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import BlogAside from '@site/src/components/BlogAside';
import DocShell from '@site/src/components/DocShell';

type Props = {
  toc?: ReactNode;
  children: ReactNode;
  title?: string;
  description?: string;
};

/**
 * Blog swizzle: blog index, tags, authors and article pages use the same
 * documentation shell as the docs (Doop "Documentation Layout" + "Blog Entry").
 */
export default function BlogLayout({toc, children, ...layoutProps}: Props): ReactNode {
  const {pathname} = useLocation();
  const {siteConfig} = useDocusaurusContext();

  const base = siteConfig.baseUrl.replace(/\/+$/, '');
  const path = (base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname)
    .replace(/\/+$/, '') || '/';
  const isBlogRoot = path === '/blog';

  return (
    <Layout {...layoutProps}>
      <DocShell tocLabel={toc ? 'On this page' : 'Browse posts'}>
        <main className="docmain">
          <div className="crumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Blog</span>
          </div>
          {isBlogRoot && <h1 className="doc-title">Blog</h1>}
          {children}
        </main>
        <aside id="docs-toc" className="doctoc">
          <BlogAside toc={toc} />
        </aside>
      </DocShell>
    </Layout>
  );
}
