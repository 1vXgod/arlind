import { useCallback, useEffect, useRef, useState } from "react";
import BootSequence from "./BootSequence";
import CommandOutput from "./CommandOutput";
import TerminalInput from "./TerminalInput";
import MatrixRain from "./MatrixRain";
import { useTerminal } from "../hooks/useTerminal";

export default function Terminal() {
  const [booted, setBooted] = useState(false);
  const { lines, execute, clearScreen, history, theme, matrixMode, stopMatrix } =
    useTerminal();

  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  // Apply theme CSS variables whenever the `theme` command changes them.
  useEffect(() => {
    if (!theme) return;
    Object.entries(theme).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value);
    });
  }, [theme]);

  // Auto-scroll to the bottom whenever new output is added.
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, booted]);

  // Auto-focus the hidden input on mount and whenever the user clicks
  // anywhere in the terminal.
  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (booted) focusInput();
  }, [booted, focusInput]);

  // Ctrl+L clears the screen, just like a real shell.
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === "l") {
        e.preventDefault();
        clearScreen();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [clearScreen]);

  if (matrixMode) {
    return <MatrixRain onDismiss={stopMatrix} />;
  }

  return (
    <div
      className="terminal-root terminal-scroll"
      ref={scrollRef}
      onClick={focusInput}
    >
      {!booted ? (
        <BootSequence onComplete={() => setBooted(true)} />
      ) : (
        <>
          {lines.map((entry) => (
            <CommandOutput key={entry.id} type={entry.type} content={entry.content} />
          ))}
          <TerminalInput ref={inputRef} onSubmit={execute} history={history} />
        </>
      )}
    </div>
  );
}
