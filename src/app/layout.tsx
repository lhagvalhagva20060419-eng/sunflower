import type { Metadata, Viewport } from "next";
import "@fontsource-variable/noto-sans";
import "@fontsource-variable/noto-serif";
import "@fontsource/jetbrains-mono/cyrillic-ext-400.css";
import "@fontsource/jetbrains-mono/cyrillic-400.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "./globals.css";
import { gift } from "@/data/personalization";

const origin =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);
const imagePath = "/assets/images/share.png";

export const metadata: Metadata = {
  ...(origin ? { metadataBase: new URL(origin) } : {}),
  title: gift.project,
  description: gift.slogan,
  applicationName: gift.project,
  robots: { index: false, follow: false, noarchive: true },
  referrer: "no-referrer",
  icons: { icon: "/favicon.svg", apple: "/assets/icons/app.png" },
  openGraph: {
    type: "website",
    locale: "mn_MN",
    title: gift.project,
    description: gift.slogan,
    ...(origin
      ? {
          images: [
            { url: imagePath, width: 1200, height: 630, alt: gift.project },
          ],
        }
      : {}),
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#050a14",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="mn">
      {!origin && (
        <head>
          <meta property="og:image" content={imagePath} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content={gift.project} />
        </head>
      )}
      <body>{children}</body>
    </html>
  );
}
