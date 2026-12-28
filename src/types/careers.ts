import type { JobOpening } from "@/data/careersData";

export interface JobContentBlock {
  type: "heading" | "subheading" | "paragraph" | "bullet" | "subbullet";
  text: string;
}

export type CareerJobItem = Omit<JobOpening, "id" | "type"> & {
  id: string | number;
  type: "Full-time" | "Contract" | "Contract-to-hire" | "Internship";
  notice?: string;
  contentBlocks?: JobContentBlock[];
};
