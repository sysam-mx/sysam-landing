# Case study structure

The anatomy of a project case study page, as established for tlahtolli.ai. Section titles below are the Spanish versions; mirror them in English (the English equivalents used in tlahtolli are the canonical reference).

The page explains a system: what it is, what problem it answers, its components, architecture, environments, pipelines, and ecosystem. It is documentation-oriented — the reader should finish understanding how the product is built and how its parts connect.

## Metadata table

Three fields, rendered from the case study metadata: **Proyecto** (product name), **Año** (year), **Tipo** (broad market category, e.g. `Educación`, `Bienestar` — not a product description; the title already says what the product does, so the type adds the category it competes in).

## Section order

### 1. Resumen / Overview

One paragraph. What the product is, the core idea behind it, and what the user does with it. No marketing flourishes, no availability/convenience claims ("available at any hour, no appointments" — rejected). Factual and calm.

### 2. El problema / The problem

Frames the need the product answers — never attacks or dismisses alternatives. For tlahtolli the approved framing was: theory matters and provides foundations; the challenge is putting knowledge into practice; AI agents create practice opportunities. One paragraph.

### 3. El producto / The product

One intro sentence about carefully chosen integrations, then bullets. **Each bullet is: name + what it is for. Nothing more.** Not a feature list, not use-case descriptions, not implementation details.

- Correct: `**SendGrid** se utiliza para el envío de correos electrónicos.`
- Correct: `**OpenAI** impulsa conversaciones con agentes de AI.`
- Wrong: enumerating everything a service does — many services serve multiple purposes and the list never ends
- Wrong: phrasing that presumes reader context ("aportan **las** voces premium" — whose voices? the reader doesn't know yet)

Product-specific subsystems that need depth get their own sections later — do not cram them into these bullets.

### 4. Arquitectura / Architecture

Intro sentence: independent services, each with its own repository, pipeline, and domain of responsibility. Then the table:

| Servicio | Rol | Stack |

- **Row order: from the foundation outward** — auth first, then API, then the user-facing app(s), then operational systems (e.g. n8n) last.
- **Rol**: the service's actual responsibilities, plural when it has several. This column carries the explanation — two to three short sentences. What it does, what it connects to.
- **Stack**: technologies only, no versions. Include libraries that are the service's reason for being (Devise + Doorkeeper in an identity provider — they ARE what makes it an identity provider). Exclude trivial ones (Storybook, dark mode, utility libraries). When unsure, ask: would this service exist in this form without it?

After the table, one or two short paragraphs for cross-cutting relationships that don't fit in a cell: centralized authentication, user sync, how email is split across services.

### 5. Entornos / Environments

Two labeled paragraphs: **Desarrollo** (how the ecosystem runs locally, how tests work in one meaningful sentence — what they guarantee, not which libraries implement them) and **Producción** (where things run, in plain terms). No operational trivia, no SSH-type asides, no test-framework name-dropping.

### 6. CI/CD

Bullets covering: what runs on each PR, what happens on merge to main, rollback, and any continuous-deployment exceptions. Factual pipeline description.

### 7. Product-specific sections

Whatever makes this product distinct, as full sections with explanatory paragraphs — for tlahtolli: **Ingeniería de AI** (multi-agent architecture, orchestrators, provider abstraction, usage economics) and **Automatización de contenidos** (the n8n content pipeline as a connected subsystem: where inputs come from, what each tool does, where human approval sits). Choose sections that answer: what would a technical reader need to understand this product that the generic sections don't cover?

### 8. Herramientas y Tecnologías / Tools and Technologies

The closing inventory: large pill tags (`TagList`/`TagListItem`), exactly three groups:

1. *(no subtitle — directly under the heading)* core technologies the system is built with
2. **Integraciones** — external services it connects to
3. **Infraestructura y despliegue** — where it runs and how it ships

Rules:

- No versions, ever
- No test libraries or dev-only tooling (RSpec, WebMock, Vitest, MSW, Storybook stay out)
- AWS services as separate tags: `AWS EC2`, `AWS RDS`, `AWS IAM`… never combined (`AWS EC2, RDS y SSM` — rejected)
- Include only AWS services actually evidenced in infra/deploy files (e.g. IAM/STS/CloudFormation count when declared in CloudFormation templates; S3 does not count when it only appears in a commented-out config example)
- Git and GitHub are distinct from GitHub Actions
- Tools operated as part of the system (n8n, sharp) go in the first group; external services go in Integraciones
- Spanish and English tags must match exactly — same set, same order
