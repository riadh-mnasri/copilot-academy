---
title: "L'agent cloud"
summary: "Confier un ticket à Copilot, qui travaille dans son propre environnement et ouvre une pull request à relire."
icon: Cloud
level: advanced
minutes: 20
objectives:
  - "Assigner un ticket à l'agent cloud"
  - "Savoir qui active l'agent dans une organisation"
  - "Écrire un ticket que l'agent peut réussir"
  - "Relire et faire itérer la pull request"
takeaways:
  - "On confie une tâche en assignant le ticket à Copilot, ou depuis la page github.com/copilot/agents."
  - "L'agent travaille dans un environnement isolé avec un pare-feu actif par défaut, puis ouvre une pull request."
  - "En Business et Enterprise, un administrateur doit d'abord activer l'agent."
  - "La pull request de l'agent se relit comme celle d'un collègue : les règles de protection de branche s'appliquent."
---

L'agent cloud travaille sans votre machine. Vous lui confiez un ticket, il prépare un environnement, lit le dépôt, code, lance les tests, puis ouvre une pull request. Vous êtes prévenu quand il a fini.

## Confier une tâche

Trois chemins mènent au même résultat :

1. Sur un ticket GitHub, dans **Assignees**, choisissez **Copilot**.
2. Depuis la page **github.com/copilot/agents**, décrivez la tâche et choisissez le dépôt.
3. Depuis le terminal, `/delegate` dans Copilot CLI (module 06).

```mermaid
flowchart LR
  T[Ticket] --> A[Assigné à Copilot]
  A --> E[Environnement isolé]
  E --> C[Code et tests]
  C --> P[Pull request]
  P --> R[Revue humaine]
  R -->|commentaires| E
```

## Écrire un ticket que l'agent peut réussir

L'agent n'a que le ticket, le dépôt et ses consignes (module 03). Un bon ticket contient :

- le **résultat attendu**, observable ;
- l'**emplacement** probable (dossier, fichier, composant) ;
- le **critère de fin** : quels tests doivent passer, quel comportement vérifier ;
- les **limites** : ce qu'il ne faut pas toucher.

> [!EXAMPLE] Avant, après
> Avant : « le tri ne marche pas ». Après : « Sur /commandes, le tri par date place les commandes sans date en premier. Elles doivent aller à la fin. Code dans `src/orders/sort.ts`. Ajouter un test dans `sort.test.ts` ; `npm test` doit passer. Ne pas modifier l'API. »

## Sécurité et administration

- En **Business** et **Enterprise**, l'agent cloud est désactivé tant qu'un administrateur ne l'a pas activé.
- L'environnement de l'agent a un **pare-feu actif par défaut** : l'accès à internet est limité, ce qui réduit le risque de fuite de code ou de téléchargement malveillant.
- La pull request suit vos règles habituelles : relecture obligatoire, contrôles de CI, protection de branche.

> [!WARNING] Ne fusionnez pas sans lire
> L'agent peut produire un code qui passe les tests sans répondre au besoin. Relisez le diff, lancez l'application si nécessaire, comme pour n'importe quelle contribution.

## Tester dans le bac à sable cloud

Depuis le 15 décembre 2026, une session cloud ne se limite plus à produire un diff :

- un **navigateur de fichiers** pour parcourir, envoyer et télécharger des fichiers (app Copilot, VS Code, github.com) ;
- un **terminal** dans le bac à sable (github.com, GitHub Mobile, app Copilot) ;
- la **redirection de ports** pour ouvrir l'application web ou l'API lancée par l'agent (déploiement progressif en décembre sur tous les plans) ;
- la connexion à un réseau **Tailscale** avec le secret d'agent `COPILOT_TAILSCALE_AUTH_KEY` ;
- le **computer use** : l'agent peut piloter une interface graphique dans la session cloud.

> [!TIP] Vérifier avant de relire
> Demandez à l'agent de démarrer l'application et ouvrez le port redirigé : vous validez le comportement réel, pas seulement le diff.

## Faire itérer

Si le résultat ne convient pas, laissez un commentaire de revue sur la pull request en mentionnant `@copilot` : l'agent reprend la tâche et pousse de nouveaux commits. Des commentaires précis (« la fonction doit aussi gérer les dates nulles, ajoute le test ») donnent de meilleurs résultats qu'un simple « ça ne marche pas ».
