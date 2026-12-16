---
title: "Code review and administration"
summary: "Ask Copilot for a review, automate it with a ruleset, pick the effort level and manage costs."
icon: ShieldCheck
level: advanced
minutes: 20
objectives:
  - "Request a Copilot review on a pull request"
  - "Automate review with a ruleset"
  - "Pick an effort level for the stakes"
  - "Govern usage with policies and credits"
takeaways:
  - "You request a review by adding Copilot under Reviewers."
  - "The Automatically request Copilot code review ruleset rule triggers it on every pull request."
  - "Four effort levels: Lite, Balanced (default), Max and Adaptive, from about $0.25 to $10 per review."
  - "Administrators control models, MCP, the cloud agent and the credit budget."
---

Copilot's review does not replace a human reviewer. It catches common mistakes early (missed cases, classic flaws, inconsistencies) so the human review can focus on design.

## Requesting a review

On a pull request, under **Reviewers**, pick **Copilot**. It leaves comments on the relevant lines, often with a suggested fix you can apply in one click. Since December 2026, the review also analyses dependency changes.

The repo's instructions (module 03) apply to the review. An `.instructions.md` file can target specific review rules, or opt out with `excludeAgent: "code-review"`.

## Automating

Two ways to stop thinking about it:

- **for yourself**: in your personal Copilot settings, turn on automatic review of your pull requests;
- **for a repo or an organization**: create a ruleset with the **"Automatically request Copilot code review"** rule.

> [!TIP] Start with one repo
> Turn the ruleset on for a pilot repo for two weeks, measure the rate of useful comments, then extend.

## Effort levels

| Effort | Indicative cost per review | When to use it |
|---|---|---|
| Lite | about $0.25 | Small pull requests, simple fixes |
| Balanced | about $1.50 | The default, fits most changes |
| Max | about $10 | Critical code: payments, authentication, security |
| Adaptive | variable | Copilot picks Lite, Balanced or Max per pull request; default from January 14, 2027 |

Amounts come out of credits (1 credit = $0.01). A team opening 200 pull requests a month on Balanced uses about $300 of credits for review alone.

Since December 15, 2026, Adaptive and Max are generally available. Max runs independent review passes with models from different providers. On January 14, 2027, the default level changes from Balanced to Adaptive.

## Security scans

The review can also run three scans, generally available since December 15, 2026 and **off by default**: Secret Protection AI Scan (exposed secrets), dependency vulnerabilities and license compliance. Comments can be filtered by severity since December 9.

> [!WARNING] Max everywhere is expensive
> Keep Max for sensitive folders. A ruleset per critical folder or repo avoids paying the top level for a typo.

## Administering Copilot

On Business and Enterprise, organization administrators decide:

- which **models** are available;
- the **MCP policy** (off by default, module 05);
- whether the **cloud agent** is enabled (module 07);
- the **budget**: tracking credit usage per user.

> [!KEY] Remember
> Copilot review is a fast first filter. Keep a required human review, match effort to the stakes and watch credits during the first month.
