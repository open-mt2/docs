import type {ReactNode} from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import DocItemContent from '@theme/DocItem/Content';
import DocItemFooter from '@theme/DocItem/Footer';
import DocItemPaginator from '@theme/DocItem/Paginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import ContentVisibility from '@theme/ContentVisibility';
import TOC from '@theme/TOC';

/**
 * Documentation article swizzle: renders the reading column and the table of
 * contents as the two grid children of the documentation shell (DocRoot/Layout).
 */
export default function DocItemLayout({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  const {frontMatter, metadata, toc} = useDoc();
  const hasToc = !frontMatter.hide_table_of_contents && toc.length > 0;

  return (
    <>
      <main className="docmain">
        <ContentVisibility metadata={metadata} />
        <DocVersionBanner />
        <DocBreadcrumbs />
        <DocVersionBadge />
        <DocItemContent>{children}</DocItemContent>
        <DocItemFooter />
        <DocItemPaginator />
      </main>
      <aside id="docs-toc" className="doctoc" data-empty={hasToc ? undefined : "true"}>
        <strong>On this page</strong>
        <div>
          {hasToc ? (
            <TOC
              toc={toc}
              minHeadingLevel={frontMatter.toc_min_heading_level}
              maxHeadingLevel={frontMatter.toc_max_heading_level}
            />
          ) : null}
        </div>
      </aside>
    </>
  );
}
