import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import {PageMetadata} from '@docusaurus/theme-common';
import {useDateTimeFormat} from '@docusaurus/theme-common/internal';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import BlogAside from '@site/src/components/BlogAside';
import DocShell from '@site/src/components/DocShell';
import type {BlogPost} from '@docusaurus/plugin-content-blog';

type ArchiveProps = {
  archive: {
    blogPosts: BlogPost[];
  };
};

function postDate(post: BlogPost): Date {
  return post.metadata.date instanceof Date
    ? post.metadata.date
    : new Date(post.metadata.date);
}

function groupByYear(blogPosts: BlogPost[]): {year: string; posts: BlogPost[]}[] {
  const postsByYear = blogPosts.reduce((posts, post) => {
    const year = String(postDate(post).getUTCFullYear());
    const yearPosts = posts.get(year) ?? [];
    return posts.set(year, [post, ...yearPosts]);
  }, new Map<string, BlogPost[]>());
  return Array.from(postsByYear, ([year, posts]) => ({year, posts}));
}

/**
 * Blog archive swizzle: the stock page renders the default Infima hero, so the
 * redesigned theme replaces it with the shared documentation shell.
 */
export default function BlogArchivePage({archive}: ArchiveProps): ReactNode {
  const title = translate({
    id: 'theme.blog.archive.title',
    message: 'Archive',
    description: 'The page & hero title of the blog archive page',
  });
  const description = translate({
    id: 'theme.blog.archive.description',
    message: 'Archive',
    description: 'The page & hero description of the blog archive page',
  });
  const dateTimeFormat = useDateTimeFormat({
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });
  const years = groupByYear(archive.blogPosts);

  return (
    <>
      <PageMetadata title={title} description={description} />
      <Layout>
        <DocShell tocLabel="Browse posts">
          <main className="docmain">
            <div className="crumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/blog">Blog</Link>
              <span aria-hidden="true">/</span>
              <span>Archive</span>
            </div>
            <h1 className="doc-title">Archive</h1>
            <div className="markdown">
              {years.map(({year, posts}) => (
                <section key={year}>
                  <Heading as="h2" id={year}>
                    {year}
                  </Heading>
                  <ul>
                    {posts.map((post) => (
                      <li key={post.metadata.permalink}>
                        <Link to={post.metadata.permalink}>{post.metadata.title}</Link>
                        {' — '}
                        <span className="pagelabel">
                          {dateTimeFormat.format(postDate(post))}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </main>
          <aside id="docs-toc" className="doctoc">
            <BlogAside />
          </aside>
        </DocShell>
      </Layout>
    </>
  );
}
