import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import PostCard, { CategoryBadge, PostMeta } from "@/components/PostCard";
import { getAllNews, getNewsBySlug, getSection, news } from "@/lib/news";
import { absoluteUrl, jsonLd, siteName } from "@/lib/site";

export function generateStaticParams() {
  return news.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getNewsBySlug(slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.summary,
    keywords: [post.category, "Mangalore news", ...(post.keywords ?? [])],
    authors: [{ name: post.author }],
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      authors: [post.author],
      section: post.category,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary },
  };
}

export default async function NewsPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = getNewsBySlug(slug);
  if (!post) notFound();

  const more = getAllNews()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const url = absoluteUrl(`/blog/${post.slug}`);
  const section = getSection(post.category.toLowerCase());
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.summary,
      datePublished: post.date,
      dateModified: post.date,
      articleSection: post.category,
      keywords: [post.category, ...(post.keywords ?? [])].join(", "),
      wordCount: post.body.trim().split(/\s+/).length,
      inLanguage: "en-IN",
      mainEntityOfPage: url,
      url,
      author: { "@type": "Organization", name: post.author, url: absoluteUrl("/") },
      publisher: { "@id": absoluteUrl("/#organization"), name: siteName },
      isBasedOn: post.sources?.map((s) => s.url),
      citation: post.sources?.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        section
          ? { "@type": "ListItem", position: 2, name: section.name, item: absoluteUrl(`/category/${section.slug}`) }
          : { "@type": "ListItem", position: 2, name: "News", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
    ...(post.faq && post.faq.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faq.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          },
        ]
      : []),
  ];

  return (
    <main className="w-full">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <Container className="pb-16 pt-32 sm:pt-36">
        <Link
          href="/blog"
          className="text-sm font-medium text-accent hover:text-accent-strong"
        >
          ← All news
        </Link>

        <article className="mt-8 max-w-3xl">
          <CategoryBadge category={post.category} />
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-xl leading-8 text-muted">{post.summary}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-line py-4">
            <span className="font-medium text-foreground">{post.author}</span>
            <span aria-hidden className="hidden text-subtle sm:inline">
              ·
            </span>
            <PostMeta post={post} />
          </div>

          <div className="mt-10 space-y-6 text-lg leading-8 text-foreground/90 sm:text-xl sm:leading-9">
            {post.body.split(/\n\s*\n/).map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {post.faq && post.faq.length > 0 && (
            <section className="mt-12 border-t border-line pt-8">
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                Questions and answers
              </h2>
              <dl className="mt-6 space-y-6">
                {post.faq.map((f) => (
                  <div key={f.question}>
                    <dt className="text-lg font-semibold text-foreground">{f.question}</dt>
                    <dd className="mt-2 text-lg leading-8 text-foreground/90">{f.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {post.sources && post.sources.length > 0 && (
            <aside className="mt-12 border-t border-line pt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-subtle">
                Sources
              </h2>
              <ul className="mt-4 space-y-2">
                {post.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent underline-offset-4 hover:text-accent-strong hover:underline"
                    >
                      {source.title} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </article>

        {more.length > 0 && (
          <section className="mt-20 border-t border-line pt-10">
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              More stories
            </h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </Container>
    </main>
  );
}
