import * as React from "react";
import { Modal } from "~/src/components/Modal";
import { type FrameworkSlug, getFramework, LEXICON_PATH, termPath } from "~/src/data/frameworks";
import { LineageList } from "./LineageList";
import styles from "./source.module.css";

type FrameworkTextProps = {
  slug: FrameworkSlug;
  /** Also show the lineage behind the term. */
  withLineage?: boolean;
};

/** One lexicon definition with its links. Reads only from `frameworks.ts`. */
export function FrameworkText({ slug, withLineage = false }: FrameworkTextProps) {
  const framework = getFramework(slug);

  return (
    <div className={styles.note}>
      <p className={styles.noteBody}>{framework.body}</p>
      {withLineage && (
        <>
          <h3 className={styles.noteHeading}>Lineage</h3>
          <LineageList />
        </>
      )}
      <p className={styles.noteLinks}>
        <a href={termPath(slug)}>Read the definition</a>
        <a href={LEXICON_PATH}>The full lexicon</a>
      </p>
    </div>
  );
}

type FrameworkNoteProps = FrameworkTextProps & {
  /** Class for the trigger, so each wing can dress it in its own style. */
  className?: string;
  /** Short visible label for tight headers. The full term stays in the accessible name. */
  label?: string;
};

/** A button that opens one lexicon definition in the shared dialog. */
export function FrameworkNote({ slug, withLineage = false, className, label }: FrameworkNoteProps) {
  const [open, setOpen] = React.useState(false);
  const framework = getFramework(slug);

  return (
    <>
      <button
        type="button"
        className={className ?? styles.trigger}
        onClick={(event) => {
          event.stopPropagation();
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-label={label ? `${label}: ${framework.title}` : undefined}
      >
        {label ?? `Lexicon: ${framework.title}`}
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={framework.title} maxWidth={withLineage ? 640 : 520}>
        <FrameworkText slug={slug} withLineage={withLineage} />
      </Modal>
    </>
  );
}
