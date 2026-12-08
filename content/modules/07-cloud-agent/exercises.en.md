## Rewrite an issue

Rewrite the issue "the profile page is slow" so an agent can handle it.

<!-- solution -->
"On /profile, the `GET /api/users/:id/activity` call takes over 2 s because it loads the whole history. Paginate by 20 items in the API (`src/api/activity.ts`) and the UI (`ProfileActivity.tsx`). Done when: API test on pagination, `npm test` green, response time under 300 ms on the demo database. Do not change the format of returned items."

## Prepare the team

Your organization moves to Business. List what to do before handing the first issues to the cloud agent.

<!-- solution -->
Have an administrator enable the cloud agent; write or review `.github/copilot-instructions.md` and AGENTS.md with the test commands; check branch protection (required review, required CI); pick three simple, well-described issues for a pilot; decide who reviews the agent's pull requests.
