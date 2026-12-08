---
title: "Project 2: from issue to merge"
summary: "Have the cloud agent handle an issue, follow it from the CLI and secure the merge with automatic review."
level: advanced
modules: [custom-instructions, cli, cloud-agent, code-review]
code: "https://docs.github.com/en/copilot"
---

Goal: turn a well-written issue into a reviewed, merged pull request, with Copilot at each step and a human at the decision points.

## Step 1: prepare the repo

Check that `.github/copilot-instructions.md` contains the test commands. Turn on branch protection: required human review and required CI.

## Step 2: write and hand over the issue

Write an issue with expected result, location, done criterion and limits. Assign it to Copilot under **Assignees**.

> [!TIP] Checkpoint
> The agent opens a pull request linked to the issue, with tests passing in CI.

## Step 3: follow up from the terminal

In Copilot CLI, fetch the pull request branch, run the app and check the behaviour. If something is missing, leave a precise review comment mentioning `@copilot`.

## Step 4: automate review

Create an "Automatically request Copilot code review" ruleset on Balanced. For the authentication folder, plan Max. Add two repo-specific review rules to the instructions.

## Step 5: merge and review the run

Merge after the human review. Note the time spent, the credits used and the fixes requested. Adjust the issue template and the instructions for the next one.

> [!KEY] Remember
> The agent speeds up writing; quality comes from the issue, the instructions and the review.
