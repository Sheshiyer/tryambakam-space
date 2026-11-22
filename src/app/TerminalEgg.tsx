import * as React from "react";
import { playAudioCue } from "~/src/utils";
import styles from "./terminal-egg.module.css";

function generatePreviewId(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const segments = [8, 4, 4, 4, 12];
  return segments
    .map((len) =>
      Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join("")
    )
    .join("-");
}

export function TerminalEgg() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [logs, setLogs] = React.useState<string[]>([]);
  const [previewId, setPreviewId] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);
  const sequence = React.useRef("");

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") return;

      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        setPreviewId(null);
        setCopied(false);
        return;
      }

      const char = e.key.toLowerCase();
      // Allow period and letters
      if (char.length === 1 && char.match(/[a-z.]/i)) {
        sequence.current += char;
        if (sequence.current.length > 20) {
          sequence.current = sequence.current.slice(-20);
        }

        if (sequence.current.endsWith(".init") || sequence.current.endsWith("noesis")) {
          setIsOpen(true);
          sequence.current = "";
          setPreviewId(null);
          setCopied(false);
          setLogs(["[SYSTEM] TERMINAL PREVIEW OPENED"]);
          playAudioCue("open");
        }
      }
    };

    const handleTriggerInit = () => {
      setIsOpen(true);
      sequence.current = "";
      setPreviewId(null);
      setCopied(false);
      setLogs(["[SYSTEM] TERMINAL PREVIEW OPENED"]);
      playAudioCue("open");
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("trigger-init", handleTriggerInit);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("trigger-init", handleTriggerInit);
    };
  }, [isOpen]);

  React.useEffect(() => {
    if (!isOpen) return;
    const terminalLogs = [
      "Opening the local terminal preview...",
      "No account or API credential is created.",
      "Catalog: 17 public lenses + 2 supporting capabilities.",
      "Availability depends on each service.",
      "This preview does not unlock books or practices.",
      "== PREVIEW READY ==",
      "",
      "Generating a local preview identifier...",
      "This identifier grants no API or account access.",
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i < terminalLogs.length) {
        setLogs((prev) => [...prev, terminalLogs[i]]);
        playAudioCue("hover");
        i++;
      } else {
        clearInterval(interval);
        // Display a local preview identifier; it is never an authentication credential.
        const key = generatePreviewId();
        setPreviewId(key);
        setLogs((prev) => [...prev, "", `PREVIEW_ID: preview_${key}`]);
        playAudioCue("open");
      }
    }, 500);

    return () => clearInterval(interval);
  }, [isOpen]);

  const handleCopy = React.useCallback(() => {
    if (!previewId) return;
    navigator.clipboard.writeText(`preview_${previewId}`).then(() => {
      setCopied(true);
      playAudioCue("click");
      setTimeout(() => setCopied(false), 2000);
    });
  }, [previewId]);

  if (!isOpen) return null;

  return (
    <div className={styles.terminalOverlay}>
      <div className={styles.crtLines} />
      <div className={styles.scanline} />
      <div className={styles.terminalContent}>
        {logs.map((log, idx) => (
          <div key={idx} className={styles.logLine}>
            {log}
          </div>
        ))}

        {previewId && (
          <div className={styles.apiKeySection}>
            <button type="button" className={styles.copyBtn} onClick={handleCopy}>
              {copied ? "COPIED ✓" : "COPY PREVIEW ID"}
            </button>
            <div className={styles.apiHint}>
              This local preview identifier grants no API or account access.
            </div>
            <div className={styles.apiHint}>Press ESC to close.</div>
          </div>
        )}

        {!previewId && logs.length > 5 && (
          <div className={styles.promptLine}>
            <span className={styles.prompt}>admin@tryambakam:~# </span>
            <span className={styles.cursor}>_</span>
          </div>
        )}
      </div>
    </div>
  );
}
