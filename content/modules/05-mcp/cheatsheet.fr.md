**MCP** : standard ouvert ; un serveur expose des outils à l'agent.

**VS Code** : `.vscode/mcp.json`, clé `servers`, chaque serveur avec `command` et `args`.

**Entreprise** : politique MCP désactivée par défaut en Business et Enterprise ; un admin l'active.

**Agent dédié** : champ `mcp-servers` dans `.github/agents/NOM.md`.

**Sécurité** : sources sûres, versions figées, comptes en lecture seule, contenu lu = donnée et non instruction.
