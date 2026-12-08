---
title: "Copilot in the IDE"
summary: "Completions, chat modes, participants, context variables and slash commands in VS Code."
icon: MessagesSquare
level: beginner
minutes: 20
objectives:
  - "Accept, reject and steer a completion"
  - "Pick between the Ask, Plan, Agent and Edit modes"
  - "Give the right context with # and @"
  - "Use the common slash commands"
takeaways:
  - "A clear comment and an explicit function name steer completion better than a long prompt."
  - "Ask to understand, Plan to prepare, Agent to execute."
  - "Variables like #file and #selection tell Copilot what to look at."
  - "The @github, @terminal and @vscode participants bring specialised knowledge."
---

In VS Code, Copilot is installed with the GitHub Copilot extension and a sign-in to your GitHub account. Two uses live side by side: completions while you type and the chat panel.

## Completions

Copilot suggests the next code in grey. **Tab** accepts, **Esc** rejects, and you can keep typing to steer it.

> [!TIP] Steer without a prompt
> Write a comment describing the intent and an explicit function name first. `// returns orders unpaid for more than 30 days` followed by `function overdueOrders(` gives a better suggestion than a vague name.

Open files act as context. Opening the types file or a similar example often improves the suggestion.

## Chat modes

| Mode | Use |
|---|---|
| Ask | Ask a question, understand code, without editing files |
| Plan | Get an implementation plan to review before coding |
| Agent | Let Copilot edit several files and run commands |
| Edit | Edit a chosen set of files, in a more controlled way |

In Agent mode, Copilot asks for your approval before running a terminal command. Read the command before accepting.

```mermaid
flowchart LR
  A[Ask: understand] --> P[Plan: prepare]
  P --> G[Agent: execute]
  G --> R[You: review the diff]
```

## Giving context

**Variables** start with `#` and point at what to look at:

- `#file`: a specific file; `#selection`: the selected code;
- `#function`, `#class`, `#block`, `#line`: a targeted piece;
- `#path`, `#project`, `#sym`, `#comment`: a path, the project, a symbol, a comment.

**Participants** start with `@` and bring a domain:

- `@github`: GitHub knowledge (repos, issues, pull requests);
- `@terminal`: the integrated terminal and its commands;
- `@vscode`: the editor itself, its settings and commands.

## Slash commands

| Command | Effect |
|---|---|
| `/explain` | Explain the selected code |
| `/fix` | Propose a fix |
| `/tests` | Generate tests |
| `/fixTestFailure` | Fix a failing test |
| `/new` | Create a new project or file |
| `/clear` | Start from an empty conversation |
| `/help` | Show help |

> [!KEY] Remember
> A good request says what to do, on what (`#file`, `#selection`) and how to check it ("the `billing` tests pass").
