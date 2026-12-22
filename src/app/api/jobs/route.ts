import { NextResponse } from "next/server";

const WP_JOBS_URL =
  "https://blogs.emergertech.com/wp-json/wp/v2/awsm_job_openings?per_page=100";

export interface LiveJobItem {
  id: number;
  title: string;
  location: string;
  type: "Full-time" | "Contract" | "Internship";
  experience: string;
  postedOn: string;
  category: "AI & Data" | "Cloud & Security" | "Engineering & QA";
  summary: string;
  responsibilities: string[];
  skills: string[];
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/&#8212;|&mdash;/g, "—")
    .replace(/&#8217;|&rsquo;/g, "’")
    .replace(/&#8216;|&lsquo;/g, "‘")
    .replace(/&#039;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function stripHtml(html: string): string {
  return decodeHtmlEntities(
    html
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|li|h[1-6])>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .trim();
}

function inferCategory(
  title: string,
  text: string
): "AI & Data" | "Cloud & Security" | "Engineering & QA" {
  const hay = `${title} ${text}`.toLowerCase();
  if (
    hay.includes("cloud") ||
    hay.includes("devops") ||
    hay.includes("security") ||
    hay.includes("azure") ||
    hay.includes("aws")
  ) {
    return "Cloud & Security";
  }
  if (
    hay.includes("data") ||
    hay.includes("ai") ||
    hay.includes("ml") ||
    hay.includes("analytics") ||
    hay.includes("lakehouse")
  ) {
    return "AI & Data";
  }
  return "Engineering & QA";
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-GB");
}

function parseWpJob(raw: Record<string, unknown>): LiveJobItem {
  const id = Number(raw.id) || 0;
  const titleObj = raw.title as { rendered?: string } | undefined;
  const contentObj = raw.content as { rendered?: string } | undefined;
  const excerptObj = raw.excerpt as { rendered?: string } | undefined;
  const classList = Array.isArray(raw.class_list)
    ? raw.class_list.map(String)
    : [];

  const title = decodeHtmlEntities(titleObj?.rendered ?? "Open Position").trim();
  const fullText = stripHtml(contentObj?.rendered ?? "");
  const excerptText = stripHtml(excerptObj?.rendered ?? "");

  const expMatch = fullText.match(
    /Experience:\s*([^\n]+?)(?=\s*(?:Position:|Location:|Notice:|Role\s+Overview|$))/i
  );
  const locMatch = fullText.match(
    /Location:\s*([^\n]+?)(?=\s*(?:Notice:|Role\s+Overview|Experience:|Position:|$))/i
  );

  let type: LiveJobItem["type"] = "Full-time";
  if (classList.includes("job-type-contract")) {
    type = "Contract";
  } else if (classList.includes("job-type-internship")) {
    type = "Internship";
  }

  let location = locMatch?.[1]?.trim() || "";
  if (!location) {
    if (classList.some((c) => c.includes("remote"))) {
      location = "Remote";
    } else if (classList.some((c) => c.includes("coimbatore"))) {
      location = "Coimbatore";
    } else if (classList.some((c) => c.includes("hyderabad"))) {
      location = "Hyderabad";
    } else {
      location = "Flexible";
    }
  }

  const lines = fullText
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 25);

  const summary =
    excerptText.replace(/\s+/g, " ").trim().slice(0, 260) ||
    lines[0] ||
    "Explore this role and share your resume with our talent team.";

  const responsibilities = lines.slice(0, 4);

  return {
    id,
    title,
    location,
    type,
    experience: expMatch?.[1]?.trim() || "Competitive",
    postedOn: formatDate(String(raw.date ?? "")),
    category: inferCategory(title, fullText),
    summary,
    responsibilities,
    skills: [],
  };
}

export async function GET() {
  try {
    const res = await fetch(WP_JOBS_URL, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(12000),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Failed to load jobs (status ${res.status}).` },
        { status: 502 }
      );
    }

    const rawData = (await res.json()) as unknown;
    const list = Array.isArray(rawData)
      ? rawData.map((item) => parseWpJob(item as Record<string, unknown>))
      : [];

    return NextResponse.json({ ok: true, jobs: list });
  } catch {
    return NextResponse.json(
      { error: "Unable to fetch open roles right now." },
      { status: 500 }
    );
  }
}
