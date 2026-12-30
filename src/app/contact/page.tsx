import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | Emergere Technologies",
  description:
    "Get in touch with Emergere Technologies across our US, Dubai, and India offices for data, AI, cloud, and engineering solutions.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    title: "Contact Us | Emergere Technologies",
    description:
      "Get in touch with Emergere Technologies across our US, Dubai, and India offices for data, AI, cloud, and engineering solutions.",
    url: "/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Emergere Technologies",
    description:
      "Get in touch with Emergere Technologies across our US, Dubai, and India offices for data, AI, cloud, and engineering solutions.",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
