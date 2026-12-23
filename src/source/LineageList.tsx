import { lineage, lineageEssay } from "~/src/data/lineage";
import styles from "./source.module.css";

const publishedLabel = new Date(`${lineageEssay.published}T00:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/** The authorship essay, then the thinkers the work draws on. */
export function LineageList() {
  return (
    <div className={styles.lineage}>
      <a className={styles.essay} href={lineageEssay.href} target="_blank" rel="noopener noreferrer">
        <span className={styles.essayMeta}>
          Essay · {lineageEssay.publication} · <time dateTime={lineageEssay.published}>{publishedLabel}</time>
        </span>
        <span className={styles.essayTitle}>{lineageEssay.title}</span>
        <span className={styles.essayLine}>{lineageEssay.line}</span>
      </a>
      <ul className={styles.thinkers}>
        {lineage.map((entry) => (
          <li key={entry.slug}>
            <span className={styles.thinker}>{entry.thinker}</span>
            <span className={styles.contribution}>{entry.contribution}</span>
            <span className={styles.load}>{entry.load}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
