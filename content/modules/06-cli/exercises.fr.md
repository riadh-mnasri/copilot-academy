## Une session prudente

Écrivez la commande de lancement qui autorise les tests (npm test) et git en lecture, mais interdit git push et npm publish.

<!-- solution -->
`copilot --allow-tool 'shell(npm test)' --allow-tool 'shell(git status)' --allow-tool 'shell(git diff)' --deny-tool 'shell(git push)' --deny-tool 'shell(npm publish)'`. Les interdictions restent prioritaires ; tout le reste déclenche une demande d'accord. Vérifiez ensuite avec /permissions.

## Une grosse tâche

Vous devez renommer un concept métier dans 40 fichiers. Décrivez votre session CLI de bout en bout.

<!-- solution -->
Lancer copilot dans le dépôt, passer en mode plan avec Shift+Tab et demander la liste des fichiers touchés et l'ordre des changements. Valider le plan, travailler par lots en lançant les tests après chaque lot. Utiliser /compact si le contexte se remplit, /diff pour relire, puis committer. Si la tâche peut tourner sans vous, /delegate la confie à l'agent cloud.
