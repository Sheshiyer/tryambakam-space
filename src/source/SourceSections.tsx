import { frameworks, LEXICON_PATH, manifesto, termPath } from "~/src/data/frameworks";
import { LineageList } from "./LineageList";
import styles from "./source.module.css";

/** Frameworks, manifesto and lineage for the linear view. */
export function SourceSections() {
  return (
    <div className={styles.sections}>
      <section aria-labelledby="source-frameworks">
        <h2 id="source-frameworks" className={styles.sectionTitle}>
          Frameworks
        </h2>
        <ul className={styles.frameworkGrid}>
          {frameworks.map((framework) => (
            <li key={framework.slug} className={styles.frameworkCard}>
              <h3>
                <a href={termPath(framework.slug)}>{framework.title}</a>
              </h3>
              <p>{framework.body}</p>
            </li>
          ))}
        </ul>
        <p className={styles.sectionLink}>
          <a href={LEXICON_PATH}>The full lexicon</a>
        </p>
      </section>

      <section aria-labelledby="source-manifesto">
        <h2 id="source-manifesto" className={styles.sectionTitle}>
          Manifesto
        </h2>
        <div className={styles.manifesto}>
          {manifesto.map((stanza) => (
            <div key={stanza[0]} className={styles.stanza}>
              {stanza.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="source-lineage">
        <h2 id="source-lineage" className={styles.sectionTitle}>
          Lineage
        </h2>
        <LineageList />
      </section>
    </div>
  );
}
