import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://agapelabs.co.uk"),
  title: "Agape Labs — Tools for the Church, made with love",
  description: "A small studio building thoughtful, reverent technology for believers worldwide. Spreading God's love through tech.",
  keywords: ["Agape Labs", "Christian tech", "tech with purpose", "love through technology"],
  authors: [{ name: "Agape Labs Team" }],
  creator: "Agape Labs Ltd",
  openGraph: {
    title: "Agape Labs — Tools for the Church, made with love",
    description: "A small studio building thoughtful, reverent technology for believers worldwide.",
    url: "https://agapelabs.co.uk",
    siteName: "Agape Labs",
    images: [{ url: '/images/og-card.jpg', width: 1200, height: 630, alt: "Agape Labs: Spreading God's Love through Technology" }],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agape Labs — Tools for the Church, made with love",
    description: "Spreading God's love through technology.",
    images: [{ url: '/images/og-card.jpg', alt: "Agape Labs: Spreading God's Love through Technology" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;450;500;600&family=Geist+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
