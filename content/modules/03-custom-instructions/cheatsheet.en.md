**Repo**: `.github/copilot-instructions.md`, read for every request.

**Targeted**: `.github/instructions/NAME.instructions.md` with `applyTo: "**/*.ts,**/*.tsx"`.

**Exclude**: `excludeAgent: "code-review"` or `"cloud-agent"`.

**Agents**: `AGENTS.md`, the closest wins; `CLAUDE.md` or `GEMINI.md` accepted at the root by the cloud agent.

**Precedence**: personal, then repo, then organization. CLI: `~/.copilot/copilot-instructions.md`.
