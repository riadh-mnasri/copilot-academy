---
title: "Copilot dans l'IDE"
summary: "Complétions, modes de chat, participants, variables de contexte et commandes slash dans VS Code."
icon: MessagesSquare
level: beginner
minutes: 20
objectives:
  - "Accepter, refuser et guider une complétion"
  - "Choisir entre les modes Ask, Plan, Agent et Edit"
  - "Donner le bon contexte avec # et @"
  - "Utiliser les commandes slash courantes"
takeaways:
  - "Un commentaire clair et un nom de fonction explicite guident mieux la complétion qu'un long prompt."
  - "Ask pour comprendre, Plan pour préparer, Agent pour exécuter."
  - "Les variables comme #file et #selection disent à Copilot quoi regarder."
  - "Les participants @github, @terminal et @vscode apportent un savoir spécialisé."
---

Dans VS Code, Copilot s'installe avec l'extension GitHub Copilot puis une connexion à votre compte GitHub. Deux usages cohabitent : les complétions pendant que vous tapez et le panneau de chat.

## Les complétions

Copilot propose la suite du code en gris. **Tab** accepte, **Échap** refuse, et vous pouvez continuer à taper pour l'orienter.

> [!TIP] Guider sans prompt
> Écrivez d'abord un commentaire qui décrit l'intention et un nom de fonction explicite. `// renvoie les commandes non payées depuis plus de 30 jours` suivi de `function overdueOrders(` donne une meilleure proposition qu'un nom vague.

Les fichiers ouverts servent de contexte. Ouvrir le fichier de types ou un exemple similaire améliore souvent la suggestion.

## Les modes du chat

| Mode | Usage |
|---|---|
| Ask | Poser une question, comprendre du code, sans modifier de fichier |
| Plan | Obtenir un plan d'implémentation à relire avant de coder |
| Agent | Laisser Copilot modifier plusieurs fichiers et lancer des commandes |
| Edit | Modifier un ensemble de fichiers choisi, de façon plus encadrée |

En mode Agent, Copilot demande votre accord avant de lancer une commande dans le terminal. Lisez la commande avant d'accepter.

```mermaid
flowchart LR
  A[Ask : comprendre] --> P[Plan : préparer]
  P --> G[Agent : exécuter]
  G --> R[Vous : relire le diff]
```

## Donner du contexte

Les **variables** commencent par `#` et désignent ce qu'il faut regarder :

- `#file` : un fichier précis ; `#selection` : le code sélectionné ;
- `#function`, `#class`, `#block`, `#line` : un morceau ciblé ;
- `#path`, `#project`, `#sym`, `#comment` : un chemin, le projet, un symbole, un commentaire.

Les **participants** commencent par `@` et apportent un domaine :

- `@github` : le savoir de GitHub (dépôts, tickets, pull requests) ;
- `@terminal` : le terminal intégré et ses commandes ;
- `@vscode` : l'éditeur lui-même, ses réglages et commandes.

## Les commandes slash

| Commande | Effet |
|---|---|
| `/explain` | Expliquer le code sélectionné |
| `/fix` | Proposer une correction |
| `/tests` | Générer des tests |
| `/fixTestFailure` | Corriger un test qui échoue |
| `/new` | Créer un nouveau projet ou fichier |
| `/clear` | Repartir d'une conversation vide |
| `/help` | Afficher l'aide |

> [!KEY] À retenir
> Une bonne demande dit quoi faire, sur quoi (`#file`, `#selection`) et comment vérifier (« les tests de `billing` passent »).
