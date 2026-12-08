---
title: "Prompts, agents, skills et hooks"
summary: "Transformer les demandes répétées en outils d'équipe : fichiers de prompt, agents personnalisés, skills et hooks."
icon: Wand2
level: intermediate
minutes: 20
objectives:
  - "Écrire un fichier de prompt réutilisable"
  - "Définir un agent personnalisé et ses outils"
  - "Organiser un skill dans son dossier"
  - "Savoir à quoi sert un hook"
takeaways:
  - "Un fichier .prompt.md rend une demande fréquente réutilisable par toute l'équipe dans l'IDE."
  - "Un agent personnalisé fixe un rôle, des outils et éventuellement un modèle ; sa description est obligatoire."
  - "Un skill est un dossier avec un SKILL.md que Copilot charge quand la tâche s'y prête."
  - "Les hooks déclenchent vos scripts à des moments précis du travail de l'agent."
---

Les consignes (module 03) disent comment travailler. Les fichiers de ce module disent **quoi faire** dans des situations récurrentes. Ils vivent dans le dépôt, donc se relisent et se versionnent comme du code.

## Les fichiers de prompt

Une demande que vous tapez chaque semaine (« prépare la note de version », « ajoute un endpoint avec ses tests ») devient un fichier `.github/prompts/NOM.prompt.md`. Dans le chat de l'IDE, vous l'appelez par son nom au lieu de la réécrire.

```markdown
Ajoute un endpoint REST pour la ressource demandée :
1. contrôleur, service et port dans le domaine ;
2. tests d'intégration du contrôleur ;
3. mise à jour du fichier OpenAPI.
Lance `./gradlew test` et corrige jusqu'à ce que tout passe.
```

> [!TIP] Un prompt, une tâche
> Un fichier de prompt qui fait trois choses différentes se maintient mal. Préférez trois fichiers courts.

## Les agents personnalisés

Un agent personnalisé est un rôle spécialisé : relecteur sécurité, rédacteur de documentation, migrateur de tests. Il se définit dans `.github/agents/NOM.md` (ou `NOM.agent.md`) avec un en-tête :

```markdown
---
name: relecteur-securite
description: Relit un changement sous l'angle sécurité et liste les risques par gravité.
tools: ["read", "search"]
---
Tu es relecteur sécurité. Tu ne modifies aucun fichier.
Pour chaque risque : fichier, ligne, gravité, correction proposée.
```

| Champ | Rôle |
|---|---|
| `description` | Obligatoire : dit quand utiliser l'agent |
| `name` | Nom affiché |
| `tools` | Outils autorisés, à réduire au strict nécessaire |
| `model` | Modèle imposé, si besoin |
| `target` | `vscode` ou `github-copilot` pour limiter la surface |
| `mcp-servers` | Serveurs MCP propres à l'agent |

## Les skills

Un skill regroupe des instructions et des fichiers d'appui pour une tâche précise. C'est un dossier qui contient un `SKILL.md` :

- dans le dépôt : `.github/skills/NOM/SKILL.md` (Copilot lit aussi `.claude/skills` et `.agents/skills`) ;
- pour vous seul : `~/.copilot/skills/NOM/SKILL.md`.

Copilot charge le skill quand la tâche correspond à sa description. Les fichiers placés à côté (modèle de document, script) servent pendant l'exécution.

> [!EXAMPLE] Un skill « release »
> `SKILL.md` décrit les étapes de publication ; un `CHANGELOG.template.md` donne le format ; un script vérifie le numéro de version. L'agent suit la recette au lieu d'improviser.

## Les hooks

Les hooks se déclarent dans `.github/hooks/*.json`. Ils lancent vos propres scripts à des moments précis du travail de l'agent, par exemple avant l'exécution d'un outil. Usage typique : bloquer une commande dangereuse, formater un fichier après modification, journaliser les actions.

> [!WARNING] Un hook exécute du code
> Un hook tourne avec vos droits. Relisez-le comme n'importe quel script du dépôt, et gardez-le court.

## Choisir le bon outil

| Besoin | Outil |
|---|---|
| Une règle permanente | Instructions (module 03) |
| Une demande récurrente lancée à la main | Fichier de prompt |
| Un rôle avec ses propres outils | Agent personnalisé |
| Une recette avec des fichiers d'appui | Skill |
| Un contrôle automatique à chaque action | Hook |
