import type { Metadata, Viewport } from "next";
import { cacheGuardScript } from "@/lib/cache-guard";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const buildId = process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_GIT_COMMIT_SHA || "dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Meyra Cafe | QR Menü",
  description: "Kahve, tatlı ve keyifli molalar için butik cafe menüsü.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Meyra Cafe | QR Menü",
    description: "Kahve, tatlı ve keyifli molalar için butik cafe menüsü.",
    url: SITE_URL,
    siteName: "Meyra Cafe",
    locale: "tr_TR",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  other: {
    "meyra-build": buildId,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0B1729",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body className="antialiased selection:bg-gold/30 selection:text-cream">
        <script dangerouslySetInnerHTML={{ __html: cacheGuardScript }} />
        {children}
      </body>
    </html>
  );
}
