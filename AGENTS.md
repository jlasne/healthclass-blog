<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Brand

Before you design, write copy, name Dr. Kivlin or change a color, read `brand/VOICE.md`, `brand/VISUAL.md` and `brand/tokens.json`. This repo is PUBLIC: it holds only those 3 files (a synced partial copy, `npm run brand:sync`). The full kit (identity, decisions, channels, playbooks, open questions) is private in `jlasne/healthclass`, folder `brand/`: attach that repo to read it. `npm run brand:check` compares the site colors with `brand/tokens.json`. A hidden, password-protected page at `/brand` shows the brand visually. Never commit secrets, numbers, inbox details, or partner or reader information here.

## The guide voice

Every timer and guided tool speaks (`components/kegel/voice.ts`, `public/voice/`). A new one needs its clips: list its lines for the founder and record them after the founder's OK. In public it is "the voice": it has no name, and it is never presented as Dr. Kivlin.
