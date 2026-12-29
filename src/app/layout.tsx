import type { Metadata } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { gutter } from "@/components/Container";
import MenuButton from "@/components/MenuButton";
import SiteFooter from "@/components/SiteFooter";
import logo from "@/logo-dark.png";
import { absoluteUrl, jsonLd, siteDescription, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mangalore Daily | Mangaluru, Udupi & Alva's Education News",
    template: "%s | Mangalore Daily",
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "Mangalore news",
    "Mangaluru news today",
    "Udupi news",
    "Dakshina Kannada news",
    "Moodubidire news",
    "Alva's Education Foundation",
    "Alva's School Moodubidire",
    "best school in Karnataka with hostel facility",
    "best residential school in Karnataka",
    "best boarding school in Karnataka",
    "best school with hostel in Mangalore",
    "residential school with hostel Karnataka",
    "Karavali Utsav",
  ],
  alternates: {
    canonical: "/",
    types: { "text/plain": "/llms.txt" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    siteName,
    type: "website",
    locale: "en_IN",
    url: "/",
    title: "Mangalore Daily | Mangaluru, Udupi & Alva's Education News",
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "Mangalore Daily",
    description: siteDescription,
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NewsMediaOrganization",
      "@id": absoluteUrl("/#organization"),
      name: siteName,
      url: absoluteUrl("/"),
      logo: absoluteUrl(logo.src),
      areaServed: ["Mangaluru", "Udupi", "Dakshina Kannada", "Karnataka"],
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: siteName,
      url: absoluteUrl("/"),
      description: siteDescription,
      inLanguage: "en-IN",
      publisher: { "@id": absoluteUrl("/#organization") },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteJsonLd)} />
        <header className="absolute inset-x-0 top-0 z-10">
          <div
            className={`flex w-full items-center justify-between py-4 ${gutter}`}
          >
            <Link href="/" className="shrink-0">
              <Image
                src={logo}
                alt="Mangalore Daily"
                priority
                className="h-14 w-auto sm:h-16"
              />
            </Link>
            <MenuButton />
          </div>
        </header>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
