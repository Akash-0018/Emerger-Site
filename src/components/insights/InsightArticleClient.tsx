"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Download, Linkedin } from "lucide-react";
import { AppLayout } from "@/app/AppLayout";
import { ContactModal } from "@/components/common/ContactModal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ROUTES } from "@/lib/routes";
import type {
  InsightArticle,
  InsightCategoryData,
  InsightSummary,
} from "@/types/insight";
import { formatInsightDate, formatReadTime } from "@/utils/insightUtils";
import { InsightExploreMore } from "./InsightExploreMore";
import { InsightPortableText } from "./InsightPortableText";
import styles from "./InsightArticleClient.module.scss";

interface InsightArticleClientProps {
  category: InsightCategoryData;
  article: InsightArticle;
  /** Other articles from the same section ("Explore more") */
  related: InsightSummary[];
}

export function InsightArticleClient({
  category,
  article,
  related,
}: InsightArticleClientProps) {
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const openContact = () => setContactOpen(true);

  const listingHref = ROUTES.INSIGHTS_DETAIL(category.slug);
  const date = formatInsightDate(article.publishedAt);
  const hasBody = article.body.length > 0;
  const hero = article.heroImage ?? article.image;

  return (
    <AppLayout>
      <div className={styles.pageRoot}>
        <div className={styles.navContainer}>
          <Navbar onOpenContact={openContact} />
        </div>

        <article className={styles.article}>
          <header className={styles.header}>
            <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
              <Link href={listingHref} className={styles.breadcrumbLink}>
                <ArrowLeft size={14} aria-hidden="true" />
                {category.badge}
              </Link>
            </nav>

            {article.tag && <span className={styles.tag}>{article.tag}</span>}

            <h1 className={styles.title}>{article.title}</h1>

            {article.author && (
              <div className={styles.authorCard}>
                {article.author.imageUrl && (
                  <img
                    src={`${article.author.imageUrl}?w=112&h=112&fit=crop&auto=format`}
                    alt=""
                    aria-hidden="true"
                    className={styles.authorAvatar}
                  />
                )}
                <div className={styles.authorInfo}>
                  <p className={styles.authorName}>
                    {article.author.name}
                    {article.author.linkedin && (
                      <Link
                        href={article.author.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${article.author.name} on LinkedIn`}
                        className={styles.authorLinkedin}
                      >
                        <Linkedin size={13} aria-hidden="true" />
                      </Link>
                    )}
                  </p>
                  {article.author.role && (
                    <p className={styles.authorRole}>{article.author.role}</p>
                  )}
                </div>
              </div>
            )}

            {/* The only date + read-time line on the page (below the author) */}
            <p className={styles.meta}>
              {date && <time dateTime={article.publishedAt}>{date}</time>}
              {date && hasBody ? "\u00A0\u00A0|\u00A0\u00A0" : ""}
              {hasBody && formatReadTime(article.readTimeMinutes)}
            </p>
          </header>

          {/* Article page shows the banner with text on it; listings use the clean featured image */}
          {hero && (
            <div className={styles.heroImageWrap}>
              <img
                src={`${hero.url}?w=1600&auto=format`}
                alt={hero.alt}
                width={hero.width ?? undefined}
                height={hero.height ?? undefined}
                className={styles.heroImage}
              />
            </div>
          )}

          <div className={styles.content}>
            {article.highlights.length > 0 && (
              <aside className={styles.highlights} aria-label="Key highlights">
                <h2 className={styles.highlightsTitle}>Key Highlights</h2>
                <ul className={styles.highlightsList}>
                  {article.highlights.map((item) => (
                    <li key={item} className={styles.highlightsItem}>
                      <CheckCircle2
                        size={16}
                        className={styles.highlightsCheck}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            )}

            {!hasBody && article.summary && (
              <p className={styles.summaryFallback}>{article.summary}</p>
            )}

            {hasBody && <InsightPortableText value={article.body} />}

            {article.pdfUrl && (
              <div className={styles.downloadCard}>
                <div>
                  <h2 className={styles.downloadTitle}>
                    Download the full {category.badge.toLowerCase()}
                  </h2>
                  <p className={styles.downloadText}>
                    Get the complete PDF with the methodology, architecture and
                    outcomes.
                  </p>
                </div>
                <Link
                  href={article.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryBtn}
                >
                  <Download size={16} aria-hidden="true" />
                  Download PDF
                </Link>
              </div>
            )}

            <InsightExploreMore entries={related} />

            <Link href={listingHref} className={styles.backLink}>
              <ArrowLeft size={14} aria-hidden="true" />
              Back to all {category.badge.toLowerCase()}
            </Link>
          </div>
        </article>

        <Footer onOpenContact={openContact} />
        <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      </div>
    </AppLayout>
  );
}
