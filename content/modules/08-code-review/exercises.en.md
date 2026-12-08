## Estimate a review budget

A team opens 120 pull requests a month: 80 small, 35 regular and 5 on the authentication module. Propose an effort level per group and estimate the cost.

<!-- solution -->
Lite for the 80 small ones (80 × $0.25 = $20), Balanced for the 35 regular ones (35 × $1.50 = $52.50), Max for the 5 sensitive ones (5 × $10 = $50). Total: about $122.50, or 12,250 credits. A ruleset per folder or repo applies these levels without thinking about it.

## Roll out automatic review

Describe rolling out Copilot review in an organization with 6 repos.

<!-- solution -->
Pick a pilot repo and create the "Automatically request Copilot code review" ruleset on Balanced. Add the repo's review rules to the instructions. After two weeks, measure useful comments and false positives, adjust the instructions, then extend the ruleset to the organization. Keep a required human review in branch protection.
