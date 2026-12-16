---
title: "Revue de code et administration"
summary: "Demander une revue à Copilot, l'automatiser avec un ruleset, choisir le niveau d'effort et piloter les coûts."
icon: ShieldCheck
level: advanced
minutes: 20
objectives:
  - "Demander une revue Copilot sur une pull request"
  - "Automatiser la revue avec un ruleset"
  - "Choisir un niveau d'effort selon l'enjeu"
  - "Encadrer l'usage avec les politiques et les crédits"
takeaways:
  - "On demande une revue en ajoutant Copilot dans Reviewers."
  - "Le ruleset « Automatically request Copilot code review » la déclenche sur chaque pull request."
  - "Quatre niveaux d'effort : Lite, Balanced (par défaut), Max et Adaptive, d'environ 0,25 $ à 10 $ la revue."
  - "Les administrateurs contrôlent les modèles, MCP, l'agent cloud et le budget de crédits."
---

La revue de Copilot ne remplace pas un relecteur humain. Elle attrape tôt les erreurs fréquentes (cas oubliés, failles classiques, incohérences) pour que la revue humaine se concentre sur la conception.

## Demander une revue

Sur une pull request, dans **Reviewers**, choisissez **Copilot**. Il laisse des commentaires sur les lignes concernées, souvent avec une suggestion de correction applicable en un clic. Depuis décembre 2026, la revue analyse aussi les changements de dépendances.

Les consignes du dépôt (module 03) s'appliquent à la revue. Un fichier `.instructions.md` peut cibler des règles de revue précises, ou au contraire s'en exclure avec `excludeAgent: "code-review"`.

## Automatiser

Deux façons de ne plus y penser :

- **pour vous** : dans vos réglages personnels Copilot, activez la revue automatique de vos pull requests ;
- **pour un dépôt ou une organisation** : créez un ruleset avec la règle **« Automatically request Copilot code review »**.

> [!TIP] Commencez par un dépôt
> Activez le ruleset sur un dépôt pilote pendant deux semaines, mesurez le taux de commentaires utiles, puis étendez.

## Les niveaux d'effort

| Effort | Coût indicatif par revue | Quand l'utiliser |
|---|---|---|
| Lite | environ 0,25 $ | Petites pull requests, corrections simples |
| Balanced | environ 1,50 $ | Le défaut, adapté à la plupart des changements |
| Max | environ 10 $ | Code critique : paiement, authentification, sécurité |
| Adaptive | variable | Copilot choisit Lite, Balanced ou Max selon la pull request ; défaut à partir du 14 janvier 2027 |

Les montants sont prélevés sur les crédits (1 crédit = 0,01 $). Une équipe qui ouvre 200 pull requests par mois en Balanced consomme environ 300 $ de crédits pour la revue seule.

Depuis le 15 décembre 2026, Adaptive et Max sont en disponibilité générale. Max enchaîne des passes de revue indépendantes avec des modèles de fournisseurs différents. Le 14 janvier 2027, le niveau par défaut passera de Balanced à Adaptive.

## Les analyses de sécurité

La revue peut aussi lancer trois analyses, en disponibilité générale depuis le 15 décembre 2026 et **désactivées par défaut** : Secret Protection AI Scan (secrets exposés), vulnérabilités des dépendances et conformité des licences. Les commentaires peuvent être filtrés par sévérité depuis le 9 décembre.

> [!WARNING] Max partout coûte cher
> Réservez Max aux dossiers sensibles. Un ruleset par dossier ou par dépôt critique évite de payer le niveau maximal sur une faute de frappe.

## Administrer Copilot

En Business et Enterprise, les administrateurs de l'organisation décident :

- des **modèles** disponibles ;
- de la **politique MCP** (désactivée par défaut, module 05) ;
- de l'activation de l'**agent cloud** (module 07) ;
- du **budget** : suivi de la consommation de crédits par utilisateur.

> [!KEY] À retenir
> La revue Copilot est un premier filtre rapide. Gardez une revue humaine obligatoire, ajustez l'effort à l'enjeu et surveillez les crédits le premier mois.
