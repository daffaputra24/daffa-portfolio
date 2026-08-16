import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/scroll-reveal";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { Post, mockPosts } from "@/lib/blog-mocks";

const postsQuery = `*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  slug,
  excerpt,
  coverImage,
  publishedAt,
  tags
}`;

export const revalidate = 60;

async function getPosts(): Promise<Post[]> {
  try {
    const posts = await client.fetch<Post[]>(
      postsQuery,
      {},
      { next: { revalidate: 60, tags: ["posts"] } }
    );
    return posts.length > 0 ? posts : mockPosts;
  } catch {
    return mockPosts;
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted/20">
        <section className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-widest text-accent-blue">
                Blog
              </span>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Notes on design, systems, and craft.
              </h1>
              <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                Thoughts from real projects — landing pages, dashboards, design
                systems, and the messy middle between brief and shipped UI.
              </p>
            </ScrollReveal>

            <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.1}>
              {posts.map((post) => (
                <StaggerItem key={post._id}>
                  <Link
                    href={`/blog/${post.slug.current}`}
                    className="group block h-full overflow-hidden rounded-[2rem] bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                      {post.coverImage ? (
                        <Image
                          src={urlFor(post.coverImage).width(600).height(375).url()}
                          alt={post.coverImage.alt || post.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-gradient-to-br from-accent-blue/10 to-muted text-accent-blue">
                          <span className="text-4xl font-bold">{post.title.charAt(0)}</span>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex flex-wrap gap-2">
                        {post.tags?.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h2 className="mt-3 text-lg font-bold leading-tight text-foreground group-hover:text-accent-blue transition-colors">
                        {post.title}
                      </h2>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                      </p>
                      <p className="mt-4 text-xs font-medium text-muted-foreground">
                        {formatDate(post.publishedAt)}
                      </p>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      </main>
    </>
  );
}
