import type { Metadata } from "next";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "About Us | Emergere Technologies",
  description:
    "For ten years, Emergere Technologies has paired intelligent technology with people who belong—across data, AI, cloud, and enterprise applications.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    title: "About Us | Emergere Technologies",
    description:
      "For ten years, Emergere Technologies has paired intelligent technology with people who belong—across data, AI, cloud, and enterprise applications.",
    url: "/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Emergere Technologies",
    description:
      "For ten years, Emergere Technologies has paired intelligent technology with people who belong—across data, AI, cloud, and enterprise applications.",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
