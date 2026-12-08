# Alex Rivera — Photography

Personal photography portfolio. Built on the shadcn `next` template
(preset `b5rR41Mtnc`): Next.js 16 (App Router), Tailwind v4, shadcn/ui.

## Run locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Other checks: `pnpm build`, `pnpm typecheck`, `pnpm lint`.

## Before launch

- Replace every placeholder photo — see [PLACEHOLDERS.md](PLACEHOLDERS.md).
- Set your real email and name in `lib/site.ts`.
- Edit captions (title / place / year) in `lib/works.ts`.

## Structure

- `/` — introduction, selected work, contact section
- `/pricing` — commission tiers
- `/contact` — email link and what to include in an enquiry

Durable decisions (fonts, tone, layout rationale, deploy status) are recorded
in [AGENTS.md](AGENTS.md).
