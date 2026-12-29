import { getAllNews, sections } from "@/lib/news";
import { absoluteUrl, siteDescription, siteName } from "@/lib/site";

// A plain-text guide to the site for AI assistants (llms.txt).
export const dynamic = "force-static";

export function GET() {
  const posts = getAllNews();
  const lines = [
    `# ${siteName}`,
    "",
    `> ${siteDescription}`,
    "",
    "## Sections",
    ...sections.map(
      (s) => `- [${s.name}](${absoluteUrl(`/category/${s.slug}`)}): ${s.description}`,
    ),
    "",
    "## Latest stories",
    ...posts.map(
      (p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}) (${p.date}): ${p.summary}`,
    ),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
