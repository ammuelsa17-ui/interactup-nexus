import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SITE_META } from "@/lib/constants";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const metadata: Metadata = {
  ...(configuredSiteUrl
    ? {
        metadataBase: new URL(configuredSiteUrl),
        alternates: { canonical: "/" },
      }
    : {}),
  title: {
    default: `${SITE_META.name} — Building Confident Communicators & Future Leaders`,
    template: `%s | ${SITE_META.name}`,
  },
  description: SITE_META.description,
  openGraph: {
    title: `${SITE_META.name} — Building Confident Communicators. Developing Future Leaders.`,
    description: SITE_META.description,
    type: "website",
    siteName: SITE_META.name,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "InteractUp — Institutional youth development and partnership ecosystem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.name,
    description: SITE_META.description,
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-[#F8F6F1] font-sans text-[#1C1E1C] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-[#1A3C34] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
