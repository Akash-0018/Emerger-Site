import { NextResponse } from "next/server";

export interface JobContentBlock {
  type: "heading" | "subheading" | "paragraph" | "bullet" | "subbullet";
  text: string;
}

export interface LiveJobItem {
  id: number;
  title: string;
  location: string;
  type: "Full-time" | "Contract" | "Internship";
  experience: string;
  notice?: string;
  postedOn: string;
  category: "AI & Data" | "Cloud & Security" | "Engineering & QA";
  summary: string;
  responsibilities: string[];
  skills: string[];
  contentBlocks: JobContentBlock[];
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

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, " "))
    .replace(/[ \t]+/g, " ")
    .trim();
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

const KNOWN_SECTION_HEADINGS = new Set([
  "about the role",
  "role overview",
  "responsibilities",
  "key responsibilities",
  "required skills & experience",
  "required skills and experience",
  "required skills",
  "requirements",
  "qualifications",
  "nice to have",
  "good to have",
  "soft skills",
  "what we offer",
  "benefits",
]);

function isHeadingLine(text: string, isBoldOnly: boolean): boolean {
  const clean = text.replace(/[:\s]+$/, "").trim().toLowerCase();
  if (KNOWN_SECTION_HEADINGS.has(clean)) return true;
  if (isBoldOnly && text.length <= 72) return true;
  return false;
}

function parseContentBlocks(html: string): JobContentBlock[] {
  const blocks: JobContentBlock[] = [];
  const tokenRegex = /<(h[1-6]|li|p)[^>]*>([\s\S]*?)<\/\1>/gi;
  let match: RegExpExecArray | null = null;
  let foundTag = false;

  while ((match = tokenRegex.exec(html)) !== null) {
    foundTag = true;
    const tag = match[1].toLowerCase();
    const innerHtml = match[2];
    const subLines = innerHtml
      .replace(/<br\s*\/?>/gi, "\n")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    for (const rawLine of subLines) {
      const text = stripTags(rawLine);
      if (!text) continue;

      const isSubBullet = /^[○◦▪]/.test(text);
      const isBullet = tag === "li" || /^[●•·]/.test(text) || /^-\s+/.test(text);
      const cleanText = text.replace(/^[●•○◦▪·\-]\s*/, "").trim();
      if (!cleanText) continue;

      if (tag.startsWith("h")) {
        blocks.push({
          type: tag === "h1" || tag === "h2" || tag === "h3" ? "heading" : "subheading",
          text: cleanText,
        });
        continue;
      }

      if (isSubBullet) {
        blocks.push({ type: "subbullet", text: cleanText });
        continue;
      }

      if (isBullet) {
        blocks.push({ type: "bullet", text: cleanText });
        continue;
      }

      const boldOnlyMatch = rawLine.match(
        /^\s*(?:<(strong|b)[^>]*>[\s\S]*?<\/\1>\s*)+$/i
      );
      if (isHeadingLine(cleanText, Boolean(boldOnlyMatch))) {
        const lower = cleanText.replace(/[:\s]+$/, "").toLowerCase();
        blocks.push({
          type: KNOWN_SECTION_HEADINGS.has(lower) ? "heading" : "subheading",
          text: cleanText,
        });
      } else {
        blocks.push({ type: "paragraph", text: cleanText });
      }
    }
  }

  if (!foundTag) {
    const plainLines = stripHtml(html)
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    for (const line of plainLines) {
      if (/^[○◦▪]/.test(line)) {
        blocks.push({
          type: "subbullet",
          text: line.replace(/^[○◦▪]\s*/, "").trim(),
        });
      } else if (/^[●•·]/.test(line) || /^-\s+/.test(line)) {
        blocks.push({
          type: "bullet",
          text: line.replace(/^[●•·\-]\s*/, "").trim(),
        });
      } else if (isHeadingLine(line, false)) {
        blocks.push({ type: "heading", text: line });
      } else {
        blocks.push({ type: "paragraph", text: line });
      }
    }
  }

  return blocks;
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
  const contentHtml = contentObj?.rendered ?? "";
  const fullText = stripHtml(contentHtml);
  const excerptText = stripHtml(excerptObj?.rendered ?? "");
  const contentBlocks = parseContentBlocks(contentHtml);

  const expMatch =
    fullText.match(
      /Experience:\s*([^\n]+?)(?=\s*(?:Position:|Location:|Notice:|Role\s+Overview|About\s+the\s+Role|$))/i
    ) || fullText.match(/(\d+\+?\s*(?:[-–]\s*\d+\s*)?years?)/i);

  const locMatch = fullText.match(
    /Location:\s*([^\n]+?)(?=\s*(?:Notice:|Role\s+Overview|About\s+the\s+Role|Experience:|Position:|$))/i
  );

  const noticeBlock = contentBlocks.find(
    (b) =>
      (b.type === "paragraph" || b.type === "subheading") &&
      /^notice(?:\s+period)?\s*:/i.test(b.text)
  );
  const noticeMatch = fullText.match(
    /Notice(?:\s+Period)?:\s*([^\n]+?)(?=\s*(?:Role\s+Overview|About\s+the\s+Role|Experience:|Position:|Location:|$))/i
  );

  const notice =
    (noticeBlock
      ? noticeBlock.text.replace(/^notice(?:\s+period)?\s*:\s*/i, "").trim()
      : noticeMatch?.[1]?.trim()) || undefined;

  const filteredBlocks = contentBlocks.filter(
    (b) =>
      !(
        (b.type === "paragraph" || b.type === "subheading") &&
        /^(position|location|experience|notice(?:\s+period)?)\s*:/i.test(b.text)
      )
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

  const firstPara = contentBlocks.find(
    (b) =>
      b.type === "paragraph" &&
      !/^(position|location|experience|notice)\s*:/i.test(b.text)
  )?.text;

  const summary =
    firstPara ||
    excerptText.replace(/\s+/g, " ").trim() ||
    "Explore this role and share your resume with our talent team.";

  const responsibilities = filteredBlocks
    .filter((b) => b.type === "bullet")
    .map((b) => b.text);

  return {
    id,
    title,
    location,
    type,
    experience: expMatch?.[1]?.trim() || "Competitive",
    notice,
    postedOn: formatDate(String(raw.date ?? "")),
    category: inferCategory(title, fullText),
    summary,
    responsibilities,
    skills: [],
    contentBlocks: filteredBlocks,
  };
}

export async function GET() {
  try {
    const wpJobsUrl = process.env.WP_JOBS_API_URL?.trim();
    if (!wpJobsUrl) {
      return NextResponse.json(
        { error: "Jobs API is not configured on the server." },
        { status: 500 }
      );
    }

    const res = await fetch(wpJobsUrl, {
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
