// The site's public address. Set NEXT_PUBLIC_SITE_URL in Vercel to your
// custom domain (for example https://mangaloredaily.com). Without it, the
// Vercel production address is used.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000")
).replace(/\/$/, "");

export const siteName = "Mangalore Daily";

export const siteDescription =
  "Daily news from Mangaluru (Mangalore), Udupi and Dakshina Kannada: education, schools and colleges including Alva's in Moodubidire, city news, politics, culture and events.";

export function absoluteUrl(path = "/") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

// Safe to drop inside a <script type="application/ld+json"> tag.
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
