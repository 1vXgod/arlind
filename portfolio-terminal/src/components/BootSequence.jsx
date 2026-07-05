import { useEffect, useRef, useState } from "react";
import { useTyping } from "../hooks/useTyping";
import { asciiBanner, asciiBannerSmall } from "../data/portfolio";
import Cursor from "./Cursor";

const BOOT_LINES = [
  "Connecting...",
  "",
  "Portfolio Server Starting...",
  "Loading Modules...",
  "Initializing Terminal...",
  "Loading Portfolio Data...",
  "Authenticating Visitor...",
  "Access Granted.",
  "",
  "Welcome.",
  "",
  'Type "help" to see available commands.',
];

// Small random delay between lines so the boot feels organic rather
// than mechanically uniform.
const randomDelay = (min, max) => min + Math.random() * (max - min);

function LoadingBar({ onDone }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (percent >= 100) {
      const t = setTimeout(onDone, 250);
      return () => clearTimeout(t);
    }
    const step = Math.floor(randomDelay(6, 18));
    const t = setTimeout(() => setPercent((p) => Math.min(100, p + step)), 60);
    return () => clearTimeout(t);
  }, [percent, onDone]);

  const filled = Math.round(percent / 5);
  const bar = "#".repeat(filled).padEnd(20, "-");

  return (
    <div className="line loading-bar">
      [{bar}] {percent}%
    </div>
  );
}

/**
 * Types the boot lines one at a time, shows a fake module-loading
 * percentage, then a subtle ASCII banner before handing control to
 * the interactive terminal via onComplete().
 */
export default function BootSequence({ onComplete }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [completed, setCompleted] = useState([]);
  const [showLoadingBar, setShowLoadingBar] = useState(false);
  const [loadingDone, setLoadingDone] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const finishedRef = useRef(false);

  const currentText = lineIndex < BOOT_LINES.length ? BOOT_LINES[lineIndex] : "";
  const { displayed, done } = useTyping(currentText, {
    speed: 16,
    enabled: lineIndex < BOOT_LINES.length,
  });

  // Advance to the next line once the current one finishes typing.
  useEffect(() => {
    if (lineIndex >= BOOT_LINES.length) return undefined;
    if (!done) return undefined;

    const delay = randomDelay(120, 380);
    const t = setTimeout(() => {
      setCompleted((prev) => [...prev, currentText]);

      // Trigger the fake loading bar right after "Loading Modules..."
      if (currentText === "Loading Modules...") {
        setShowLoadingBar(true);
      } else {
        setLineIndex((i) => i + 1);
      }
    }, delay);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, lineIndex, currentText]);

  // Once the loading bar finishes, continue with the remaining lines.
  useEffect(() => {
    if (loadingDone) {
      setShowLoadingBar(false);
      setLineIndex((i) => i + 1);
    }
  }, [loadingDone]);

  // After all lines are done, show the ASCII banner, then finish.
  useEffect(() => {
    if (lineIndex >= BOOT_LINES.length && !showBanner && !finishedRef.current) {
      const t = setTimeout(() => setShowBanner(true), 200);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [lineIndex, showBanner]);

  useEffect(() => {
    if (showBanner && !finishedRef.current) {
      finishedRef.current = true;
      const t = setTimeout(() => onComplete(), 2000);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [showBanner, onComplete]);

  return (
    <div>
      {completed.map((line, i) => (
        <div key={i} className="line">
          {line || "\u00A0"}
        </div>
      ))}

      {showLoadingBar && (
        <LoadingBar
          onDone={() => {
            setLoadingDone(true);
          }}
        />
      )}

      {!showLoadingBar && lineIndex < BOOT_LINES.length && (
        <div className="line">
          {displayed}
          {!done && <Cursor />}
        </div>
      )}

      {showBanner && (
  <>
    <pre className="ascii-banner">{asciiBanner}</pre>
    <pre className="ascii-banner">{asciiBannerSmall}</pre>
  </>
)}
    </div>
  );
}
