# Idris Abdulrahman — Portfolio + CV

Personal portfolio site and printable CV. Single Vite + React + Tailwind app.

- `/` — portfolio homepage (hero, bento-grid projects, stack, experience, contact)
- `/cv` — print-ready CV (use the **Print / Save PDF** button to export)

## Develop

```bash
npm install
npm run dev
```

Open <http://localhost:5180>.

## Build

```bash
npm run build
npm run preview
```

## Deploy (Vercel)

```bash
npm run build
vercel deploy dist --prod --yes
```

Or just push to a GitHub repo connected to Vercel — `vercel.json` already configures the build and SPA rewrites.

## Where to edit content

Almost everything lives in [`src/data/site.ts`](src/data/site.ts):

- `profile` — name, title, contact info
- `stats` — the four KPIs in the hero
- `projects` — bento-grid cards (set `span` per card to control size, `accent` for color)
- `skills` — grouped tech-stack categories
- `experience` — timeline entries
- `education` / `languages` — CV-only sections

To change the visual theme, edit `tailwind.config.ts` (colors are in the `colors` block).
