---
title: "Prompts, agents, skills and hooks"
summary: "Turn repeated requests into team tools: prompt files, custom agents, skills and hooks."
icon: Wand2
level: intermediate
minutes: 20
objectives:
  - "Write a reusable prompt file"
  - "Define a custom agent and its tools"
  - "Organise a skill in its folder"
  - "Know what a hook is for"
takeaways:
  - "A .prompt.md file makes a frequent request reusable by the whole team in the IDE."
  - "A custom agent sets a role, tools and optionally a model; its description is required."
  - "A skill is a folder with a SKILL.md that Copilot loads when the task fits."
  - "Hooks run your scripts at precise moments of the agent's work."
---

Instructions (module 03) say how to work. The files in this module say **what to do** in recurring situations. They live in the repo, so they get reviewed and versioned like code.

## Prompt files

A request you type every week ("prepare the release note", "add an endpoint with its tests") becomes a `.github/prompts/NAME.prompt.md` file. In the IDE chat, you call it by name instead of retyping it.

```markdown
Add a REST endpoint for the requested resource:
1. controller, service and port in the domain;
2. controller integration tests;
3. update the OpenAPI file.
Run `./gradlew test` and fix until everything passes.
```

> [!TIP] One prompt, one task
> A prompt file that does three different things is hard to maintain. Prefer three short files.

## Custom agents

A custom agent is a specialised role: security reviewer, documentation writer, test migrator. It is defined in `.github/agents/NAME.md` (or `NAME.agent.md`) with a header:

```markdown
---
name: security-reviewer
description: Reviews a change from a security angle and lists risks by severity.
tools: ["read", "search"]
---
You are a security reviewer. You do not edit any file.
For each risk: file, line, severity, proposed fix.
```

| Field | Role |
|---|---|
| `description` | Required: says when to use the agent |
| `name` | Displayed name |
| `tools` | Allowed tools, kept to the strict minimum |
| `model` | Forced model, if needed |
| `target` | `vscode` or `github-copilot` to limit the surface |
| `mcp-servers` | MCP servers specific to the agent |

## Skills

A skill bundles instructions and supporting files for a specific task. It is a folder containing a `SKILL.md`:

- in the repo: `.github/skills/NAME/SKILL.md` (Copilot also reads `.claude/skills` and `.agents/skills`);
- for you only: `~/.copilot/skills/NAME/SKILL.md`.

Copilot loads the skill when the task matches its description. Files placed next to it (document template, script) are used during the run.

> [!EXAMPLE] A "release" skill
> `SKILL.md` describes the publishing steps; a `CHANGELOG.template.md` gives the format; a script checks the version number. The agent follows the recipe instead of improvising.

## Hooks

Hooks are declared in `.github/hooks/*.json`. They run your own scripts at precise moments of the agent's work, for example before a tool runs. Typical uses: block a dangerous command, format a file after an edit, log actions.

> [!WARNING] A hook runs code
> A hook runs with your rights. Review it like any script in the repo, and keep it short.

## Picking the right tool

| Need | Tool |
|---|---|
| A permanent rule | Instructions (module 03) |
| A recurring request started by hand | Prompt file |
| A role with its own tools | Custom agent |
| A recipe with supporting files | Skill |
| An automatic check on every action | Hook |
