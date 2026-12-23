import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import type { InsightSummary } from "@/types/insight";
import { formatInsightDate, formatReadTime } from "@/utils/insightUtils";
import styles from "./InsightExploreMore.module.scss";

interface InsightExploreMoreProps {
  entries: InsightSummary[];
}

/** "Explore more" list at the end of an article: other articles from the same section. */
export function InsightExploreMore({ entries }: InsightExploreMoreProps) {
  if (!entries.length) return null;
  return (
    <section className={styles.section} aria-labelledby="explore-more-title">
      <h2 id="explore-more-title" className={styles.title}>
        Explore more
      </h2>
      <ul className={styles.list}>
        {entries.map((entry) => {
          const href = ROUTES.INSIGHT_ARTICLE(entry.categorySlug, entry.slug);
          const date = formatInsightDate(entry.publishedAt);
          return (
            <li key={entry.id} className={styles.row}>
              <Link href={href} className={styles.thumbLink} tabIndex={-1} aria-hidden="true">
                {entry.image && (
                  <img
                    src={`${entry.image.url}?w=480&auto=format`}
                    alt=""
                    loading="lazy"
                    className={styles.thumb}
                  />
                )}
              </Link>
              <div className={styles.body}>
                <h3 className={styles.rowTitle}>
                  <Link href={href} className={styles.rowTitleLink}>
                    {entry.title}
                  </Link>
                </h3>
                <p className={styles.meta}>
                  {date && <time dateTime={entry.publishedAt}>{date}</time>}
                  {date ? "\u00A0\u00A0|\u00A0\u00A0" : ""}
                  {formatReadTime(entry.readTimeMinutes)}
                </p>
                {entry.summary && <p className={styles.summary}>{entry.summary}</p>}
                <Link href={href} className={styles.readMore}>
                  Read More
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
