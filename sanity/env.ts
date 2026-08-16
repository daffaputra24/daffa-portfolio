export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-08-16";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder";

export const useCdn = false;

if (process.env.NODE_ENV === "development" && projectId === "placeholder") {
  console.warn(
    "[Sanity] NEXT_PUBLIC_SANITY_PROJECT_ID is not set. Blog will use mock data and Studio will not work until you configure it."
  );
}
