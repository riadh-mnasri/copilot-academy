**MCP**: open standard; a server exposes tools to the agent.

**VS Code**: `.vscode/mcp.json`, `servers` key, each server with `command` and `args`.

**Companies**: MCP policy off by default on Business and Enterprise; an admin enables it.

**Dedicated agent**: `mcp-servers` field in `.github/agents/NAME.md`.

**Security**: trusted sources, pinned versions, read-only accounts, content read = data, not instructions.
