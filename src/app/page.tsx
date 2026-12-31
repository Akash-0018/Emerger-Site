import type { Metadata } from "next";
import { HomeClient } from "@/components/home/HomeClient";
import { SITE_META } from "@/lib/constants";

export const metadata: Metadata = {
  title: SITE_META.TITLE,
  description: SITE_META.DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: SITE_META.TITLE,
    description: SITE_META.DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.TITLE,
    description: SITE_META.DESCRIPTION,
  },
};

export default function HomePage() {
  return <HomeClient />;
}
