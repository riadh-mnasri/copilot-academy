---
title: "Copilot CLI"
summary: "Installer et utiliser Copilot dans le terminal : modes, permissions d'outils, commandes slash et réglages."
icon: Terminal
level: intermediate
minutes: 20
objectives:
  - "Installer Copilot CLI et se connecter"
  - "Passer d'un mode à l'autre avec Shift+Tab"
  - "Accorder ou refuser des outils avec précision"
  - "Utiliser les commandes slash utiles au quotidien"
takeaways:
  - "Copilot CLI s'installe avec npm (Node 22+), Homebrew ou winget, et se lance avec copilot."
  - "Shift+Tab fait passer en mode plan ou en autopilot."
  - "--allow-tool et --deny-tool règlent les permissions outil par outil ; --yolo retire les garde-fous."
  - "/delegate confie la tâche à l'agent cloud, /diff montre les changements, /compact allège le contexte."
---

Copilot CLI amène l'agent dans le terminal. Il lit le dépôt courant, modifie des fichiers et lance des commandes, en vous demandant l'autorisation selon les permissions que vous fixez.

## Installer et se connecter

| Système | Commande |
|---|---|
| Tous (Node 22+) | `npm install -g @github/copilot` |
| macOS | `brew install --cask copilot-cli` |
| Windows | `winget install GitHub.Copilot` |

Lancez ensuite `copilot` dans le dossier du projet. Connectez-vous avec `/login` dans la session ou `copilot login` depuis le shell. Vos consignes personnelles vont dans `~/.copilot/copilot-instructions.md`, vos réglages dans `~/.copilot/settings.json`.

## Les modes

Par défaut, Copilot CLI travaille avec vous pas à pas. **Shift+Tab** fait passer :

- en **mode plan** : il propose un plan d'action à valider avant de toucher au code ;
- en **autopilot** : il enchaîne les étapes sans s'arrêter à chaque question.

> [!TIP] Plan d'abord
> Sur une tâche de plus de quelques fichiers, commencez en mode plan. Corriger un plan coûte moins cher que corriger un diff.

## Les permissions d'outils

Le CLI demande votre accord avant d'utiliser un outil sensible, comme le shell. Vous pouvez décider à l'avance :

```bash
copilot --allow-tool 'shell(git:*)' --deny-tool 'shell(git push)'
```

Cet exemple autorise toutes les commandes git sauf `git push`. Dans la session, `/permissions` affiche et modifie ce qui est accordé.

| Option | Effet |
|---|---|
| `--allow-tool` | Autorise un outil ou un motif de commande |
| `--deny-tool` | Interdit un outil, prioritaire sur une autorisation |
| `--allow-all-tools` | Autorise tous les outils sans demander |
| `--yolo` | Retire les garde-fous : réservé à un environnement jetable |

> [!WARNING] --yolo n'est pas un réglage de confort
> Sans garde-fou, une erreur de l'agent (ou une injection de prompt) s'exécute sur votre machine avec vos droits. Utilisez-le seulement dans un conteneur ou une machine jetable.

## Les commandes slash

| Commande | Usage |
|---|---|
| `/diff` | Voir les changements faits pendant la session |
| `/context` | Voir ce qui occupe le contexte |
| `/compact` | Résumer la conversation pour libérer du contexte |
| `/agent` | Choisir un agent personnalisé |
| `/delegate` | Confier la tâche à l'agent cloud, qui ouvrira une pull request |
| `/fleet` | Lancer plusieurs agents en parallèle |
| `/pr` | Travailler avec les pull requests |
| `/ide` | Se connecter à votre IDE |
| `/permissions` | Gérer les outils autorisés |
