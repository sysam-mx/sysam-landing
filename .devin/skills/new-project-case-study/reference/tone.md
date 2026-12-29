# Tone rules

These rules come from real editorial feedback on tlahtolli.ai. Each includes the rejected phrasing and what replaced it — use them as calibration, not just abstract principles.

## Explain, never sell

The page documents a product; it does not pitch it. Cut anything a landing page would say.

- ❌ "disponible a cualquier hora, sin citas y sin pena a equivocarse" — convenience pitch
- ❌ "El marketing también es ingeniería" — sensationalist headline
- ❌ "corazón del producto", "ingeniería seria" — decorative emphasis
- ❌ Framing the problem by trashing alternatives: "las aplicaciones tradicionales enseñan palabras de forma aislada… tarjetas, listas, opción múltiple" was rejected; the approved version states the need directly (practice is required to use knowledge; opportunities to practice are scarce) without disparaging anything

Test: if the sentence would work in an ad, it does not belong here.

## Name + function, not use-case inventory

Integration bullets state what a service is for — one purpose, plainly. Do not enumerate everything it does; most services serve several purposes and the list never ends.

- ✅ "**OpenAI** impulsa conversaciones con agentes de AI."
- ❌ "**OpenAI** genera preguntas para la práctica guiada y respuestas para las conversaciones abiertas. También evalúa respuestas escritas y ayuda a formular correcciones…"
- ✅ "**SendGrid** se utiliza para el envío de correos electrónicos."
- ❌ "**SendGrid** entrega correos de confirmación, recuperación de acceso y recordatorios del servicio de identidad."

The depth lives in the architecture and product-specific sections — the bullets stay scannable.

## Never presume reader context

Write for someone who has never heard of the product. Articles and adjectives that reference unexplained things make the reader feel they missed something.

- ❌ "aportan **las** voces premium de alta fidelidad" — which voices? what makes them premium?
- ✅ "aportan voces de alta fidelidad"
- ❌ "la conversación **del** agente: adaptación al nivel de cada persona y correcciones en contexto" — the reader doesn't know there is an agent yet, or what corrections means here

## Factual precision over coverage

- Only claim what the repos prove. Distinguish confirmed facts from configuration-dependent behavior: "se cargan en producción cuando están configurados" for analytics, not a flat claim they run.
- If a provider is confirmed for one service but only configurable in another, say exactly that — never upgrade "SMTP configurable" to "SendGrid" by convenience.
- Planned or prototyped features are phrased as planned. A product in exploration does not "have" architecture in production — it reuses or plans one.
- No sensitive operational detail: no IPs, instance IDs, hostnames, access procedures, or secret names. Architecture at a high level, never a deployment runbook.

## No trivia

Details that are true but irrelevant to understanding the system get cut:

- ❌ "y Storybook como catálogo vivo de componentes"
- ❌ "— sin SSH" (defensive aside)
- ❌ "— tanto en calidad como en costo" (decorative clause)
- ❌ Test-framework inventories (RSpec + WebMock, Vitest + MSW) — instead one sentence about what the tests guarantee: "las pruebas automatizadas no dependen de servicios externos… la suite es reproducible y no requiere credenciales ni conexión a los proveedores reales"

## Sentences must stand on their own

No fragments pretending to be sentences. ❌ "Tests herméticos que no tocan servicios externos reales: …" is a label, not a sentence — rewrite until it reads as complete prose a person would actually say.

## Spanish first, English mirrors

Spanish is the primary drafting language for this site. The English version mirrors structure and meaning exactly — same bullets, same tags, same order — written as native English, not as translation artifact.
