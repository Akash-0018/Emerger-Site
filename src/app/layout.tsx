import type { Metadata } from "next";
import { SITE_META } from "@/lib/constants";
import "@/styles/globals.scss";

export const metadata: Metadata = {
  title: SITE_META.TITLE,
  description: SITE_META.DESCRIPTION,
  icons: {
    icon: "/media/about-hero-emblem.png",
    shortcut: "/media/about-hero-emblem.png",
    apple: "/media/about-hero-emblem.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
