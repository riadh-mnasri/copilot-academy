---
title: "Project 1: roll Copilot out to a team"
summary: "Pick the plan, write the repo instructions, create the first prompts and agents, plug in an MCP server safely."
level: intermediate
modules: [discover, ide-chat, custom-instructions, prompts-agents, mcp]
code: "https://docs.github.com/en/copilot"
---

You lead a team of eight developers. The company just bought Copilot Business. This project lays the foundations so everyone uses it the same way.

## Step 1: frame the plan and the policies

With the administrator, list the policies to set: allowed models, MCP policy (off by default), cloud agent. Set a credit usage target for the first month.

> [!TIP] Checkpoint
> A one-page document states the plan, the policies enabled and who to contact with questions.

## Step 2: write the repo instructions

Create `.github/copilot-instructions.md` with the exact commands (install, test, lint), three checkable conventions and three prohibitions. Add a targeted file in `.github/instructions/` for the front end with `applyTo`.

## Step 3: tool up recurring requests

Find the three requests the team makes most often. Turn each one into a `.github/prompts/NAME.prompt.md` file. Create a read-only custom agent, for example a test reviewer, in `.github/agents/`.

## Step 4: plug in an MCP server

Once the MCP policy is on, add a `.vscode/mcp.json` with a single useful server (for example Playwright to check the UI). Test it by hand before leaving it to the agent.

> [!WARNING] One server at a time
> Each server widens what the agent can do. Add them one by one, from trusted sources, with pinned versions.

## Step 5: train and measure

Run a 30-minute demo: Ask, Plan and Agent modes, the `#file` and `#selection` variables, prompt files. After a month, take stock: credits used, requests that work, instructions to fix.
