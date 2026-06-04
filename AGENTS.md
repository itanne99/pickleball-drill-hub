## Project

**DrillCourt** — pickleball drill tracking app. Dark, minimal, mobile-first UI. Full design system in `DESIGN.md`.

## Stack

- **Next.js 16** — Pages Router (`src/pages/`), NOT App Router
- **React 19**, **JavaScript** (no TypeScript, `jsconfig.json`)
- **Tailwind CSS v4** via `@tailwindcss/postcss`
- **ESLint** — `eslint-config-next` core-web-vitals + `eslint-plugin-unicorn`
- Path alias: `@/*` → `./src/*`

## Commands

```
npm run dev      # dev server (localhost:3000)
npm run build    # production build
npm run start    # serve production build
npm run lint     # eslint
```

No test runner is configured.

## Structure

```
src/
  pages/          # Pages Router entrypoints
    _app.js       # app wrapper
    _document.js  # document shell
    index.js      # home page
    api/          # API routes → /api/*
  components/     # shared React components
  styles/
    globals.css   # Tailwind entry + global styles
```

## Design System

All UI follows `DESIGN.md` **and** the Taste Skill anti-slop rules (`.opencode/skills/design-taste-frontend/SKILL.md`).

### Key rules from DESIGN.md:
- Dark theme: bg `#0A0A0A`, surfaces `#141414`, border `#262626`
- Accent: Electric Blue `#3B82F6` (primary actions only)
- Font: Inter, 16px body, 14px buttons/labels
- Touch targets: 44px minimum
- Cards: 12px radius, no shadows, 1px border
- No gradients, no decorative elements, no animations >200ms
- Mobile-first, single column

### Taste Skill rules (always apply):
- **No em-dashes (`—`) anywhere** — use hyphens (`-`) only
- **One accent color locked** across all sections — no color drift
- **One corner-radius system** — pick one scale, apply everywhere
- **No AI-purple gradients** or generic glassmorphism defaults
- **Hero fits viewport** — headline ≤2 lines, subtext ≤20 words, CTA visible without scroll
- **Navigation on one line** at desktop, max 80px height
- **No three-equal-card feature rows** — use asymmetric grids or zig-zag
- **No generic names** ("John Doe", "Acme Co") — use realistic, contextual names
- **No div-based fake screenshots** — use real images or generated assets
- **WCAG AA contrast** on all text, especially buttons and forms
- **`prefers-reduced-motion`** honored for all animations
- **`min-h-[100dvh]`** never `h-screen` for full-height sections
- **CSS Grid over flex-math** — no `calc()` percentage hacks
- **Icons from allowed libraries only** — Phosphor, HugeIcons, Radix, Tabler
- **No hand-rolled SVG icons** — install a library instead
- **Dark mode from the start** — design both modes, never ship light-only
- **Run the Pre-Flight Check** (Section 14 of SKILL.md) before delivering UI

<!-- gitnexus:start -->
# GitNexus — Code Intelligence

This project is indexed by GitNexus as **pickleball-drill-hub** (173 symbols, 193 relationships, 0 execution flows). Use the GitNexus MCP tools to understand code, assess impact, and navigate safely.

> If any GitNexus tool warns the index is stale, run `npx gitnexus analyze` in terminal first.

## Always Do

- **MUST run impact analysis before editing any symbol.** Before modifying a function, class, or method, run `gitnexus_impact({target: "symbolName", direction: "upstream"})` and report the blast radius (direct callers, affected processes, risk level) to the user.
- **MUST run `gitnexus_detect_changes()` before committing** to verify your changes only affect expected symbols and execution flows.
- **MUST warn the user** if impact analysis returns HIGH or CRITICAL risk before proceeding with edits.
- When exploring unfamiliar code, use `gitnexus_query({query: "concept"})` to find execution flows instead of grepping. It returns process-grouped results ranked by relevance.
- When you need full context on a specific symbol — callers, callees, which execution flows it participates in — use `gitnexus_context({name: "symbolName"})`.

## Never Do

- NEVER edit a function, class, or method without first running `gitnexus_impact` on it.
- NEVER ignore HIGH or CRITICAL risk warnings from impact analysis.
- NEVER rename symbols with find-and-replace — use `gitnexus_rename` which understands the call graph.
- NEVER commit changes without running `gitnexus_detect_changes()` to check affected scope.

## Resources

| Resource | Use for |
|----------|---------|
| `gitnexus://repo/pickleball-drill-hub/context` | Codebase overview, check index freshness |
| `gitnexus://repo/pickleball-drill-hub/clusters` | All functional areas |
| `gitnexus://repo/pickleball-drill-hub/processes` | All execution flows |
| `gitnexus://repo/pickleball-drill-hub/process/{name}` | Step-by-step execution trace |

## CLI

| Task | Read this skill file |
|------|---------------------|
| Understand architecture / "How does X work?" | `.claude/skills/gitnexus/gitnexus-exploring/SKILL.md` |
| Blast radius / "What breaks if I change X?" | `.claude/skills/gitnexus/gitnexus-impact-analysis/SKILL.md` |
| Trace bugs / "Why is X failing?" | `.claude/skills/gitnexus/gitnexus-debugging/SKILL.md` |
| Rename / extract / split / refactor | `.claude/skills/gitnexus/gitnexus-refactoring/SKILL.md` |
| Tools, resources, schema reference | `.claude/skills/gitnexus/gitnexus-guide/SKILL.md` |
| Index, status, clean, wiki CLI commands | `.claude/skills/gitnexus/gitnexus-cli/SKILL.md` |

<!-- gitnexus:end -->

## MCP Servers

- **Stitch** — Google UI design generation (configured in `opencode.jsonc`)
- **GitNexus** — code knowledge graph queries. Use `gitnexus_query` and `gitnexus_context` instead of `glob`/`grep` for exploring code, finding symbols, and tracing execution flows. Prefer graph-based queries over file pattern matching.
