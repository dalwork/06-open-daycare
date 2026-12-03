<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# open-daycare

## Contexto del proyecto

- App de guardería con UI en español. `app/` todavía es el boilerplate de `create-next-app`; el objetivo visual real está en `references/pantallas/*.dc.html` y `references/screenshots/`.
- `references/` son prototipos estáticos (HTML + `support.js`), no código de la app. No los importes a `app/`: portéalos a componentes React/Tailwind. ESLint ya ignora `references/` y `.playwright-mcp/`.
- Los prototipos definen la tipografía (Fredoka / Nunito) y la paleta cálida; `app/layout.tsx` aún usa Geist como placeholder. Al construir pantallas, la referencia manda.

## Comandos

- Usa **npm** (único lockfile: `package-lock.json`).
- `npm run dev` → http://localhost:3000
- `npm run lint` → ESLint con flat config, sin argumentos extra.
- `npx next typegen && npx tsc --noEmit` → typecheck real (no hay script `typecheck`). `tsc` solo ve rutas nuevas si regeneraste los tipos primero.
- `npm run build` → verificación completa (Turbopack + TypeScript + prerender). Es la comprobación final fiable.
- No hay runner de tests instalado. Verifica con el dev server y Playwright; no añadas un framework de tests sin que te lo pidan.

## Arquitectura y convenciones

- App Router en la raíz (`app/`), sin `src/`. Alias `@/*` → `./*`.
- `app/layout.tsx` es el layout raíz y usa el tipo generado `LayoutProps<"/">`; `app/page.tsx` es la home.
- Next.js 16.5.0 con Turbopack, `cacheComponents: true` y `partialPrefetching: true` (no son defaults). Antes de tocar caché, params o datos de request, lee `node_modules/next/dist/docs/`: con Cache Components suele hacer falta `<Suspense>` y se usa `'use cache'` en vez del caching clásico de `fetch`.
- Tailwind v4 se carga con el loader `@tailwindcss/turbopack` declarado en `next.config.ts`; no hay `tailwind.config`. Mantén `@import "tailwindcss"` y `@theme inline` en `app/globals.css`.

## Flujo spec-driven

- `/spec` crea `specs/NN-slug.md` (la carpeta `specs/` aún no existe). Estados: `Draft`, `In review`, `Approved`, `Implemented`, `Obsolete`.
- `/spec-impl NN-slug` solo implementa specs en `Approved` y trabaja en la rama `spec-NN-slug`.
- `specs/.spec-config.yml` (se crea con el primer spec) controla `AutoCreateBranch` (default `true`) y `AutoCommitSteps` (default `false`). No commitees pasos salvo que esté en `true`.
- Las skills están vendorizadas en `.agents/skills/` y fijadas en `skills-lock.json`; no las edites sin actualizar el lock.

## MCP

- **Playwright**: capturas y artefactos van a `.playwright-mcp/`, nunca a la raíz ni a `public/`. La carpeta está en `.gitignore`, pero algunos artefactos antiguos ya están trackeados: no agregues más y limpia con `git rm --cached` si hace falta.
- **Context7**: úsalo para documentación actualizada de Next.js / React / Tailwind antes de asumir APIs.

## Generado / no tocar

- No edites los bloques `BEGIN/END:nextjs-*` de este archivo: `next dev` los regenera.
- `next-env.d.ts`, `.next/` y `*.tsbuildinfo` son generados e ignorados; no los commitees.
- `.env*` está ignorado por git.
