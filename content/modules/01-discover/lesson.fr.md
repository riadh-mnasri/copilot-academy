---
title: "Découvrir GitHub Copilot"
summary: "Ce que fait Copilot, où on le trouve, quelles offres existent et comment choisir un modèle."
icon: Compass
level: beginner
minutes: 15
objectives:
  - "Distinguer complétion, chat et agent"
  - "Situer les surfaces : IDE, CLI, github.com"
  - "Lire une offre en crédits mensuels"
  - "Choisir un modèle selon la tâche"
takeaways:
  - "Copilot va de la complétion ligne à ligne jusqu'à l'agent qui ouvre une pull request."
  - "Le même compte donne accès à l'IDE, au CLI et aux fonctions de github.com."
  - "Les offres payantes donnent des complétions illimitées et un budget de crédits mensuel, remis à zéro le 1er du mois."
  - "Le choix Auto du modèle coûte 10 % de crédits en moins ; Free et Student n'ont que la sélection automatique."
---

GitHub Copilot est l'assistant de code de GitHub. Il a commencé par compléter du code dans l'éditeur. Il couvre aujourd'hui tout le trajet d'une modification : la suggestion dans l'IDE, la conversation, l'agent qui modifie plusieurs fichiers, puis la revue de la pull request.

> [!INTUITION] Trois niveaux d'aide
> La **complétion** termine ce que vous tapez. Le **chat** répond et propose du code. L'**agent** reçoit un objectif, agit sur plusieurs fichiers, lance des commandes et revient avec un résultat à relire.

## Complétion, chat, agent

| Niveau | Ce que vous faites | Ce que fait Copilot |
|---|---|---|
| Complétion | Vous tapez du code | Il propose la suite en gris, Tab pour accepter |
| Chat | Vous posez une question | Il explique, propose un extrait, corrige |
| Agent | Vous fixez un objectif | Il planifie, modifie, teste, itère |

Plus vous montez, plus Copilot agit seul et plus la relecture compte. Un agent qui modifie dix fichiers se relit comme la pull request d'un collègue.

## Les surfaces

- **Dans l'IDE** (VS Code, Visual Studio, JetBrains, Xcode et d'autres) : complétions, chat et modes Ask, Plan et Agent.
- **Dans le terminal** : Copilot CLI, lancé avec la commande `copilot`.
- **Sur github.com** : chat, agent cloud à qui l'on assigne un ticket, revue de code des pull requests.

Les consignes que vous écrivez pour le dépôt (module 03) servent sur toutes ces surfaces. C'est ce qui rend l'outil cohérent pour une équipe.

## Offres et crédits

| Offre | Prix mensuel | Crédits inclus |
|---|---|---|
| Free | 0 $ | complétions limitées à 2 000 par mois |
| Pro | 10 $ | 1 500 |
| Pro+ | 39 $ | 7 000 |
| Max | 100 $ | 20 000 |
| Business | 19 $ par utilisateur | 1 900 |
| Enterprise | 39 $ par utilisateur | 3 900 |

Un crédit vaut 0,01 $. Le chat, les agents et la revue consomment des crédits selon les tokens utilisés et le modèle. Le compteur revient à zéro le 1er du mois. Les complétions restent illimitées sur les offres payantes. Il existe aussi une offre Student.

> [!WARNING] Les prix bougent
> Ces chiffres sont ceux de décembre 2026. Vérifiez la page officielle des offres avant de budgéter une équipe.

## Choisir un modèle

Copilot donne accès à plusieurs familles de modèles : GPT (OpenAI), Claude (Anthropic), Gemini (Google), MAI Code (Microsoft) et d'autres. Le sélecteur se trouve sous la zone de chat.

- **Auto** choisit pour vous et coûte 10 % de crédits en moins. C'est le bon réglage par défaut.
- Un modèle rapide suffit pour expliquer du code ou écrire un test simple.
- Un modèle plus puissant se justifie pour une refonte sur plusieurs fichiers ou un bug subtil.

Sur Free et Student, seule la sélection automatique est disponible. En entreprise, un administrateur peut restreindre la liste des modèles.

> [!KEY] À retenir
> Commencez en Auto, changez de modèle quand une tâche résiste, et surveillez la consommation de crédits les premières semaines.
