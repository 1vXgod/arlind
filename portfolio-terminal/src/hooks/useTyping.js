import { useEffect, useRef, useState } from "react";

/**
 * Types out a single string character by character.
 * Returns the text typed so far and whether typing has finished.
 *
 * speed: ms per character (a small random jitter is added automatically
 * for a more organic, less robotic feel).
 */
export function useTyping(text, { speed = 18, startDelay = 0, enabled = true } = {}) {
  const [displayed, setDisplayed] = useState(enabled ? "" : text);
  const [done, setDone] = useState(!enabled);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (!enabled) {
      setDisplayed(text);
      setDone(true);
      return undefined;
    }

    let index = 0;
    setDisplayed("");
    setDone(false);

    const typeNext = () => {
      index += 1;
      setDisplayed(text.slice(0, index));

      if (index < text.length) {
        const jitter = Math.random() * speed * 0.6;
        timeoutRef.current = setTimeout(typeNext, speed + jitter);
      } else {
        setDone(true);
      }
    };

    timeoutRef.current = setTimeout(typeNext, startDelay);

    return () => clearTimeout(timeoutRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed, startDelay, enabled]);

  return { displayed, done };
}
