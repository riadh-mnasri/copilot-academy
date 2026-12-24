---
title: "Custom instructions"
summary: "Write the repo's instructions once: copilot-instructions.md, targeted files with applyTo, and AGENTS.md."
icon: FileText
level: intermediate
minutes: 20
objectives:
  - "Write a useful .github/copilot-instructions.md"
  - "Target instructions by file type with applyTo"
  - "Exclude an agent with excludeAgent"
  - "Understand the precedence of instructions"
takeaways:
  - "The .github/copilot-instructions.md file applies to every request made in the repo."
  - "A .instructions.md file with applyTo only activates for files that match the pattern."
  - "AGENTS.md is read by agents; the file closest to the code wins."
  - "Personal instructions win over the repo's, which win over the organization's."
---

Without instructions, Copilot guesses your conventions from the code it sees. With an instructions file, you write them once and they travel with every request: chat, agent, code review.

## The repo file

Create `.github/copilot-instructions.md` at the repo root. It is free-form Markdown, read for every request made in this repo.

```markdown
This repo is a Spring Boot 4 API in Java 25.

- Build: `./gradlew build`; test: `./gradlew test`.
- Hexagonal architecture: the domain depends on no framework.
- Tests follow Given / When / Then with AssertJ.
- Never edit an existing Flyway migration: create a new one.
```

> [!TIP] What works
> Checkable facts (exact commands, versions, prohibitions) rather than generalities like "write clean code". An instruction you cannot check is useless.

## Targeting with applyTo

For rules specific to part of the code, create files in `.github/instructions/`, named `NAME.instructions.md`. The `applyTo` header sets the files concerned:

```markdown
---
applyTo: "**/*.ts,**/*.tsx"
---
React components as functions, typed props, no any.
```

These instructions only activate when Copilot works on a file that matches the pattern. The `excludeAgent` header removes an instructions file from a specific agent: `"code-review"` for code review, `"cloud-agent"` for the cloud agent.

## AGENTS.md and other formats

Copilot's agents also read `AGENTS.md`, the format shared by several tools. You can place one per folder: **the closest** to the edited file wins. The cloud agent also accepts `CLAUDE.md` or `GEMINI.md` at the root.

> [!EXAMPLE] A monorepo
> `AGENTS.md` at the root for shared rules, `apps/web/AGENTS.md` for the front end, `apps/api/AGENTS.md` for the back end. An agent editing `apps/api/` follows the back-end rules.

## Who wins

Three levels coexist:

1. **personal** instructions (yours, for all your repos);
2. **repo** instructions;
3. **organization** instructions.

On conflict, this order decides: personal, then repo, then organization. In Copilot CLI, personal instructions live in `~/.copilot/copilot-instructions.md`.

To use them in your cloud sessions, put them in the `.copilot` folder of your dotfiles repository, then turn on **Sync your customizations to the cloud** in Copilot settings (since December 17, 2026). Your personal skills and agents follow too. [Documentation](https://docs.github.com/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/personalize-cloud-sessions).

> [!WARNING] Keep it short
> A two-page file gets diluted. Keep the essentials in `copilot-instructions.md` and move the rest into targeted files.
