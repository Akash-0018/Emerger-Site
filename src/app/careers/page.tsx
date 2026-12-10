import type { Metadata } from "next";
import { CareersClient } from "@/components/careers/CareersClient";

export const metadata: Metadata = {
  title: "Careers | Emergere Technologies",
  description:
    "Explore open roles across AI & Data, Cloud & Security, and Engineering & QA at Emergere Technologies.",
};

export default function CareersPage() {
  return <CareersClient />;
}
