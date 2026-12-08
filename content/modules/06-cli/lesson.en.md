---
title: "Copilot CLI"
summary: "Install and use Copilot in the terminal: modes, tool permissions, slash commands and settings."
icon: Terminal
level: intermediate
minutes: 20
objectives:
  - "Install Copilot CLI and sign in"
  - "Switch modes with Shift+Tab"
  - "Grant or deny tools precisely"
  - "Use the everyday slash commands"
takeaways:
  - "Copilot CLI installs with npm (Node 22+), Homebrew or winget, and starts with copilot."
  - "Shift+Tab switches to plan mode or autopilot."
  - "--allow-tool and --deny-tool set permissions tool by tool; --yolo removes the guardrails."
  - "/delegate hands the task to the cloud agent, /diff shows changes, /compact frees context."
---

Copilot CLI brings the agent to the terminal. It reads the current repo, edits files and runs commands, asking for permission according to the rules you set.

## Install and sign in

| System | Command |
|---|---|
| All (Node 22+) | `npm install -g @github/copilot` |
| macOS | `brew install --cask copilot-cli` |
| Windows | `winget install GitHub.Copilot` |

Then run `copilot` in the project folder. Sign in with `/login` inside the session or `copilot login` from the shell. Your personal instructions go in `~/.copilot/copilot-instructions.md`, your settings in `~/.copilot/settings.json`.

## Modes

By default, Copilot CLI works with you step by step. **Shift+Tab** switches:

- to **plan mode**: it proposes an action plan to approve before touching code;
- to **autopilot**: it chains steps without stopping at each question.

> [!TIP] Plan first
> On a task spanning more than a few files, start in plan mode. Fixing a plan is cheaper than fixing a diff.

## Tool permissions

The CLI asks for your approval before using a sensitive tool, such as the shell. You can decide in advance:

```bash
copilot --allow-tool 'shell(git:*)' --deny-tool 'shell(git push)'
```

This example allows every git command except `git push`. In the session, `/permissions` shows and changes what is granted.

| Option | Effect |
|---|---|
| `--allow-tool` | Allows a tool or a command pattern |
| `--deny-tool` | Denies a tool, takes precedence over an allow |
| `--allow-all-tools` | Allows every tool without asking |
| `--yolo` | Removes the guardrails: for a disposable environment only |

> [!WARNING] --yolo is not a comfort setting
> Without guardrails, an agent mistake (or a prompt injection) runs on your machine with your rights. Use it only in a container or a disposable machine.

## Slash commands

| Command | Use |
|---|---|
| `/diff` | See the changes made during the session |
| `/context` | See what fills the context |
| `/compact` | Summarise the conversation to free context |
| `/agent` | Pick a custom agent |
| `/delegate` | Hand the task to the cloud agent, which will open a pull request |
| `/fleet` | Run several agents in parallel |
| `/pr` | Work with pull requests |
| `/ide` | Connect to your IDE |
| `/permissions` | Manage allowed tools |
