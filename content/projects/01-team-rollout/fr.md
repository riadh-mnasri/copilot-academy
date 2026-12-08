---
title: "Projet 1 : déployer Copilot dans une équipe"
summary: "Choisir l'offre, écrire les consignes du dépôt, créer les premiers prompts et agents, brancher un serveur MCP en toute sécurité."
level: intermediate
modules: [discover, ide-chat, custom-instructions, prompts-agents, mcp]
code: "https://docs.github.com/en/copilot"
---

Vous êtes tech lead d'une équipe de huit développeurs. L'entreprise vient de prendre Copilot Business. Ce projet pose les fondations pour que tout le monde l'utilise de la même façon.

## Étape 1 : cadrer l'offre et les politiques

Listez avec l'administrateur les politiques à régler : modèles autorisés, politique MCP (désactivée par défaut), agent cloud. Fixez un objectif de consommation de crédits pour le premier mois.

> [!TIP] Point de contrôle
> Un document d'une page indique l'offre, les politiques activées et la personne à contacter en cas de question.

## Étape 2 : écrire les consignes du dépôt

Créez `.github/copilot-instructions.md` avec les commandes exactes (installation, tests, lint), trois conventions vérifiables et trois interdits. Ajoutez un fichier ciblé dans `.github/instructions/` pour la partie front avec `applyTo`.

## Étape 3 : outiller les demandes récurrentes

Repérez les trois demandes que l'équipe fait le plus souvent. Transformez chacune en fichier `.github/prompts/NOM.prompt.md`. Créez un agent personnalisé en lecture seule, par exemple un relecteur de tests, dans `.github/agents/`.

## Étape 4 : brancher un serveur MCP

Une fois la politique MCP activée, ajoutez un `.vscode/mcp.json` avec un seul serveur utile (par exemple Playwright pour vérifier l'interface). Testez-le à la main avant de le laisser à l'agent.

> [!WARNING] Un serveur à la fois
> Chaque serveur élargit ce que l'agent peut faire. Ajoutez-les un par un, depuis des sources sûres, avec des versions figées.

## Étape 5 : former et mesurer

Organisez une démonstration de 30 minutes : modes Ask, Plan et Agent, variables `#file` et `#selection`, fichiers de prompt. Après un mois, faites le point : crédits consommés, demandes qui marchent, consignes à corriger.
