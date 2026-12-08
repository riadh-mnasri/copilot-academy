## Turn a recurring request into a file

Every Friday, you ask Copilot to summarise the pull requests merged this week. Write the prompt file.

<!-- solution -->
`.github/prompts/weekly-summary.prompt.md`: "List the pull requests merged since Monday. For each: title, author, user impact in one sentence. Group by theme (feature, fix, technical). End with the risks to watch." One task, a fixed output format.

## Design a read-only agent

Define an agent that reviews the test coverage of a pull request without changing anything.

<!-- solution -->
`.github/agents/test-reviewer.md` with `description: Checks that every code change has its tests and flags uncovered cases.`, `tools: ["read", "search"]` to forbid writing, then a body that fixes the format: file, missing case, proposed test. No execution or write tool.
