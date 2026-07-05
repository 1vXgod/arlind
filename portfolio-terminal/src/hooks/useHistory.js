import { useCallback, useRef, useState } from "react";

/**
 * Tracks submitted commands and lets the caller step through them
 * with the Up / Down arrow keys, just like a real shell.
 */
export function useHistory() {
  const [entries, setEntries] = useState([]);
  const cursorRef = useRef(null); // null = not currently browsing history
  const draftRef = useRef(""); // whatever the user was typing before browsing

  const push = useCallback((command) => {
    if (!command.trim()) return;
    setEntries((prev) => [...prev, command]);
    cursorRef.current = null;
  }, []);

  const previous = useCallback(
    (currentValue) => {
      if (entries.length === 0) return currentValue;

      if (cursorRef.current === null) {
        draftRef.current = currentValue;
        cursorRef.current = entries.length - 1;
      } else if (cursorRef.current > 0) {
        cursorRef.current -= 1;
      }
      return entries[cursorRef.current];
    },
    [entries]
  );

  const next = useCallback(
    (currentValue) => {
      if (cursorRef.current === null) return currentValue;

      if (cursorRef.current < entries.length - 1) {
        cursorRef.current += 1;
        return entries[cursorRef.current];
      }

      cursorRef.current = null;
      return draftRef.current;
    },
    [entries]
  );

  const reset = useCallback(() => {
    cursorRef.current = null;
    draftRef.current = "";
  }, []);

  return { entries, push, previous, next, reset };
}
