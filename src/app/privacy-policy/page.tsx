import type { Metadata } from "next";
import { PrivacyPolicyClient } from "@/components/legal/PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Privacy Policy | Emergere Technologies",
  description:
    "Learn how Emergere Technologies collects, processes, stores, and protects your personal information in alignment with ISO 27001 and SOC 2 standards.",
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
