# Copilot Academy

A hands-on, bilingual (French, English) course to get the most out of **GitHub Copilot**, from the editor to the pull request: illustrated lessons, explained quizzes, a final exam, exercises with solutions, guided projects, cheat sheets and a glossary. Progress is stored in the browser, no account needed.

**Live site: [copilot-academy-gamma.vercel.app](https://copilot-academy-gamma.vercel.app)**

[Version française](README.md)

## Who it is for

Developers and tech leads who want to use Copilot every day, then roll it out to a team: repo instructions, custom agents, MCP, CLI, cloud agent, code review and credit control.

## Contents

8 modules, from installation to team use:

| # | Module |
|---|---|
| 01 | Discover GitHub Copilot: surfaces, plans, credits, models |
| 02 | Copilot in the IDE: completions, modes, participants, variables |
| 03 | Custom instructions: copilot-instructions.md, applyTo, AGENTS.md |
| 04 | Prompts, agents, skills and hooks |
| 05 | MCP: plugging in tools |
| 06 | Copilot CLI: modes, permissions, commands |
| 07 | The cloud agent: from issue to pull request |
| 08 | Code review and administration |

Each module has a lesson, a 6-question explained quiz, exercises with solutions and a cheat sheet. On top of that: two guided projects (roll Copilot out to a team, from issue to merge), a final exam and a 20-term glossary.

Facts (commands, files, plans, effort levels) were checked against the [official GitHub Copilot documentation](https://docs.github.com/en/copilot) in December 2026. Copilot changes fast: check the official documentation before a decision that commits the team or a budget.

## Run locally

Requirement: Node.js 24.

```bash
npm ci
npm run dev        # http://localhost:3660
npm test           # content integrity and progress
npm run build
```

## Layout

- `content/`: modules (lesson, quiz, exercises, cheat sheet, in `fr` and `en`), projects and glossary.
- `src/lib/brand.ts`: everything that depends on the subject (name, taglines, diagram colors), to reuse the same base for another course.
- `tests/`: checks that every module is complete in both languages, internal links exist and no em dash slipped in.

Stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4, deployed on Vercel.

## Disclaimer

Independent course, not affiliated with GitHub or Microsoft. "GitHub" and "Copilot" are trademarks of GitHub, Inc.

© 2026 Riadh MNASRI. MIT License.
