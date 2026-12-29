import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { RichText } from "@/components/ui/RichText";
import { listBlogPosts, getBlogPostBySlug } from "@/lib/admin/blogs";
import { buildMetadata } from "@/lib/seo";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbList } from "@/lib/schema";
import { getSite } from "@/lib/admin/site";
import { absoluteUrl } from "@/lib/utils";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  const all = await listBlogPosts();
  return all.filter((p) => p.published).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post || !post.published) return {};
  return buildMetadata({
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post || !post.published) notFound();

  const site = await getSite();
  const all = await listBlogPosts();
  const others = all.filter((p) => p.published && p.slug !== post.slug).slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: absoluteUrl(site.url, `/blog/${post.slug}`),
  };

  return (
    <>
      <Section surface="white" className="pt-8 pb-10 md:pt-12 md:pb-12">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Blog", href: "/blog" },
              { name: post.title, href: `/blog/${post.slug}` },
            ]}
          />
          <div className="mt-5 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {post.date} · {post.readingMinutes} min read · {post.author}
            </p>
            <h1 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight">{post.title}</h1>
            <p className="mt-3 text-base md:text-lg leading-relaxed text-ink-soft">{post.excerpt}</p>
          </div>

          {post.image && (
            <div className="relative mt-8 aspect-[16/9] w-full max-w-3xl overflow-hidden rounded-2xl border border-line bg-surface">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
                priority
                unoptimized={!post.image.startsWith("https://pub-0e1879e89f994157b46dba1da3153292.r2.dev/") || post.image.includes("?")}
              />
            </div>
          )}
        </Container>
      </Section>

      <Section surface="white" className="pt-0 md:pt-0 lg:pt-0">
        <Container className="max-w-3xl">
          <article>
            <RichText
              html={
                post.body && !/<h[12]\b/i.test(post.body)
                  ? post.body.replace(/<(\/?)h3(?=[\s>])/gi, "<$1h2")
                  : post.body
              }
            />
            {post.slug === "printing-services-peshawar" && (
              <p className="mt-6 text-base leading-relaxed">
                Compare <Link className="font-semibold underline underline-offset-4" href="/services/printing-services-peshawar">printing services in Peshawar</Link> for cards and brochures, or see <Link className="font-semibold underline underline-offset-4" href="/services/flex-printing-peshawar">flex printing for banners and hoardings</Link>.
              </p>
            )}
          </article>
        </Container>
      </Section>

      {others.length > 0 ? (
        <Section surface="alt">
          <Container>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">More from the studio</h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-2">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="group block h-full rounded-2xl border border-line bg-bg p-6 transition-all hover:-translate-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{p.date}</p>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight">{p.title}</h3>
                    <p className="mt-2 text-sm text-ink-soft">{p.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      <FinalCTA />

      <JsonLd
        id={`blog-post-${post.slug}-jsonld`}
        data={[
          articleSchema,
          breadcrumbList([
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: post.title, href: `/blog/${post.slug}` },
          ]),
        ]}
      />
    </>
  );
}

export const dynamicParams = false;
