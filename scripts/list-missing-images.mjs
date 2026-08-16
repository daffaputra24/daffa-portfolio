import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-08-16",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

const posts = await client.fetch(`*[_type == "post" && defined(slug.current) && !defined(coverImage)]|order(publishedAt asc){ title }`);
console.log(JSON.stringify(posts.map((p) => p.title), null, 2));
