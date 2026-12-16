---
title: "The cloud agent"
summary: "Hand an issue to Copilot, which works in its own environment and opens a pull request for review."
icon: Cloud
level: advanced
minutes: 20
objectives:
  - "Assign an issue to the cloud agent"
  - "Know who enables the agent in an organization"
  - "Write an issue the agent can succeed at"
  - "Review and iterate on the pull request"
takeaways:
  - "You hand over a task by assigning the issue to Copilot, or from the github.com/copilot/agents page."
  - "The agent works in an isolated environment with a firewall on by default, then opens a pull request."
  - "On Business and Enterprise, an administrator must enable the agent first."
  - "The agent's pull request is reviewed like a colleague's: branch protection rules apply."
---

The cloud agent works without your machine. You hand it an issue, it prepares an environment, reads the repo, codes, runs the tests, then opens a pull request. You get notified when it is done.

## Handing over a task

Three paths lead to the same result:

1. On a GitHub issue, under **Assignees**, pick **Copilot**.
2. From the **github.com/copilot/agents** page, describe the task and pick the repo.
3. From the terminal, `/delegate` in Copilot CLI (module 06).

```mermaid
flowchart LR
  T[Issue] --> A[Assigned to Copilot]
  A --> E[Isolated environment]
  E --> C[Code and tests]
  C --> P[Pull request]
  P --> R[Human review]
  R -->|comments| E
```

## Writing an issue the agent can succeed at

The agent only has the issue, the repo and its instructions (module 03). A good issue contains:

- the **expected result**, observable;
- the likely **location** (folder, file, component);
- the **done criterion**: which tests must pass, which behaviour to check;
- the **limits**: what not to touch.

> [!EXAMPLE] Before, after
> Before: "sorting is broken". After: "On /orders, sorting by date puts orders without a date first. They must go last. Code in `src/orders/sort.ts`. Add a test in `sort.test.ts`; `npm test` must pass. Do not change the API."

## Security and administration

- On **Business** and **Enterprise**, the cloud agent is off until an administrator enables it.
- The agent's environment has a **firewall on by default**: internet access is limited, which reduces the risk of code leaks or malicious downloads.
- The pull request follows your usual rules: required review, CI checks, branch protection.

> [!WARNING] Do not merge without reading
> The agent can produce code that passes the tests without meeting the need. Review the diff, run the app if needed, as for any contribution.

## Testing in the cloud sandbox

Since December 15, 2026, a cloud session does more than produce a diff:

- a **file browser** to browse, upload and download files (Copilot app, VS Code, github.com);
- a **terminal** in the sandbox (github.com, GitHub Mobile, Copilot app);
- **port forwarding** to open the web app or API the agent started (phased rollout in December on all plans);
- connection to a **Tailscale** network with the `COPILOT_TAILSCALE_AUTH_KEY` agent secret;
- **computer use**: the agent can drive a graphical interface in the cloud session.

> [!TIP] Check before you review
> Ask the agent to start the app and open the forwarded port: you validate real behavior, not just the diff.

## Iterating

If the result is not right, leave a review comment on the pull request mentioning `@copilot`: the agent picks the task back up and pushes new commits. Precise comments ("the function must also handle null dates, add the test") work better than a plain "it doesn't work".
