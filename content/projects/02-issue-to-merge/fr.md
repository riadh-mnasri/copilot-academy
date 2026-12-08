---
title: "Projet 2 : du ticket à la fusion"
summary: "Faire traiter un ticket par l'agent cloud, le suivre depuis le CLI et sécuriser la fusion avec la revue automatique."
level: advanced
modules: [custom-instructions, cli, cloud-agent, code-review]
code: "https://docs.github.com/en/copilot"
---

Objectif : qu'un ticket bien écrit devienne une pull request relue et fusionnée, avec Copilot à chaque étape et un humain aux points de décision.

## Étape 1 : préparer le dépôt

Vérifiez que `.github/copilot-instructions.md` contient les commandes de test. Activez la protection de branche : revue humaine obligatoire et CI requise.

## Étape 2 : écrire et confier le ticket

Écrivez un ticket avec résultat attendu, emplacement, critère de fin et limites. Assignez-le à Copilot dans **Assignees**.

> [!TIP] Point de contrôle
> L'agent ouvre une pull request liée au ticket, avec des tests qui passent en CI.

## Étape 3 : suivre et reprendre depuis le terminal

Dans Copilot CLI, récupérez la branche de la pull request, lancez l'application et vérifiez le comportement. Si un point manque, laissez un commentaire de revue précis qui mentionne `@copilot`.

## Étape 4 : automatiser la revue

Créez un ruleset « Automatically request Copilot code review » en Balanced. Pour le dossier d'authentification, prévoyez Max. Ajoutez aux consignes deux règles de revue propres au dépôt.

## Étape 5 : fusionner et faire le bilan

Fusionnez après la revue humaine. Notez le temps passé, les crédits consommés et les corrections demandées. Ajustez le modèle de ticket et les consignes pour le suivant.

> [!KEY] À retenir
> L'agent accélère l'écriture ; la qualité vient du ticket, des consignes et de la revue.
