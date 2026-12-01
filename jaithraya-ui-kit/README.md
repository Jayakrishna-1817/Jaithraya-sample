# Jaithraya UI kit

A workspace with the 17 open-source UI/UX tools installed. It is separate from the live site (`../index.html`, `../loginPage.html`), so nothing here changes the site until you copy it over.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Showcase page at http://localhost:5173 with a working example of each library (`src/App.jsx`) |
| `npm run storybook` | Storybook component preview at http://localhost:6006 |
| `npm run test:a11y` | Playwright + axe-core accessibility check of the live site pages |
| `npx shadcn@latest add <name>` | Add a shadcn/ui component, e.g. `dialog`, `tabs` |
| `npx shadcn@latest add "https://magicui.design/r/<name>.json"` | Add a Magic UI effect, e.g. `shimmer-button`, `marquee` |

## What's installed

| # | Tool | Where |
|---|---|---|
| 1 | UI UX Pro Max | Claude Code skill (already available in Claude Code) |
| 2 | Penpot | Runs in Docker, see below |
| 3 | shadcn/ui | `src/components/ui/` (button, card, dialog, popover, tooltip, command, sonner, carousel, chart, input) |
| 4 | Radix UI | `radix-ui` (used by the shadcn components) |
| 5 | Tailwind CSS v4 | `tailwindcss` + `@tailwindcss/vite` |
| 6 | Lucide | `lucide-react`, plus `lucide` for plain HTML |
| 7 | Motion | `motion` (`import { motion } from 'motion/react'`) |
| 8 | Magic UI | `src/components/ui/` (shimmer-button, marquee, number-ticker, border-beam) |
| 9 | Floating UI | `@floating-ui/react`, plus `@floating-ui/dom` for plain HTML |
| 10 | cmdk | `cmdk` (shadcn `command`) |
| 11 | Sonner | `sonner` (shadcn `sonner`) |
| 12 | Embla Carousel | `embla-carousel-react`, plus `embla-carousel` for plain HTML |
| 13 | dnd kit | `@dnd-kit/core`, `@dnd-kit/sortable` |
| 14 | Recharts | `recharts` (shadcn `chart`) |
| 15 | Storybook | `.storybook/`, `src/stories/` |
| 16 | axe-core | `axe-core`, `@axe-core/playwright` |
| 17 | Playwright | `@playwright/test`, Chromium browser, `tests/` |

## Penpot (design tool, Figma alternative)

Penpot is a full app rather than a library, so it runs in Docker. It takes about 2 GB of images and keeps running in the background until you stop it.

```bash
mkdir -p ~/penpot && cd ~/penpot
wget https://raw.githubusercontent.com/penpot/penpot/main/docker/images/docker-compose.yaml
docker compose -p penpot -f docker-compose.yaml up -d
```

Open http://localhost:9001 and create a local account. Stop it with `docker compose -p penpot down`.
Or skip the install and use the hosted version at https://design.penpot.app.
