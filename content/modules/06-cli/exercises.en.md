## A careful session

Write the launch command that allows tests (npm test) and read-only git, but denies git push and npm publish.

<!-- solution -->
`copilot --allow-tool 'shell(npm test)' --allow-tool 'shell(git status)' --allow-tool 'shell(git diff)' --deny-tool 'shell(git push)' --deny-tool 'shell(npm publish)'`. Denials take precedence; anything else triggers an approval request. Then check with /permissions.

## A big task

You must rename a business concept across 40 files. Describe your CLI session end to end.

<!-- solution -->
Run copilot in the repo, switch to plan mode with Shift+Tab and ask for the list of files and the order of changes. Approve the plan, work in batches and run the tests after each batch. Use /compact if the context fills up, /diff to review, then commit. If the task can run without you, /delegate hands it to the cloud agent.
