**Prompt** : `.github/prompts/NOM.prompt.md`, appelé depuis le chat de l'IDE.

**Agent** : `.github/agents/NOM.md` ou `NOM.agent.md` ; `description` obligatoire, puis `name`, `tools`, `model`, `target` (`vscode` ou `github-copilot`), `mcp-servers`.

**Skill** : `.github/skills/NOM/SKILL.md` (aussi `.claude/skills`, `.agents/skills`) ou `~/.copilot/skills/`.

**Hook** : `.github/hooks/*.json`, lance un script à un moment précis.

**Choix** : règle permanente = instruction ; demande récurrente = prompt ; rôle = agent ; recette = skill ; contrôle automatique = hook.
