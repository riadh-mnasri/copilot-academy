## Write a repo file

Write a .github/copilot-instructions.md for a TypeScript Next.js app tested with Vitest, with at least one command, two conventions and one prohibition.

<!-- solution -->
Example: "Next.js 16 app in strict TypeScript. Install: `npm ci`; test: `npm test` (Vitest); check: `npm run lint`. Server components by default, `"use client"` only when needed. French and English strings in `src/lib/i18n.ts`. Forbidden: adding a dependency without flagging it in the pull request." Every line can be checked.

## Split by technology

The repo holds Kotlin and TypeScript. Propose two targeted files with their applyTo header.

<!-- solution -->
`.github/instructions/kotlin.instructions.md` with `applyTo: "**/*.kt,**/*.kts"` (coroutines rather than threads, JUnit 5 tests in Given / When / Then) and `.github/instructions/front.instructions.md` with `applyTo: "**/*.ts,**/*.tsx"` (no any, function components). The global file keeps only the commands and shared rules.
