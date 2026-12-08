## Brancher un navigateur

Écrivez le .vscode/mcp.json qui ajoute le serveur Playwright, puis la première demande de test que vous ferez.

<!-- solution -->
`{"servers": {"playwright": {"command": "npx", "args": ["@playwright/mcp@latest"]}}}`. Première demande, en mode Agent : « Ouvre http://localhost:3000, donne-moi le titre de la page et la liste des liens du menu. » On vérifie que le serveur démarre et que les réponses sont exactes avant de lui confier un vrai test.

## Évaluer un serveur

Un collègue propose un serveur MCP trouvé sur un forum, qui donne accès en écriture à la base de production. Listez vos questions avant d'accepter.

<!-- solution -->
Qui le publie et le maintient ? Le code est-il lisible et la version figée ? A-t-on besoin d'écrire, ou la lecture suffit-elle ? Peut-on le brancher sur une base de test ou un compte en lecture seule ? La politique MCP de l'organisation l'autorise-t-elle ? Par défaut : refuser l'écriture sur la production.
