import type { MetadataRoute } from "next";
import { getLocalInfoData } from "@/lib/local-info";
import { getAllPosts } from "@/lib/posts";

export const dynamic = "force-static";

const SITE_URL = "https://my-local-info-a8e.pages.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const localInfo = getLocalInfoData();
  const posts = getAllPosts();
  const latestPostDate = posts[0]?.date;

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      ...(localInfo.lastUpdated ? { lastModified: localInfo.lastUpdated } : {}),
    },
    {
      url: `${SITE_URL}/blog/`,
      ...(latestPostDate || localInfo.lastUpdated
        ? { lastModified: latestPostDate || localInfo.lastUpdated }
        : {}),
    },
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${encodeURIComponent(post.slug)}/`,
      ...(post.date ? { lastModified: post.date } : {}),
    })),
  ];

  return entries;
}
