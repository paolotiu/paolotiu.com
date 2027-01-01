import { Link, createFileRoute, notFound } from '@tanstack/react-router';
import { allPosts } from 'content-collections';
import hljsCss from 'highlight.js/styles/github-dark.css?url';
import Markdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import { restorePostContent } from '~/utils/post-content';
import { SITE_URL, seo } from '~/utils/seo';

type CodeNode = { type: string; lang?: string | null; data?: Record<string, unknown>; children?: CodeNode[] };

// Code fences in the posts carry extras after the language, e.g. ```ts:jotai.ts or ```ts{10}.
// Keep only the language so highlighting works, and pass the file name on to the <pre>.
function remarkCodeMeta() {
  const visit = (node: CodeNode) => {
    if (node.type === 'code' && node.lang) {
      const [, lang, filename] = node.lang.match(/^([^:{]*)(?::([^{]+))?/) ?? [];
      node.lang = lang || null;
      if (filename) node.data = { hProperties: { dataFilename: filename } };
    }
    node.children?.forEach(visit);
  };
  return visit;
}

// Dates are stored as Y-M-D, sometimes without zero padding ('2021-08-9').
const formatDate = (date: string) => {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const Route = createFileRoute('/blog/$slug')({
  // Run the loader on the server so an unknown slug returns a 404 status.
  ssr: true,
  loader: ({ params: { slug } }) => {
    const post = allPosts.find((post) => post._meta.path === slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData: post }) =>
    post
      ? {
          meta: seo({
            title: `${post.title} | Paolo Tiu`,
            description: post.summary,
            image: post.image && SITE_URL + post.image,
          }),
          links: [
            { rel: 'canonical', href: `${SITE_URL}/blog/${post._meta.path}` },
            { rel: 'stylesheet', href: hljsCss },
          ],
        }
      : {},
  component: PostComponent,
});

function PostComponent() {
  const post = Route.useLoaderData();

  return (
    <article className="section relative z-10 pt-10 pb-20">
      <Link to="/" className="text-sm font-light hover:text-accent transition-colors">
        ← Home
      </Link>
      <header className="mt-8 mb-10">
        <h1 className="font-light text-4xl">{post.title}</h1>
        <time
          dateTime={post.publishedAt}
          className="block mt-3 font-light text-black-muted dark:text-white-muted"
        >
          {formatDate(post.publishedAt)}
        </time>
      </header>
      <div className="prose dark:prose-invert max-w-none prose-headings:font-light prose-a:text-accent prose-img:rounded-xs prose-pre:bg-[#0d1117] prose-code:before:content-none prose-code:after:content-none">
        <Markdown
          remarkPlugins={[remarkGfm, remarkCodeMeta]}
          rehypePlugins={[rehypeHighlight]}
          components={{
            pre: ({ node, children, ...props }) => {
              const filename = (node?.children[0] as { properties?: Record<string, unknown> })
                ?.properties?.dataFilename;
              const pre = <pre {...props}>{children}</pre>;
              if (typeof filename !== 'string') return pre;
              return (
                <figure>
                  <figcaption className="font-mono text-xs">{filename}</figcaption>
                  {pre}
                </figure>
              );
            },
          }}
        >
          {restorePostContent(post.content)}
        </Markdown>
      </div>
    </article>
  );
}
