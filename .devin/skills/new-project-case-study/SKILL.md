---
name: new-project-case-study
description: Create a complete bilingual case study page for a new lab product under /projects, following the structure, tone, and verification process established for tlahtolli.ai
argument-hint: "[product-name]"
---

Create a complete case study page for a lab product under `/projects/<slug>`. This produces the full page — file structure, bilingual MDX content, metadata — not just copy. The canonical reference implementation is `src/app/projects/tlahtolli-ai/`; read it before writing anything.

## Inputs to collect first

Ask the user for anything missing before starting:

- Product name and URL slug (e.g. `ninemi-ai`)
- Path to the product's repositories (needed for the investigation step — never skip it)
- Logo SVG for `src/images/products/` and a hero image — the user provides these assets; do not generate or invent them
- Year and type/category for the metadata table (e.g. `Educación` / `Education`)
- Product maturity (live in production vs. exploration/prototype) — this changes how claims must be phrased

## Step 1 — Investigate the product, never invent

Every technical claim in the page must come from the product's actual repositories. Review:

- `package.json` / `Gemfile` — real dependencies and frameworks
- `infra/`, `deploy/`, `.github/workflows/` — infrastructure, CI/CD, AWS services actually declared (CloudFormation resource types, AWS CLI invocations, IAM roles)
- Service composition — which apps/services exist, what each one does, how they connect
- Integrations — grep for provider names (Stripe, OpenAI, SendGrid, etc.) in `config/`, `app/`, `src/` and `.env.example` (keys only, never values)
- Anything planned but not built must be phrased as planned — never presented as running

Do not list a technology or service because it "probably" exists. If it is not in the repos, it is not in the page. Do not expose sensitive operational detail (IPs, instance IDs, access procedures, secret names).

## Step 2 — Create the files

Mirror the structure of `src/app/projects/tlahtolli-ai/`:

```
src/app/projects/<slug>/
├── page.tsx          # identical boilerplate to existing projects — copy and adjust imports
├── content.es.mdx    # Spanish content + caseStudy metadata export
├── content.en.mdx    # English content + caseStudy metadata export
└── hero.jpg          # provided by the user
```

- `page.tsx` is byte-for-byte the same pattern as the existing projects; copy it.
- The `/projects` listing reads from a **static registry** in `src/lib/mdx.ts` — serverless bundles do not ship `src/app` at runtime, so filesystem scanning finds nothing in production. Register the new project there: import its `caseStudy` metadata from both `content.es.mdx` and `content.en.mdx` and add one entry to `caseStudyRegistry` with its slug. Without this step the detail pages work but the project is invisible in the listing and in "Otros proyectos".
- Case-study metadata (`client`, `title`, `description`, `summary`, `logo`, `image`, `date`, `service`) is exported per language inside each MDX; the metadata table labels come from `src/messages/*.json` and are already correct — do not change them.
- Place the logo in `src/images/products/`.

## Step 3 — Write the content

Follow **both** reference documents exactly — they encode hard-won editorial decisions from the tlahtolli.ai iteration:

- `reference/structure.md` — the section anatomy, order, and what each section answers
- `reference/tone.md` — the voice rules with rejected/approved examples

Write Spanish and English as parallel documents with identical structure, bullets, and tag inventories — not translations that drift. English is a first-class version, not an afterthought.

## Step 4 — Verify

Before declaring done:

1. Spanish and English bullets/tags match one-to-one (same count, same order)
2. HTTP 200 for `/projects/<slug>` with `Cookie: NEXT_LOCALE=es` and `=en`
3. `/projects` listing shows the new project in both locales — verify against a production build (`npm run build` + `npm start`), not just the dev server: the static registry exists precisely because dev hides this failure
4. `npx vitest run tests/unit` passes
5. `npx tsc --noEmit` and lint pass
6. No horizontal overflow at 390px viewport width
7. Read the final Spanish page top to bottom as a skeptical first-time visitor: does every sentence explain rather than sell? Does anything presume knowledge the reader does not have yet?

Report what was created and wait for the user's review — never commit without explicit confirmation.
