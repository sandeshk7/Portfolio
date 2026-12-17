# Sandesh Khatiwada: The Reaper's Seal

A cinematic portfolio inspired by the Reaper Death Seal. Built with React 19, TypeScript, Tailwind CSS 4, Framer Motion and Lucide icons, on Vite.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-checks, then builds dist/
```

## Change the content

All text, skills, projects, timeline entries, services and links are in `src/content.ts`.

- **GitHub:** fill in the empty address in `socials`. Links without an address stay hidden.
- **Portrait:** `public/portrait.webp`, with a transparent background. The moving eyes are traced over it in `src/components/Portrait.tsx`, so a different picture needs new outlines.
- **Skills:** each nature in `natures` is one card with its own `skills` list.
- **Projects:** add a screenshot (1280 by 800) to `public/work/` and an entry to `projects`.

## Where things are

```
src/
├── content.ts      everything the page says
├── styles/         colours, fonts, shared classes
├── tsukuyomi/      the God Tree (paint.ts) and the moon shader (scene.ts)
├── components/     seal, buttons, navigation, cursor, particles
├── sections/       one file per section
└── lib/            active section, seal outlines
public/work/        project screenshots
```

Japanese text uses a cut-down Noto Serif JP. Characters outside the ones already on the page fall back to a system font.

`_previous/` holds the source of an earlier version and `_models/` the removed line models. Git ignores both.

## Deploy

The live site is on Vercel: `vercel deploy --prod`. `.github/workflows/deploy.yml` can also publish it to GitHub Pages.

When the domain changes, update the addresses in the `<head>` of `index.html`.
