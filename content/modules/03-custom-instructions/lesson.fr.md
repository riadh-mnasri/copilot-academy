---
title: "Instructions personnalisées"
summary: "Écrire les consignes du dépôt une fois pour toutes : copilot-instructions.md, fichiers ciblés avec applyTo et AGENTS.md."
icon: FileText
level: intermediate
minutes: 20
objectives:
  - "Écrire un .github/copilot-instructions.md utile"
  - "Cibler des consignes par type de fichier avec applyTo"
  - "Exclure un agent avec excludeAgent"
  - "Comprendre l'ordre de priorité des consignes"
takeaways:
  - "Le fichier .github/copilot-instructions.md s'applique à toutes les demandes faites dans le dépôt."
  - "Un fichier .instructions.md avec applyTo ne s'active que pour les fichiers qui correspondent au motif."
  - "AGENTS.md est lu par les agents ; le fichier le plus proche du code concerné l'emporte."
  - "Les consignes personnelles passent avant celles du dépôt, qui passent avant celles de l'organisation."
---

Sans consignes, Copilot devine vos conventions à partir du code qu'il voit. Avec un fichier d'instructions, vous les écrivez une fois et elles accompagnent chaque demande : chat, agent, revue de code.

## Le fichier du dépôt

Créez `.github/copilot-instructions.md` à la racine du dépôt. C'est du Markdown libre, lu pour toutes les demandes faites dans ce dépôt.

```markdown
Ce dépôt est une API Spring Boot 4 en Java 25.

- Construire : `./gradlew build` ; tester : `./gradlew test`.
- Architecture hexagonale : le domaine ne dépend d'aucun framework.
- Les tests suivent Given / When / Then avec AssertJ.
- Ne jamais modifier une migration Flyway existante : en créer une nouvelle.
```

> [!TIP] Ce qui marche
> Des faits vérifiables (commandes exactes, versions, interdits) plutôt que des généralités comme « écris du code propre ». Une consigne que l'on ne peut pas contrôler ne sert à rien.

## Cibler avec applyTo

Pour des règles propres à une partie du code, créez des fichiers dans `.github/instructions/`, nommés `NOM.instructions.md`. L'en-tête `applyTo` fixe les fichiers concernés :

```markdown
---
applyTo: "**/*.ts,**/*.tsx"
---
Composants React en fonctions, props typées, pas de any.
```

Ces consignes ne s'activent que lorsque Copilot travaille sur un fichier qui correspond au motif. L'en-tête `excludeAgent` retire un fichier de consignes d'un agent précis : `"code-review"` pour la revue de code, `"cloud-agent"` pour l'agent cloud.

## AGENTS.md et les autres formats

Les agents de Copilot lisent aussi `AGENTS.md`, le format partagé par plusieurs outils. On peut en placer un par dossier : **le plus proche** du fichier modifié l'emporte. L'agent cloud accepte aussi `CLAUDE.md` ou `GEMINI.md` à la racine.

> [!EXAMPLE] Un monorepo
> `AGENTS.md` à la racine pour les règles communes, `apps/web/AGENTS.md` pour le front, `apps/api/AGENTS.md` pour le back. Un agent qui modifie `apps/api/` suit les règles du back.

## Qui l'emporte

Trois niveaux coexistent :

1. les consignes **personnelles** (les vôtres, pour tous vos dépôts) ;
2. les consignes du **dépôt** ;
3. les consignes de l'**organisation**.

En cas de conflit, cet ordre décide : personnel, puis dépôt, puis organisation. Dans Copilot CLI, les consignes personnelles se trouvent dans `~/.copilot/copilot-instructions.md`.

Pour les retrouver dans vos sessions cloud, placez-les dans le dossier `.copilot` de votre dépôt de dotfiles, puis activez **Sync your customizations to the cloud** dans les réglages de Copilot (depuis le 17 décembre 2026). Vos skills et agents personnels suivent aussi. [Documentation](https://docs.github.com/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/personalize-cloud-sessions).

> [!WARNING] Restez court
> Un fichier de deux pages se dilue. Gardez l'essentiel dans `copilot-instructions.md` et déplacez le reste dans des fichiers ciblés.
