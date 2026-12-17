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
- **Photo:** put it in `public/` and set `profile.photo`, for example `'./portrait.jpg'`. Until then a drawn portrait shows.
- **Skills:** each nature in `natures` is one card with its own `skills` list.
- **Projects:** add a screenshot (1280 by 800) to `public/work/` and an entry to `projects`.

## Contact form

Without setup, the form opens the visitor's email app with the message filled in. To send straight from the page, copy `.env.example` to `.env.local` and set `VITE_FORM_ENDPOINT` to a service that accepts a JSON POST, such as a Formspree form. For GitHub Pages, set the same variable in the build step of `.github/workflows/deploy.yml`.

## Where things are

```
src/
├── content.ts      everything the page says
├── styles/         colours, fonts, shared classes
├── tsukuyomi/      the God Tree (paint.ts) and the moon shader (scene.ts)
├── components/     seal, buttons, navigation, cursor, particles
├── sections/       one file per section
└── lib/            active section, form sending
public/work/        project screenshots
```

Japanese text uses a cut-down Noto Serif JP. Characters outside the ones already on the page fall back to a system font.

`_previous/` holds the source of an earlier version and `_models/` the removed line models. Git ignores both.

## Deploy

Pushing to `main` builds and publishes to GitHub Pages through the included workflow (Settings → Pages → Source → GitHub Actions).
# Portfolio
