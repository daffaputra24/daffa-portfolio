import { createClient } from "@sanity/client";

const UNSPLASH_ACCESS_KEY = "6k41Bo-DMPCa8qYSWjxIis-5m5avVV8-lrqq-8G-nsI";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-08-16";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local");
  process.exit(1);
}

if (!token) {
  console.error("Missing SANITY_API_WRITE_TOKEN in .env.local");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false,
});

const FALLBACK_QUERIES = ["ui design", "ux design", "web design", "minimal design", "technology"];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function makeQuery(post) {
  // Prefer a concise query from the title or tags
  const fromTitle = post.title
    .replace(/[:–—]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (fromTitle.length <= 80) return fromTitle;
  if (post.tags?.length) return post.tags.slice(0, 2).join(" ");
  return FALLBACK_QUERIES[0];
}

async function searchUnsplash(query) {
  const url = new URL("https://api.unsplash.com/search/photos");
  url.searchParams.set("query", query);
  url.searchParams.set("per_page", "1");
  url.searchParams.set("orientation", "landscape");

  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
      "Accept-Version": "v1",
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Unsplash ${res.status}: ${text}`);
  }

  const data = await res.json();
  return data.results?.[0] ?? null;
}

async function findPhoto(post) {
  const primaryQuery = makeQuery(post);
  let photo = await searchUnsplash(primaryQuery);

  if (!photo && post.tags?.length) {
    for (const tag of post.tags) {
      photo = await searchUnsplash(tag);
      if (photo) break;
    }
  }

  if (!photo) {
    for (const fallback of FALLBACK_QUERIES) {
      photo = await searchUnsplash(fallback);
      if (photo) break;
    }
  }

  return photo;
}

async function downloadImage(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Image download ${res.status}`);
  const arrayBuffer = await res.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

async function main() {
  const posts = await client.fetch(`*[_type == "post" && defined(slug.current) && !defined(coverImage)]|order(publishedAt asc){ _id, title, slug, tags }`);
  console.log(`Found ${posts.length} posts\n`);

  for (const post of posts) {
    try {
      const photo = await findPhoto(post);
      if (!photo) {
        console.log(`No Unsplash image found for: ${post.title}`);
        continue;
      }

      const imageUrl = photo.urls.regular;
      const alt = photo.alt_description || post.title;
      const buffer = await downloadImage(imageUrl);

      const asset = await client.assets.upload("image", buffer, {
        filename: `${post.slug.current}.jpg`,
      });

      await client
        .patch(post._id)
        .set({
          coverImage: {
            _type: "image",
            asset: { _type: "reference", _ref: asset._id },
            alt,
          },
        })
        .commit();

      console.log(`✓ ${post.title} → ${photo.user.name} on Unsplash`);
    } catch (err) {
      console.error(`✗ ${post.title}:`, err.message);
    }
    await sleep(2000);
  }

  console.log("\nDone.");
}

main();
