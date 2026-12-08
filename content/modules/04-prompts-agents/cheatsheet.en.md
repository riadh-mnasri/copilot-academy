**Prompt**: `.github/prompts/NAME.prompt.md`, called from the IDE chat.

**Agent**: `.github/agents/NAME.md` or `NAME.agent.md`; `description` required, then `name`, `tools`, `model`, `target` (`vscode` or `github-copilot`), `mcp-servers`.

**Skill**: `.github/skills/NAME/SKILL.md` (also `.claude/skills`, `.agents/skills`) or `~/.copilot/skills/`.

**Hook**: `.github/hooks/*.json`, runs a script at a precise moment.

**Choice**: permanent rule = instruction; recurring request = prompt; role = agent; recipe = skill; automatic check = hook.
