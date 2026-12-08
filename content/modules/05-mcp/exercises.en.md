## Plug in a browser

Write the .vscode/mcp.json that adds the Playwright server, then the first test request you will make.

<!-- solution -->
`{"servers": {"playwright": {"command": "npx", "args": ["@playwright/mcp@latest"]}}}`. First request, in Agent mode: "Open http://localhost:3000, give me the page title and the list of menu links." You check that the server starts and the answers are correct before trusting it with a real test.

## Assess a server

A colleague suggests an MCP server found on a forum, with write access to the production database. List your questions before accepting.

<!-- solution -->
Who publishes and maintains it? Is the code readable and the version pinned? Do we need to write, or is reading enough? Can it be plugged into a test database or a read-only account? Does the organization's MCP policy allow it? Default answer: refuse write access to production.
