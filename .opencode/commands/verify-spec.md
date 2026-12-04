---
description: Verifica los criterios de aceptación de un spec, corrige lo que falle y marca los checks
agent: spec-verifier
---

Verifica el spec indicado en `$ARGUMENTS` siguiendo tu protocolo completo.

1. Localízalo en `specs/` y lee el spec y `AGENTS.md`.
2. Verifica cada `Acceptance criterion` con evidencia real: código, Context7, Playwright y los comandos de lint/typecheck/build.
3. Corrige el código que no cumpla, sin cambiar el alcance ni reescribir criterios.
4. Marca únicamente los checks comprobados y entrega el informe final con evidencia y pendientes.

Si `$ARGUMENTS` viene vacío, pregunta qué spec verificar.
