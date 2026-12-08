## Transformer une demande récurrente

Chaque vendredi, vous demandez à Copilot de résumer les pull requests fusionnées de la semaine. Écrivez le fichier de prompt.

<!-- solution -->
`.github/prompts/resume-semaine.prompt.md` : « Liste les pull requests fusionnées depuis lundi. Pour chacune : titre, auteur, impact utilisateur en une phrase. Regroupe par thème (fonctionnalité, correctif, technique). Termine par les risques à surveiller. » Une seule tâche, une sortie au format fixe.

## Concevoir un agent en lecture seule

Définissez un agent qui relit la couverture de tests d'une pull request sans rien modifier.

<!-- solution -->
`.github/agents/relecteur-tests.md` avec `description: Vérifie que chaque changement de code a ses tests et signale les cas non couverts.`, `tools: ["read", "search"]` pour interdire l'écriture, puis un corps qui fixe le format : fichier, cas manquant, test proposé. Pas d'outil d'exécution ni d'écriture.
