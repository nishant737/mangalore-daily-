import type { MetadataRoute } from "next";
import { getAllNews, sections } from "@/lib/news";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllNews();
  const latest = posts[0] ? new Date(posts[0].date) : new Date();

  return [
    { url: absoluteUrl("/"), lastModified: latest, changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/blog"), lastModified: latest, changeFrequency: "daily", priority: 0.9 },
    ...sections.map((section) => ({
      url: absoluteUrl(`/category/${section.slug}`),
      lastModified: latest,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    { url: absoluteUrl("/gallery"), changeFrequency: "monthly", priority: 0.4 },
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.date),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
