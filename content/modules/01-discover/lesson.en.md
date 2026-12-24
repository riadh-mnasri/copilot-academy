---
title: "Discover GitHub Copilot"
summary: "What Copilot does, where you find it, which plans exist and how to choose a model."
icon: Compass
level: beginner
minutes: 15
objectives:
  - "Tell completion, chat and agent apart"
  - "Place the surfaces: IDE, CLI, github.com"
  - "Read a plan in monthly credits"
  - "Choose a model for the task"
takeaways:
  - "Copilot spans line-by-line completion up to an agent that opens a pull request."
  - "The same account gives access to the IDE, the CLI and github.com features."
  - "Paid plans include unlimited completions and a monthly credit budget, reset on the 1st."
  - "Auto model selection costs 10% fewer credits; Free and Student only get automatic selection."
---

GitHub Copilot is GitHub's coding assistant. It started by completing code in the editor. Today it covers the whole path of a change: the suggestion in the IDE, the conversation, the agent that edits several files, then the pull request review.

> [!INTUITION] Three levels of help
> **Completion** finishes what you type. **Chat** answers and proposes code. The **agent** gets a goal, works across several files, runs commands and comes back with a result to review.

## Completion, chat, agent

| Level | What you do | What Copilot does |
|---|---|---|
| Completion | You type code | It suggests the rest in grey, Tab to accept |
| Chat | You ask a question | It explains, proposes a snippet, fixes |
| Agent | You set a goal | It plans, edits, tests, iterates |

The higher you go, the more Copilot acts alone and the more the review matters. An agent that edits ten files is reviewed like a colleague's pull request.

## The surfaces

- **In the IDE** (VS Code, Visual Studio, JetBrains, Xcode and others): completions, chat and the Ask, Plan and Agent modes.
- **In the terminal**: Copilot CLI, started with the `copilot` command.
- **On github.com**: chat, a cloud agent you assign issues to, pull request code review.

The instructions you write for the repo (module 03) apply on all these surfaces. That is what makes the tool consistent for a team.

## Plans and credits

| Plan | Monthly price | Included credits |
|---|---|---|
| Free | $0 | completions capped at 2,000 per month |
| Pro | $10 | 1,500 |
| Pro+ | $39 | 7,000 |
| Max | $100 | 20,000 |
| Business | $19 per user | 1,900 |
| Enterprise | $39 per user | 3,900 |

One credit is worth $0.01. Chat, agents and review use credits based on tokens and model. The counter resets on the 1st of the month. Completions stay unlimited on paid plans. There is also a Student plan.

> [!WARNING] Prices change
> These figures are from December 2026. Check the official plans page before budgeting for a team.

## Choosing a model

Copilot gives access to several model families: GPT (OpenAI), Claude (Anthropic), Gemini (Google), MAI Code (Microsoft) and others. The picker sits under the chat box.

- **Auto** chooses for you and costs 10% fewer credits. It is the right default.
- A fast model is enough to explain code or write a simple test.
- A stronger model pays off for a multi-file refactor or a subtle bug.

On Free and Student, only automatic selection is available. In a company, an administrator can restrict the model list.

> [!KEY] Remember
> Start with Auto, switch models when a task resists, and watch credit usage during the first weeks.
