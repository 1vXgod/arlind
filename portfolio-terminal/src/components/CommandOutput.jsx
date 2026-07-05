const PROMPT = "visitor@portfolio:~$";

/**
 * Renders one entry from the scrollback buffer.
 * - "echo": the command the user typed, re-shown with the prompt prefix.
 * - "output": normal command output, one <div> per line.
 * - "error": same as output, styled red for "command not found".
 */
export default function CommandOutput({ type, content }) {
  if (type === "echo") {
    return (
      <div className="prompt-row">
        <span className="prompt-label">{PROMPT}</span>
        <span>{content}</span>
      </div>
    );
  }

  const lines = Array.isArray(content) ? content : [content];
  const className = type === "error" ? "line line--error" : "line";

  return (
    <div>
      {lines.map((line, i) => (
        <div key={i} className={className}>
          {line === "" ? "\u00A0" : line}
        </div>
      ))}
    </div>
  );
}

export { PROMPT };
