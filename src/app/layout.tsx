import type { Metadata, Viewport } from "next";
import { contact, socials } from "@/data/content";
import "./globals.css";

// Set NEXT_PUBLIC_SITE_URL=https://your-real-domain.com in .env.local and in your host's environment variables.
const siteUrl = "https://trichyprojects.happyhomes.org.in";

const title = "Happy Homes | Premium Villa Plots in Trichy";
const description = "Carefully planned villa plot developments in Trichy: Prime Estate, Prime Meadows and Prime Garden.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  keywords: ["villa plots in Trichy", "plots for sale in Trichy", "DTCP approved plots Trichy", "Happy Homes", "Prime Estate", "Prime Meadows", "Prime Garden"],
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Happy Homes",
    title,
    description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#7a1a15",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Happy Homes",
  url: siteUrl,
  description,
  email: contact.email ?? undefined,
  telephone: contact.phones.find(Boolean) ?? undefined,
  areaServed: { "@type": "City", name: "Tiruchirappalli (Trichy)" },
  sameAs: Object.values(socials).filter(Boolean),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/fonts/montserrat-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>{children}</body>
    </html>
  );
}