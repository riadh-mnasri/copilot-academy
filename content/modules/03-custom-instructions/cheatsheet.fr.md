**Dépôt** : `.github/copilot-instructions.md`, lu pour toutes les demandes.

**Ciblé** : `.github/instructions/NOM.instructions.md` avec `applyTo: "**/*.ts,**/*.tsx"`.

**Exclure** : `excludeAgent: "code-review"` ou `"cloud-agent"`.

**Agents** : `AGENTS.md`, le plus proche l'emporte ; `CLAUDE.md` ou `GEMINI.md` acceptés à la racine par l'agent cloud.

**Priorité** : personnel, puis dépôt, puis organisation. CLI : `~/.copilot/copilot-instructions.md`.
