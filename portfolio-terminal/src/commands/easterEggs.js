// Hidden commands — intentionally left out of `help` and Tab-autocomplete.
// They still work when typed directly.

export const hidden = {
  sudo: {
    run: () => ["Nice try. Permission denied.", "This incident will be reported. (Not really.)"],
  },
  coffee: {
    run: () => [
      "       ( (",
      "        ) )",
      "     ........",
      "     |      |]",
      "     \\      /",
      "      `----'",
      "",
      "Here's your coffee. Back to work.",
    ],
  },
  hack: {
    run: () => [
      "Initiating hack sequence...",
      "Bypassing firewall......... done",
      "Cracking password............ done",
      "Accessing mainframe............. done",
      "",
      "Just kidding. There is no mainframe.",
    ],
  },
  hello: {
    run: () => ["Hello! Thanks for stopping by. Type 'help' if you get lost."],
  },
  matrix: {
    // Special-cased in useTerminal — triggers a brief animated rain effect
    // rather than returning static lines.
    run: () => [],
    isMatrix: true,
  },
};
