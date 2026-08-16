import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { Navbar } from "@/components/navbar";
import { ScrollReveal } from "@/components/scroll-reveal";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { Post, mockPosts } from "@/lib/blog-mocks";
import { ArrowLeft } from "lucide-react";

const postQuery = `*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  excerpt,
  coverImage,
  publishedAt,
  tags,
  content
}`;

export const revalidate = 60;

async function getPost(slug: string): Promise<Post | null> {
  try {
    const post = await client.fetch<Post | null>(
      postQuery,
      { slug },
      { next: { revalidate: 60, tags: ["posts"] } }
    );
    return post || mockPosts.find((p) => p.slug.current === slug) || null;
  } catch {
    return mockPosts.find((p) => p.slug.current === slug) || null;
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateStaticParams() {
  try {
    const slugs = await client.fetch<{ slug: { current: string } }[]>(
      `*[_type == "post"]{ slug }`
    );
    return slugs.map((s) => ({ slug: s.slug.current }));
  } catch {
    return mockPosts.map((p) => ({ slug: p.slug.current }));
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  return {
    title: post ? `${post.title} — Daffa Putra` : "Blog — Daffa Putra",
    description: post?.excerpt,
  };
}

const portableTextComponents = {
  block: {
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="mt-10 text-2xl font-bold text-foreground">{children}</h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="mt-8 text-xl font-bold text-foreground">{children}</h3>
    ),
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{children}</p>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="mt-6 border-l-4 border-accent-blue bg-muted/50 py-4 pl-5 pr-4 italic text-foreground">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="mt-4 list-inside list-disc space-y-2 text-muted-foreground">{children}</ul>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <ol className="mt-4 list-inside list-decimal space-y-2 text-muted-foreground">{children}</ol>
    ),
  },
  marks: {
    link: ({ value, children }: { value?: { href: string }; children?: React.ReactNode }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent-blue underline underline-offset-4 hover:no-underline"
      >
        {children}
      </a>
    ),
    code: ({ children }: { children?: React.ReactNode }) => (
      <code className="rounded bg-muted px-1.5 py-0.5 text-sm font-medium text-foreground">
        {children}
      </code>
    ),
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
  },
  types: {
    image: ({ value }: { value?: { asset?: { _ref: string }; alt?: string; caption?: string } }) => {
      if (!value?.asset?._ref) return null;
      return (
        <figure className="mt-6">
          <div className="relative aspect-video overflow-hidden rounded-2xl">
            <Image
              src={urlFor(value).width(1200).height(675).url()}
              alt={value.alt || ""}
              fill
              className="object-cover"
            />
          </div>
          {value.caption && (
            <figcaption className="mt-2 text-center text-sm text-muted-foreground">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted/20">
        <article className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft className="size-4" />
                Back to blog
              </Link>

              <header className="mt-8">
                <div className="flex flex-wrap gap-2">
                  {post.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                  {post.title}
                </h1>
                <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                  {post.excerpt}
                </p>
                <p className="mt-4 text-sm font-medium text-muted-foreground">
                  {formatDate(post.publishedAt)}
                </p>
              </header>

              {post.coverImage && (
                <div className="relative mt-10 aspect-video overflow-hidden rounded-[2rem]">
                  <Image
                    src={urlFor(post.coverImage).width(1200).height(675).url()}
                    alt={post.coverImage.alt || post.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              )}

              <div className="mt-10">
                <PortableText value={post.content} components={portableTextComponents} />
              </div>
            </ScrollReveal>
          </div>
        </article>
      </main>
    </>
  );
}
