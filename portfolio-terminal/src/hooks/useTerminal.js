import { useCallback, useRef, useState } from "react";
import { commandRegistry, commandNames, hiddenCommands } from "../commands";
import { useHistory } from "./useHistory";

let idCounter = 0;
const nextId = () => {
  idCounter += 1;
  return idCounter;
};

/**
 * Owns all terminal state: the scrollback buffer, command history,
 * theme, and the "matrix mode" flag. Exposes everything TerminalInput
 * and Terminal need to render and react to user input.
 */
export function useTerminal() {
  const [lines, setLines] = useState([]);
  const [theme, setThemeState] = useState(null);
  const [matrixMode, setMatrixMode] = useState(false);
  const history = useHistory();
  const bootDoneRef = useRef(false);

  const appendLines = useCallback((content, type = "output") => {
    setLines((prev) => [...prev, { id: nextId(), type, content }]);
  }, []);

  const clearScreen = useCallback(() => {
    setLines([]);
  }, []);

  const setTheme = useCallback((vars) => {
    setThemeState(vars);
  }, []);

  const markBootDone = useCallback(() => {
    bootDoneRef.current = true;
  }, []);

  const execute = useCallback(
    (rawInput) => {
      const trimmed = rawInput.trim();

      // Always echo the command the user typed, prompt-style.
      appendLines(trimmed, "echo");

      if (!trimmed) return;

      history.push(trimmed);

      const [cmd, ...args] = trimmed.split(/\s+/);
      const lowerCmd = cmd.toLowerCase();

      if (lowerCmd === "matrix") {
        setMatrixMode(true);
        return;
      }

      if (hiddenCommands[lowerCmd]) {
        appendLines(hiddenCommands[lowerCmd].run(args), "output");
        return;
      }

      const command = commandRegistry[lowerCmd];
      if (!command) {
        appendLines(['Command not found.', "", 'Type "help" to view available commands.'], "error");
        return;
      }

      const result = command.run(args, {
        clearScreen,
        setTheme,
        commandNames,
      });

      if (result && result.length) {
        appendLines(result, "output");
      }
    },
    [appendLines, clearScreen, history, setTheme]
  );

  const stopMatrix = useCallback(() => setMatrixMode(false), []);

  return {
    lines,
    appendLines,
    clearScreen,
    execute,
    history,
    theme,
    matrixMode,
    stopMatrix,
    markBootDone,
    bootDone: bootDoneRef.current,
  };
}
